import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Form from "./index";
import { describe, it, expect, vi } from "vitest";
import { z } from "zod";

describe("Form Component", () => {
  const schema = z.object({
    username: z.string().min(3, "Username must be at least 3 characters"),
  });

  it("renders form fields and handles submission", async () => {
    const onSubmit = vi.fn();
    render(
      <Form schema={schema} onSubmit={onSubmit}>
        <Form.Input name="username" label="Username" placeholder="Enter username" />
        <button type="submit">Submit</button>
      </Form>
    );

    const input = screen.getByPlaceholderText("Enter username");
    fireEvent.change(input, { target: { value: "john_doe" } });
    fireEvent.click(screen.getByText("Submit"));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({ username: "john_doe" }, expect.anything());
    });
  });

  it("shows validation error correctly", async () => {
    const onSubmit = vi.fn();
    render(
      <Form schema={schema} onSubmit={onSubmit}>
        <Form.Input name="username" label="Username" placeholder="Enter username" />
        <button type="submit">Submit</button>
      </Form>
    );

    const input = screen.getByPlaceholderText("Enter username");
    fireEvent.change(input, { target: { value: "jo" } }); // Less than 3 chars
    fireEvent.click(screen.getByText("Submit"));

    expect(await screen.findByText("Username must be at least 3 characters")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
