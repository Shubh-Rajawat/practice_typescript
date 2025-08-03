import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { LanguageContext } from "@/context/LanguageContext";
import OTPHolder from "@/screens/pre-unrollment/action/otp-holder";
import { BrowserRouter as Router } from "react-router-dom";
import { translations } from "@/internationalization";

// Mocking useNavigate
const mockNavigate = vi.fn();

// Mock the react-router-dom module and specifically useNavigate, while preserving the rest
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const mockTranslations = translations["english"];

describe("OTPHolder Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderComponent = () => {
    render(
      <LanguageContext.Provider
        value={{
          translation: mockTranslations,
          setLanguage: () => {},
        }}
      >
        <Router>
          <OTPHolder />
        </Router>
      </LanguageContext.Provider>
    );
  };

  it("renders the component with phone numbers and verification options", async () => {
    renderComponent();

    expect(screen.getByTestId("title")).toBeInTheDocument();
    expect(screen.getByTestId("description")).toBeInTheDocument();
    expect(screen.getByTestId("list-phone-numbers")).toBeInTheDocument();
    expect(screen.getByTestId("verification-options")).toBeInTheDocument();
    expect(screen.getByTestId("action-buttons")).toBeInTheDocument();
    expect(screen.getByTestId("go_back")).toBeInTheDocument();
    expect(screen.getByTestId("proceed")).toBeInTheDocument();
  });
});
