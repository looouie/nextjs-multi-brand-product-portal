export function shuffleTopTen<T>(items: T[]): T[] {
  console.log("Products reshuffled at:", new Date().toISOString());

  const firstTen = items.slice(0, 10);
  const rest = items.slice(10);

  const shuffled = [...firstTen].sort(() => Math.random() - 0.5);

  return [...shuffled, ...rest];
}
