import { MARKETS } from "@repo/constants";
import { notFound } from "next/navigation";
import { ProductCard, Button } from "@repo/ui";
import { shuffleTopTen } from "@repo/utils";
import Link from "next/link";

export const revalidate = 300; // ISR: regenerate every 5 minutes

type Product = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
};

async function fetchProducts(): Promise<Product[]> {
  const res = await fetch("https://dummyjson.com/products?limit=30", {
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await res.json();
  return data.products;
}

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

  const products = await fetchProducts();
  const shuffledProducts = shuffleTopTen(products);

  return (
    <div className="px-8 py-10 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Products — {market.toUpperCase()}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {shuffledProducts.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            title={product.title}
            price={product.price}
            thumbnail={product.thumbnail}
            category={product.category}
            action={
              <Link href={`/${market}/product/${product.id}`}>
                <Button className="w-full">View</Button>
              </Link>
            }
          />
        ))}
      </div>
    </div>
  );
}
