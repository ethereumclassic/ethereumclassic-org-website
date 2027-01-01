// Optional model access for the agent jobs in API mode. Reads a provider and
// key from the environment and speaks to Anthropic, OpenAI or any
// OpenAI-compatible endpoint (a local model included) with plain fetch, so the
// repo carries no provider SDK. With nothing configured `llmFromEnv` returns
// undefined and every job falls back to its keyless path. The build never
// calls this. See docs/upkeep.md.
//
// Environment:
//   LLM_PROVIDER        anthropic | openai | openai-compatible, picks one when several are set
//   ANTHROPIC_API_KEY   ANTHROPIC_MODEL (default claude-opus-5-5), ANTHROPIC_BASE_URL
//   OPENAI_API_KEY      OPENAI_MODEL (required), OPENAI_BASE_URL
//   LLM_BASE_URL        an OpenAI-compatible endpoint, with LLM_MODEL (required) and LLM_API_KEY (optional)
//   LLM_EFFORT          Anthropic effort, low by default, the jobs are short and per item
//   LLM_MAX_CALLS       hard cap on calls per process, retries included, 200 by default

export type Provider = "anthropic" | "openai" | "openai-compatible";

export interface CompleteRequest {
  system: string;
  prompt: string;
  maxTokens?: number;
}

export interface Llm {
  provider: Provider;
  model: string;
  complete(request: CompleteRequest): Promise<string>;
  calls(): number;
}

export type Env = Record<string, string | undefined>;
type Fetch = typeof fetch;

export interface LlmOptions {
  fetch?: Fetch;
  sleep?: (ms: number) => Promise<void>;
}

const anthropicVersion = "2026-10-21";
const defaultAnthropicModel = "claude-opus-5-5";

interface Config {
  provider: Provider;
  model: string;
  baseUrl: string;
  key?: string;
}

const set = (v: string | undefined): string | undefined => (v?.trim() ? v.trim() : undefined);

export function configFromEnv(env: Env = process.env): Config | { missing: string } {
  const wanted = set(env.LLM_PROVIDER);
  const anthropic = (): Config | { missing: string } => {
    const key = set(env.ANTHROPIC_API_KEY);
    if (!key) return { missing: "ANTHROPIC_API_KEY is not set" };
    return {
      provider: "anthropic",
      key,
      model: set(env.ANTHROPIC_MODEL) ?? defaultAnthropicModel,
      baseUrl: set(env.ANTHROPIC_BASE_URL) ?? "https://api.anthropic.com",
    };
  };
  const openai = (): Config | { missing: string } => {
    const key = set(env.OPENAI_API_KEY);
    if (!key) return { missing: "OPENAI_API_KEY is not set" };
    const model = set(env.OPENAI_MODEL);
    if (!model) return { missing: "OPENAI_MODEL is not set, name the model to use" };
    return {
      provider: "openai",
      key,
      model,
      baseUrl: set(env.OPENAI_BASE_URL) ?? "https://api.openai.com/v1",
    };
  };
  const compatible = (): Config | { missing: string } => {
    const baseUrl = set(env.LLM_BASE_URL);
    if (!baseUrl) return { missing: "LLM_BASE_URL is not set" };
    const model = set(env.LLM_MODEL);
    if (!model) return { missing: "LLM_MODEL is not set, name the model the endpoint serves" };
    return { provider: "openai-compatible", baseUrl, model, key: set(env.LLM_API_KEY) };
  };
  if (wanted === "anthropic") return anthropic();
  if (wanted === "openai") return openai();
  if (wanted === "openai-compatible") return compatible();
  if (wanted)
    return {
      missing: `LLM_PROVIDER "${wanted}" is not one of anthropic, openai, openai-compatible`,
    };
  const started = [
    [env.ANTHROPIC_API_KEY, anthropic],
    [env.OPENAI_API_KEY, openai],
    [env.LLM_BASE_URL, compatible],
  ] as const;
  for (const [primary, pick] of started) {
    if (set(primary)) return pick();
  }
  return { missing: "no model is configured (ANTHROPIC_API_KEY, OPENAI_API_KEY or LLM_BASE_URL)" };
}

export class LlmError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
  }
}

const retryable = (status: number) => status === 408 || status === 429 || status >= 500;

