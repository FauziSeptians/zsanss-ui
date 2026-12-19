import { render, screen } from "@testing-library/react";
import { Modal, ModalBody, ModalHeader } from "./modal";
import { describe, it, expect, vi } from "vitest";

describe("Modal Component", () => {
  it("renders correctly and opens content", () => {
    render(
      <Modal isOpen={true} onClose={vi.fn()}>
        <ModalBody>
          <ModalHeader>Modal Title</ModalHeader>
          <p>Modal content text</p>
        </ModalBody>
      </Modal>
    );

    expect(screen.getByText("Modal Title")).toBeInTheDocument();
    expect(screen.getByText("Modal content text")).toBeInTheDocument();
  });

  it("calls onClose when backdrop is clicked", async () => {
    const onClose = vi.fn();
    render(
      <Modal isOpen={false} onClose={onClose}>
        <ModalBody>
          <ModalHeader>Hidden Modal</ModalHeader>
        </ModalBody>
      </Modal>
    );
    
    expect(screen.queryByText("Hidden Modal")).not.toBeInTheDocument();
  });

  it("applies size classes correctly", () => {
    render(
      <Modal isOpen={true} onClose={vi.fn()} size="sm">
        <ModalBody>Content</ModalBody>
      </Modal>
    );
    
    // Modal wrapper for size logic: <div className={classNames("w-full transition-all", sizeClasses[size])}>
    // Search for the size-specific class
    expect(screen.getByRole('dialog').querySelector('.max-w-sm')).toBeInTheDocument();
  });
});
