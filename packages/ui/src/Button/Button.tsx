"use client";

import { useBrand } from "@repo/brand-config";
import { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const { theme } = useBrand();

  const baseStyles =
    "px-4 py-2 rounded-md text-white transition duration-200 hover:cursor-pointer";

  const variantStyles =
    variant === "primary" ? "" : "bg-gray-500 hover:bg-gray-600";

  const primaryStyle =
    variant === "primary" ? { backgroundColor: theme.primaryColor } : {};

  return (
    <button
      {...props}
      style={primaryStyle}
      className={`${baseStyles} ${variantStyles} ${className}`}
    />
  );
}
