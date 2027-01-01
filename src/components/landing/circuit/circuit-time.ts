// Shared by the adapter and the island, which must not import the adapter's build-time modules.

const DIM = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export const monthsOf = (date: string) => {
  const [y = 2015, m = 7, d = 1] = date.split("-").map(Number);
  const dim = m === 2 && y % 4 === 0 ? 29 : (DIM[m - 1] ?? 30);
  return (y - 2015) * 12 + (m - 7) + (d - 1) / dim;
};
