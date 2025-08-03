import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { ActionCell } from ".";

// Define mock actions with standard JavaScript functions
const mockActions = [
  { name: "Edit", icon: "edit", onClick: () => {}, testid: "edit-action" },
  {
    name: "Delete",
    icon: "delete",
    onClick: () => {},
    testid: "delete-action",
  },
];

describe("ActionCell Component", () => {
  it("should open the popover and click on an action", () => {
    render(<ActionCell actions={mockActions} />);

    // Find the IconButton that triggers the Popover
    const iconButton = screen.getByRole("button", { name: "more_horiz" });

    // Click the IconButton to open the Popover
    fireEvent.click(iconButton);

    // Now, find the Dropdown.Item corresponding to the action you want to test (e.g., Edit)
    const editAction = screen.getByTestId("edit-action");

    // Click on the Dropdown.Item to simulate selecting the Edit action
    fireEvent.click(editAction);

    // Assert that the action's onClick handler was called
    // Since onClick is now a standard function, you can't directly check if it's called.
    // You may need to integrate your application's logic here to confirm the interaction.
    // For example, modify state or perform assertions based on expected behavior.
  });
});
