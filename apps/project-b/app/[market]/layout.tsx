import { MARKETS } from "@repo/constants";
import { notFound } from "next/navigation";

// pre-build market
export function generateStaticParams() {
  return MARKETS.map((market) => ({ market }));
}

type MarketLayoutProps = {
  children: React.ReactNode;
  params: { market: string };
};

export default async function MarketLayout({
  children,
  params,
}: MarketLayoutProps) {
  const { market } = await params;

  if (!MARKETS.includes(market as any)) {
    notFound();
  }

  return <>{children}</>;
}
