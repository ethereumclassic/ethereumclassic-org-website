import { afterAll, afterEach } from "vitest";
import { removeWorkDirs } from "./helpers";

let failed = false;

afterEach((context) => {
  if (context.task.result?.state === "fail") failed = true;
});

afterAll(async () => {
  if (!failed && !process.env.NEOCLASSIC_KEEP_TMP) await removeWorkDirs();
});
