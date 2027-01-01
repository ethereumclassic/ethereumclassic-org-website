// A slow reload can overlap the next one and finish last with older data. Lanes live on globalThis
// so a full resync also waits for a reload started by the previous load().

interface Queued {
  fn: () => Promise<void>;
  promise: Promise<void>;
}

interface Lane {
  tail: Promise<void>;
  queued?: Queued;
}

const globalKey = Symbol.for("neoclassic.loaderLanes");

function lanes(): Map<string, Lane> {
  const g = globalThis as { [globalKey]?: Map<string, Lane> };
  g[globalKey] ??= new Map();
  return g[globalKey];
}

export function serialised(key: string, fn: () => Promise<void>): Promise<void> {
  const all = lanes();
  let lane = all.get(key);
  if (!lane) {
    lane = { tail: Promise.resolve() };
    all.set(key, lane);
  }
  const current = lane;
  if (current.queued) {
    current.queued.fn = fn;
    return current.queued.promise;
  }
  const queued: Queued = { fn, promise: Promise.resolve() };
  queued.promise = current.tail
    .catch(() => undefined)
    .then(() => {
      current.queued = undefined;
      return queued.fn();
    });
  current.queued = queued;
  current.tail = queued.promise;
  return queued.promise;
}
