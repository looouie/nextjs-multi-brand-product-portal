"use client";

import { createContext, useContext } from "react";
import type { BrandConfig } from "@repo/types";

const BrandContext = createContext<BrandConfig | null>(null);

export function BrandProvider({
  config,
  children,
}: {
  config: BrandConfig;
  children: React.ReactNode;
}) {
  return (
    <BrandContext.Provider value={config}>{children}</BrandContext.Provider>
  );
}
