import { MARKETS } from "@repo/constants";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ProductGrid from "./ProductGrid";
import GridSkeleton from "./GridSkeleton";

export const revalidate = 300; // ISR: regenerate every 5 minutes

export async function generateMetadata({
  params,
}: {
  params: Promise<{ market: string }>;
}) {
  const { market } = await params;

  return {
    title: `Products - ${market.toUpperCase()} Market`,
    description: `Demo products available in the ${market.toUpperCase()} market.`,
  };
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ market: string }>;
}) {
  const { market } = await params;

  if (!MARKETS.includes(market as any)) {
    notFound();
  }

  return (
    <div className="px-8 py-10 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Products — {market.toUpperCase()}
      </h1>

      {/* PPR: immediately renders static shell, ProductGrid streams when data resolves */}
      <Suspense fallback={<GridSkeleton />}>
        <ProductGrid market={market} />
      </Suspense>
    </div>
  );
}