export function llmFromEnv(env: Env = process.env, options: LlmOptions = {}): Llm | undefined {
  const config = configFromEnv(env);
  if ("missing" in config) return undefined;
  const maxCalls = maxCallsFrom(set(env.LLM_MAX_CALLS));
  const effort = set(env.LLM_EFFORT) ?? "low";
  return createLlm(config, { ...options, maxCalls, effort });
}

/** Anything but a whole number of at least 1 throws, so a typo cannot lift the cap. */
export function maxCallsFrom(raw: string | number | undefined): number {
  if (raw === undefined) return 200;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 1) {
    throw new Error(`LLM_MAX_CALLS wants a whole number of at least 1, got "${raw}"`);
  }
  return n;
}

export function createLlm(
  config: Config,
  options: LlmOptions & { maxCalls?: number; effort?: string } = {},
): Llm {
  const doFetch = options.fetch ?? fetch;
  const sleep = options.sleep ?? ((ms: number) => new Promise((r) => setTimeout(r, ms)));
  const maxCalls = maxCallsFrom(options.maxCalls);
  let count = 0;

  const send = async (request: CompleteRequest): Promise<string> => {
    const maxTokens = request.maxTokens ?? 8000;
    if (config.provider === "anthropic") {
      const response = await doFetch(`${config.baseUrl.replace(/\/$/, "")}/v1/messages`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-api-key": config.key ?? "",
          "anthropic-version": anthropicVersion,
        },
        body: JSON.stringify({
          model: config.model,
          max_tokens: maxTokens,
          system: request.system,
          output_config: { effort: options.effort ?? "low" },
          messages: [{ role: "user", content: request.prompt }],
        }),
      });
      const body = await readJson(response);
      const data = body as {
        content?: { type: string; text?: string }[];
        stop_reason?: string;
      };
      if (data.stop_reason === "refusal") throw new LlmError("the model declined the request");
      if (data.stop_reason === "max_tokens") throw new LlmError("the reply hit max_tokens");
      return (data.content ?? [])
        .filter((block) => block.type === "text")
        .map((block) => block.text ?? "")
        .join("");
    }
    const headers: Record<string, string> = { "content-type": "application/json" };
    if (config.key) headers.authorization = `Bearer ${config.key}`;
    const response = await doFetch(`${config.baseUrl.replace(/\/$/, "")}/chat/completions`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        model: config.model,
        max_completion_tokens: maxTokens,
        messages: [
          { role: "system", content: request.system },
          { role: "user", content: request.prompt },
        ],
      }),
    });
    const data = (await readJson(response)) as {
      choices?: { message?: { content?: string }; finish_reason?: string }[];
    };
    const choice = data.choices?.[0];
    if (choice?.finish_reason === "length") throw new LlmError("the reply hit the token limit");
    return choice?.message?.content ?? "";
  };

  return {
    provider: config.provider,
    model: config.model,
    calls: () => count,
    async complete(request) {
      let wait = 2000;
      for (let attempt = 1; ; attempt++) {
        if (count >= maxCalls) throw new LlmError(`LLM_MAX_CALLS (${maxCalls}) reached`);
        count++;
        try {
          return await send(request);
        } catch (error) {
          const status = error instanceof LlmError ? error.status : undefined;
          const network = !(error instanceof LlmError);
          if (attempt >= 4 || !(network || (status !== undefined && retryable(status)))) {
            throw error;
          }
          await sleep(wait);
          wait *= 2;
        }
      }
    },
  };
}

async function readJson(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!response.ok) {
    throw new LlmError(`HTTP ${response.status}: ${text.slice(0, 300)}`, response.status);
  }
  try {
    return JSON.parse(text);
  } catch {
    throw new LlmError(
      `the endpoint answered with something other than JSON: ${text.slice(0, 200)}`,
    );
  }
}

export function parseJsonReply(text: string): unknown {
  const fenced = text.match(/```(?:json)?\s*\n([\s\S]*?)\n```/);
  const candidate = fenced?.[1] ?? text;
  const start = candidate.search(/[[{]/);
  if (start === -1) throw new Error("the reply holds no JSON");
  const open = candidate[start];
  const close = open === "[" ? "]" : "}";
  const end = candidate.lastIndexOf(close);
  if (end <= start) throw new Error("the reply holds no complete JSON value");
  return JSON.parse(candidate.slice(start, end + 1));
}
