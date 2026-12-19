import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Card } from "./index";

describe("Card Component (v2)", () => {
  it("renders compound structure cleanly", () => {
    render(
      <Card>
        <Card.Header>
          <Card.Title>Project Summary</Card.Title>
          <Card.Description>Overview of active tasks</Card.Description>
        </Card.Header>
        <Card.Content>Body content</Card.Content>
        <Card.Footer>Footer actions</Card.Footer>
      </Card>
    );

    expect(screen.getByText("Project Summary")).toBeInTheDocument();
    expect(screen.getByText("Overview of active tasks")).toBeInTheDocument();
    expect(screen.getByText("Body content")).toBeInTheDocument();
    expect(screen.getByText("Footer actions")).toBeInTheDocument();
  });
});
