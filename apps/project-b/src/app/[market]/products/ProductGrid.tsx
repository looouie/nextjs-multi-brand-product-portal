import { ProductCard, Button } from "@repo/ui";
import Link from "next/link";
import { shuffleTopTen } from "@repo/utils";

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

export default async function ProductGrid({ market }: { market: string }) {
  const products = await fetchProducts();
  const shuffledProducts = shuffleTopTen(products);

  return (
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
  );
}
