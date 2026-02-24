import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "./Button";
import { BrandProvider } from "@repo/brand-config";

const renderWithBrand = (
  ui: React.ReactElement,
  config = {
    theme: { primaryColor: "green" },
    productCard: {
      layout: "vertical" as const,
      showCategory: false,
    },
    features: {
      enableExperimentalAPI: false,
      showStockLevel: false,
    },
  },
) => {
  return render(<BrandProvider config={config}>{ui}</BrandProvider>);
};

describe("Button", () => {
  it("renders children correctly", () => {
    renderWithBrand(<Button>Click Me</Button>);

    expect(screen.getByText("Click Me")).toBeInTheDocument();
  });

  it("applies primary brand color by default", () => {
    renderWithBrand(<Button>Primary</Button>);

    const button = screen.getByText("Primary");

    expect(button).toHaveStyle("background-color: rgb(0, 128, 0)");
  });

  it("applies secondary variant styles", () => {
    renderWithBrand(<Button variant="secondary">Secondary</Button>);

    const button = screen.getByText("Secondary");

    expect(button).toHaveClass("bg-gray-500");
  });

  it("passes native button props", () => {
    const handleClick = jest.fn();

    renderWithBrand(<Button onClick={handleClick}>Clickable</Button>);

    fireEvent.click(screen.getByText("Clickable"));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
