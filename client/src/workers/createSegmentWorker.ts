export const createSegmentWorker = () =>
  new Worker(new URL("./segment.worker.ts", import.meta.url), {
    type: "module",
  });
