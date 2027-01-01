export async function mapLimit<T, R>(
  items: readonly T[],
  limit: number,
  fn: (item: T) => Promise<R>,
): Promise<R[]> {
  const out = new Array<R>(items.length);
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i] as T);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}

export async function* inOrder<T, R>(
  items: readonly T[],
  limit: number,
  fn: (item: T) => Promise<R>,
): AsyncGenerator<[T, R]> {
  const running = new Map<number, Promise<R>>();
  let started = 0;
  for (let i = 0; i < items.length; i++) {
    while (started < items.length && started < i + limit) {
      const run = fn(items[started] as T);
      run.catch(() => {});
      running.set(started++, run);
    }
    const result = await (running.get(i) as Promise<R>);
    running.delete(i);
    yield [items[i] as T, result];
  }
}
