import { MARKETS } from "@repo/constants";
import { notFound } from "next/navigation";
import Image from "next/image";
import { cache } from "react";
import { isAuthenticated } from "@/lib/auth";
import { ProductStockInfo } from "@/components/ProductStockInfo";
import { isValidMarket } from "@repo/constants";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  images: string[];
  category: string;
  stock: number;
  rating: number;
};

// React cache(): deduplicates getProduct calls within the same request
// in this case, between generateMetadata and the page component.
// This is NOT persistent caching — it only memoizes per render cycle.
const getProduct = cache(async (id: string): Promise<Product | null> => {
  // Next.js fetch cache: enables ISR by caching the API response
  // and revalidating it every 300 seconds across requests.
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    next: { revalidate: 300 },
  });

  if (!res.ok) return null;

  return res.json();
});

export const revalidate = 300; // ISR: regenerate every 5 minutes

/**
 * Pre-render only 10 products to optimize
 * first-load performance and SEO.
 *
 * Remaining product pages are generated on-demand via ISR
 * to avoid long build times and large static output.
 */
export async function generateStaticParams() {
  const res = await fetch("https://dummyjson.com/products?limit=10");
  const data = await res.json();

  return data.products.flatMap((product: Product) =>
    MARKETS.map((market) => ({
      market,
      slug: product.id.toString(),
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ market: string; slug: string }>;
}) {
  const { slug } = await params;

  const product = await getProduct(slug);

  if (!product) {
    return {
      title: "Product not found",
    };
  }

  return {
    title: product.title,
    description: product.description,
    openGraph: {
      image: [product.thumbnail],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ market: string; slug: string }>;
}) {
  const { market, slug } = await params;

  if (!isValidMarket(market)) {
    notFound();
  }

  const product = await getProduct(slug);

  if (!product) {
    notFound();
  }

  const loggedIn = await isAuthenticated();

  return (
    <div className="min-h-screen flex items-center justify-center px-8">
      <div className="w-full max-w-4xl">
        <div className="bg-green-100 flex flex-col items-center gap-10 p-8 rounded-xl">
          <Image
            src={product.images?.[0] || product.thumbnail}
            alt={`${product.title}-${product.id}`}
            width={300}
            height={300}
            className="rounded-md"
          />
          <div>
            <h1 className="text-3xl font-bold mb-4">{product.title}</h1>

            <p className="text-gray-600 mb-4">{product.description}</p>

            <p className="text-2xl font-bold mb-4">${product.price}</p>

            <div className="space-y-2 text-sm text-gray-500">
              <p>Category: {product.category}</p>
              <ProductStockInfo stock={product.stock} />
              <p>Rating: ⭐ {product.rating}</p>
            </div>
          </div>
        </div>

        {loggedIn && (
          <div className="mt-8 p-4 border rounded bg-gray-50">
            <h3 className="font-semibold mb-2">Exclusive Member Information</h3>
            <p>
              This extended product analytics is visible only to logged-in
              users.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
