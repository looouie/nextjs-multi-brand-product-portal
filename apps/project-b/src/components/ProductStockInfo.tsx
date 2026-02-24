"use client";

import { useBrand } from "@repo/brand-config";

export function ProductStockInfo({ stock }: { stock: number }) {
  const { features } = useBrand();

  if (!features.showStockLevel) return null;

  return <p>Stock: {stock}</p>;
}
