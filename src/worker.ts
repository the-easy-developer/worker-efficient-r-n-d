export const worker = new Worker(new URL("./_worker.ts", import.meta.url), {
  type: "module",
});

worker.onmessage = (e) => {
  // console.log("sbk message from worker", e);
};