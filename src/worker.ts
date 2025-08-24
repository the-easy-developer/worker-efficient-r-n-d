export const worker = new Worker(new URL("./_worker.ts", import.meta.url), {
  type: "module",
});
