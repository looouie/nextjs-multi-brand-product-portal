export const MARKETS = ["en", "ca"] as const;

export type Market = (typeof MARKETS)[number];

export function isValidMarket(value: string): value is Market {
  return MARKETS.includes(value as Market);
}
