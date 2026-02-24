import { render, screen } from "@testing-library/react";
import { ProductCard } from "./ProductCard";
import { BrandProvider } from "@repo/brand-config";

const mockProduct = {
  id: 1,
  title: "Test Product",
  price: 99,
  thumbnail: "https://via.placeholder.com/150",
  category: "shoes",
};

describe("ProductCard", () => {
  it("renders title and price", () => {
    render(
      <BrandProvider
        config={{
          theme: { primaryColor: "green" },
          productCard: {
            layout: "vertical",
            showCategory: false,
          },
          features: {
            enableExperimentalAPI: false,
            showStockLevel: false,
          },
        }}
      >
        <ProductCard {...mockProduct} />
      </BrandProvider>,
    );

    expect(screen.getByText("Test Product")).toBeInTheDocument();
    expect(screen.getByText("$99")).toBeInTheDocument();
  });

  it("shows category when enabled", () => {
    render(
      <BrandProvider
        config={{
          theme: { primaryColor: "red" },
          productCard: {
            layout: "horizontal",
            showCategory: true,
          },
          features: {
            enableExperimentalAPI: false,
            showStockLevel: false,
          },
        }}
      >
        <ProductCard {...mockProduct} />
      </BrandProvider>,
    );

    expect(screen.getByText("shoes")).toBeInTheDocument();
  });

  it("hides category when disabled", () => {
    render(
      <BrandProvider
        config={{
          theme: { primaryColor: "green" },
          productCard: {
            layout: "vertical",
            showCategory: false,
          },
          features: {
            enableExperimentalAPI: false,
            showStockLevel: false,
          },
        }}
      >
        <ProductCard {...mockProduct} />
      </BrandProvider>,
    );

    expect(screen.queryByText("shoes")).not.toBeInTheDocument();
  });
});
