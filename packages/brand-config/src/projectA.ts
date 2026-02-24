import type { BrandConfig } from "@repo/types";

export const projectAConfig: BrandConfig = {
  theme: {
    primaryColor: "green",
  },
  productCard: {
    layout: "vertical",
    showCategory: false,
  },
  features: {
    enableExperimentalAPI: false,
    showStockLevel: false,
  },
};
