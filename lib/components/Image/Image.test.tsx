import { render, screen, fireEvent } from "@testing-library/react";
import Image from "./index";
import { describe, it, expect } from "vitest";

describe("Image Component", () => {
  it("renders correctly and shows spinner initially", () => {
    const { container } = render(<Image src="test.jpg" alt="Test Image" />);
    // Check for spinner (using the svg check we used in Spinner test)
    expect(container.querySelector("svg")).toBeInTheDocument();
    
    const img = screen.getByAltText("Test Image");
    expect(img).toBeInTheDocument();
    expect(img).toHaveClass("opacity-0"); // Initial state before load
  });

  it("shows image and hides spinner after loading", () => {
    const { container } = render(<Image src="test.jpg" alt="Test Image" />);
    const img = screen.getByAltText("Test Image");
    
    // Simulate image load
    fireEvent.load(img);
    
    expect(img).toHaveClass("opacity-100");
    expect(container.querySelector("svg")).not.toBeInTheDocument();
  });

  it("shows error state when image fails to load", () => {
    render(<Image src="invalid.jpg" alt="Invalid Image" />);
    const img = screen.getByAltText("Invalid Image");
    
    // Simulate image error
    fireEvent.error(img);
    
    expect(screen.getByText("Failed to load image")).toBeInTheDocument();
  });

  it("renders caption when provided", () => {
    render(<Image src="test.jpg" caption="This is a caption" />);
    expect(screen.getByText("This is a caption")).toBeInTheDocument();
  });
});
