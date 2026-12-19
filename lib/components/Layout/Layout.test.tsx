import { render, screen } from "@testing-library/react";
import Layout from "./index";
import { describe, it, expect } from "vitest";

describe("Layout Component", () => {
  it("renders children correctly", () => {
    render(
      <Layout>
        <div data-testid="child">Layout Content</div>
      </Layout>
    );
    expect(screen.getByTestId("child")).toBeInTheDocument();
    expect(screen.getByText("Layout Content")).toBeInTheDocument();
  });

  it("renders within a section tag", () => {
    const { container } = render(<Layout>Content</Layout>);
    expect(container.querySelector("section")).toBeInTheDocument();
  });

  it("renders with Layout.Sidebar", () => {
    render(
      <Layout>
        <Layout.Sidebar />
        <main>Main Content</main>
      </Layout>
    );
    // Assuming Sidebar renders an 'aside' or has a specific role
    expect(screen.getByRole("complementary")).toBeInTheDocument();
    expect(screen.getByText("Main Content")).toBeInTheDocument();
  });
});
