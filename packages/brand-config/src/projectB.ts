import type { BrandConfig } from "@repo/types";

export const projectBConfig: BrandConfig = {
  theme: {
    primaryColor: "red",
  },
  productCard: {
    layout: "horizontal",
    showCategory: true,
  },
  features: {
    enableExperimentalAPI: true,
    showStockLevel: true,
  },
};
