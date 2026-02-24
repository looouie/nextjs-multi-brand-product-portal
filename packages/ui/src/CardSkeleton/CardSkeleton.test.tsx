import { render, screen } from "@testing-library/react";
import { CardSkeleton } from "./CardSkeleton";

describe("CardSkeleton", () => {
  it("renders the skeleton container", () => {
    render(<CardSkeleton />);
    expect(screen.getByTestId("card-skeleton")).toBeInTheDocument();
  });

  it("renders image placeholder by default", () => {
    render(<CardSkeleton />);
    expect(screen.getByTestId("skeleton-image")).toBeInTheDocument();
  });

  it("does not render image when showImage is false", () => {
    render(<CardSkeleton showImage={false} />);
    expect(screen.queryByTestId("skeleton-image")).not.toBeInTheDocument();
  });

  it("renders the correct number of lines", () => {
    render(<CardSkeleton lines={3} />);
    const lines = screen.getAllByTestId("skeleton-line");
    expect(lines).toHaveLength(3);
  });

  it("uses default number of lines when not provided", () => {
    render(<CardSkeleton />);
    const lines = screen.getAllByTestId("skeleton-line");
    expect(lines).toHaveLength(2);
  });
});
