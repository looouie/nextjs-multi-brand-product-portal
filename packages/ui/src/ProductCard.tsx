"use client";

import { useBrand } from "@repo/brand-config";
import clsx from "clsx";

type ProductCardProps = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
};

export function ProductCard({
  title,
  price,
  thumbnail,
  category,
}: ProductCardProps) {
  const { theme, productCard } = useBrand();

  const isVertical = productCard.layout === "vertical";

  return (
    <div
      className={clsx(
        "rounded-2xl border bg-white transition-all duration-300",
        isVertical
          ? "overflow-hidden hover:shadow-xl"
          : "flex items-center gap-6 p-4 hover:bg-gray-50",
      )}
    >
      {/* IMAGE */}
      <div
        className={clsx(
          "relative",
          isVertical ? "w-full" : "w-32 h-32 shrink-0",
        )}
      >
        <img
          src={thumbnail}
          alt={title}
          className={clsx(
            "object-cover",
            isVertical ? "w-full h-56" : "w-full h-full rounded-xl",
          )}
        />

        {/* Vertical Badge */}
        {isVertical && productCard.showCategory && (
          <span
            className="absolute top-3 left-3 text-xs px-3 py-1 rounded-full text-white"
            style={{ backgroundColor: theme.primaryColor }}
          >
            {category}
          </span>
        )}
      </div>

      {/* CONTENT */}
      <div
        className={clsx(
          isVertical ? "p-5" : "flex-1 flex justify-between items-center",
        )}
      >
        {/* LEFT SIDE */}
        <div>
          <h2
            className={clsx(
              "font-semibold",
              isVertical ? "text-lg mb-2" : "text-base",
            )}
          >
            {title}
          </h2>

          {!isVertical && productCard.showCategory && (
            <p className="text-sm text-gray-500">{category}</p>
          )}
        </div>

        {/* RIGHT SIDE / CTA AREA */}
        <div className={clsx(isVertical ? "mt-4" : "text-right")}>
          <p
            className={clsx(
              "font-bold mb-3",
              isVertical ? "text-2xl" : "text-lg",
            )}
            style={{ color: theme.primaryColor }}
          >
            ${price}
          </p>

          <button
            style={{ backgroundColor: theme.primaryColor }}
            className={clsx(
              "transition w-full text-white hover:opacity-90",
              isVertical ? "py-3 rounded-xl" : "rounded-md py-1 text-sm",
            )}
          >
            {isVertical ? "View Details" : "View"}
          </button>
        </div>
      </div>
    </div>
  );
}
