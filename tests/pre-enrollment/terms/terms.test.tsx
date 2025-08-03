import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import Terms from "@/screens/pre-unrollment/action/terms";
import { LanguageContext } from "@/context/LanguageContext";
import { BrowserRouter } from "react-router-dom";
import { vi, Mock } from "vitest";
import { getStorage, setStorage } from "@/utils/storage";
import { translations } from "@/internationalization";
import { familyMembers } from "../../data";

// Mocking the storage utilities
vi.mock("@/utils/storage", () => ({
  getStorage: vi.fn(),
  setStorage: vi.fn(),
}));

// Mock useNavigate
const mockNavigate = vi.fn();

// Mock the react-router-dom module and specifically useNavigate, while preserving the rest
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useParams: () => ({ type: "edit", requestId: "12345" }),
  };
});

describe("Terms Component", () => {
  const mockTranslation = translations["english"];

  const renderComponent = () => {
    return render(
      <BrowserRouter>
        <LanguageContext.Provider
          value={{ translation: mockTranslation, setLanguage: () => {} }}
        >
          <Terms />
        </LanguageContext.Provider>
      </BrowserRouter>
    );
  };

  test("renders Terms component correctly", () => {
    renderComponent();

    expect(screen.getByText(mockTranslation.terms_title)).toBeInTheDocument();
    expect(
      screen.getByText(mockTranslation.terms_one_title)
    ).toBeInTheDocument();
    expect(
      screen.getByText(mockTranslation.terms_one_description)
    ).toBeInTheDocument();
    expect(
      screen.getByText(mockTranslation.terms_two_title)
    ).toBeInTheDocument();
    expect(
      screen.getByText(mockTranslation.terms_two_description)
    ).toBeInTheDocument();
  });

  test("renders checkboxes and handles state changes", () => {
    renderComponent();

    const checkboxes = screen.getAllByRole("checkbox");

    expect(checkboxes.length).toBe(1); // Only one checkbox as per the updated component

    // Initially the checkbox is unchecked
    expect(checkboxes[0]).not.toBeChecked();

    // Click on the checkbox
    fireEvent.click(checkboxes[0]);

    // The checkbox should now be checked
    expect(checkboxes[0]).toBeChecked();
  });

  test("accept button is disabled when no checkbox is checked", () => {
    renderComponent();

    const acceptButton = screen.getByText(mockTranslation.accept);

    // Initially the button should be disabled because the checkbox is unchecked
    expect(acceptButton).toBeDisabled();
  });

  test("accept button is enabled when the checkbox is checked", () => {
    renderComponent();

    const checkboxes = screen.getAllByRole("checkbox");
    const acceptButton = screen.getByText(mockTranslation.accept);

    // Initially the button should be disabled
    expect(acceptButton).toBeDisabled();

    // Click on the checkbox
    fireEvent.click(checkboxes[0]);

    // Now the accept button should be enabled
    expect(acceptButton).not.toBeDisabled();
  });

  test("handles accept button click and navigates correctly", async () => {
    renderComponent();

    const checkboxes = screen.getAllByRole("checkbox");
    const acceptButton = screen.getByText(mockTranslation.accept);

    // Click on the checkbox to enable the button
    fireEvent.click(checkboxes[0]);

    // Click on the accept button
    fireEvent.click(acceptButton);

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith(
        "/pre-enrollment/action/later-schedule/12345"
      );
    });
  });
});
