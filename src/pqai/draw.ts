import { type StageClient, stageClients } from "./stages";

export function draw(count: number): StageClient[] {
  const from = stageClients.filter((c) => count > 1 || c !== "core-geth");
  const keys = crypto.getRandomValues(new Uint32Array(from.length));
  return from
    .map((client, i) => ({ client, key: keys[i] ?? 0 }))
    .sort((a, b) => a.key - b.key)
    .slice(0, count)
    .map(({ client }) => client);
}
