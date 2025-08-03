import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import { LanguageContext } from "@/context/LanguageContext";
import Index from "@/screens/landing";
import { translations } from "@/internationalization";
import { BrowserRouter } from "react-router-dom";

//Mock translations
const mockTranslation = translations["english"];

// Mock IntersectionObserver in your test file or a setup file
beforeAll(() => {
  const mockIntersectionObserver = vi.fn(() => ({
    observe: vi.fn(),
    unobserve: vi.fn(),
    disconnect: vi.fn(),
  }));

  Object.defineProperty(window, "IntersectionObserver", {
    writable: true,
    configurable: true,
    value: mockIntersectionObserver,
  });

  Object.defineProperty(global, "IntersectionObserver", {
    writable: true,
    configurable: true,
    value: mockIntersectionObserver,
  });
});

// Mock the useContext hook to return the mock translation
vi.mock("react", async () => {
  const actual = await vi.importActual("react");
  return {
    ...actual,
    useContext: () => ({
      translation: mockTranslation,
    }),
  };
});

describe("Landing Page", () => {
  test("renders all landing sections", () => {
    render(
      <BrowserRouter>
        <LanguageContext.Provider
          value={{ translation: mockTranslation, setLanguage: () => {} }}
        >
          <Index />
        </LanguageContext.Provider>
      </BrowserRouter>
    );

    // Check if all sections are rendered
    expect(screen.getByTestId("hero-section")).toBeInTheDocument();
    expect(screen.getByTestId("how-it-works-section")).toBeInTheDocument();
    expect(screen.getByTestId("validation-section")).toBeInTheDocument();
    expect(screen.getByTestId("dashboard-preview-section")).toBeInTheDocument();
    expect(screen.getByTestId("faq-section")).toBeInTheDocument();
    expect(screen.getByTestId("footer-section")).toBeInTheDocument();
  });
});
