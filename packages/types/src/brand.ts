export type ProductLayout = "vertical" | "horizontal";

export interface FeatureFlags {
  enableExperimentalAPI: boolean;
  showStockLevel: boolean;
}
export interface BrandConfig {
  theme: {
    primaryColor: string;
  };

  productCard: {
    layout: ProductLayout;
    showCategory: boolean;
  };

  features: FeatureFlags;
}
