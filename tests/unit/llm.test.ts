import { expect, test } from "vitest";
import { llmFromEnv } from "../../scripts/lib/llm";

test("LLM_MAX_CALLS counts every request sent, retries too", async () => {
  let sent = 0;
  const llm = llmFromEnv(
    { OPENAI_API_KEY: "x", OPENAI_MODEL: "m", LLM_MAX_CALLS: "3" },
    {
      sleep: async () => {},
      fetch: (async () => {
        sent++;
        return new Response("{}", { status: 500 });
      }) as typeof fetch,
    },
  );
  const ask = () => llm?.complete({ system: "", prompt: "" });
  await expect(ask()).rejects.toThrow(/LLM_MAX_CALLS \(3\) reached/);
  await expect(ask()).rejects.toThrow(/LLM_MAX_CALLS \(3\) reached/);
  expect(sent).toBe(3);
});
