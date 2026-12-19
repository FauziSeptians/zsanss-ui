import { render, screen, fireEvent } from "@testing-library/react";
import Drawer from "./index";
import { describe, it, expect } from "vitest";

describe("Drawer Component", () => {
  it("renders trigger and opens content on click", async () => {
    render(
      <Drawer>
        <Drawer.Trigger>Open Drawer</Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Title>Drawer Title</Drawer.Title>
          <p>Drawer Content Text</p>
        </Drawer.Content>
      </Drawer>
    );

    const trigger = screen.getByText("Open Drawer");
    expect(trigger).toBeInTheDocument();

    // Drawer content shouldn't be in the document initially
    expect(screen.queryByText("Drawer Title")).not.toBeInTheDocument();

    fireEvent.click(trigger);

    // After clicking, content should be rendered (portaled)
    const title = await screen.findByText("Drawer Title");
    expect(title).toBeInTheDocument();
    expect(screen.getByText("Drawer Content Text")).toBeInTheDocument();
  });

  it("applies direction-specific classes to content", async () => {
    const { rerender } = render(
      <Drawer direction="right" open>
        <Drawer.Content>
          <Drawer.Title>Right Drawer</Drawer.Title>
        </Drawer.Content>
      </Drawer>
    );

    // Waiting for content as it's portaled
    const rightContent = await screen.findByText("Right Drawer");
    // Climbing up to the content div from the title
    const contentDiv = rightContent.closest('div[class*="fixed"]');
    expect(contentDiv).toHaveClass("right-0");

    rerender(
      <Drawer direction="left" open>
        <Drawer.Content>
          <Drawer.Title>Left Drawer</Drawer.Title>
        </Drawer.Content>
      </Drawer>
    );

    const leftContent = await screen.findByText("Left Drawer");
    const contentDivLeft = leftContent.closest('div[class*="fixed"]');
    expect(contentDivLeft).toHaveClass("left-0");
  });
});
