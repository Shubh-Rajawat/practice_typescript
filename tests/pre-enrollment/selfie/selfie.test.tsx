import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { LanguageContext } from "@/context/LanguageContext";
import Selfie from "@/screens/pre-unrollment/action/selfie";
import { useSelfie } from "@/hooks/selfie/useSelfie";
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

// Mock the useSelfie hook
vi.mock("@/hooks/selfie/useSelfie");

const mockUseSelfie = useSelfie as jest.MockedFunction<typeof useSelfie>;

describe("Selfie Component", () => {
  const mockCapture = vi.fn();
  const mockOnSaveSelfie = vi.fn();
  const mockOnReloadCamera = vi.fn();

  beforeEach(() => {
    mockUseSelfie.mockReturnValue({
      imgSrc: null,
      status: {
        loading: false,
        verified: false,
        saving: false,
        failed: false,
      },
      capture: mockCapture,
      onSaveSelfie: mockOnSaveSelfie,
      onReloadCamera: mockOnReloadCamera,
    });
  });

  const renderSelfie = () => {
    const translation = translations["english"];

    render(
      <LanguageContext.Provider value={{ translation, setLanguage: () => {} }}>
        <Selfie />
      </LanguageContext.Provider>
    );
  };

  it("renders the header with correct title", () => {
    renderSelfie();
    expect(screen.getByTestId("take-selfie-title")).toBeInTheDocument();
  });

  it("renders the selfie preview", () => {
    renderSelfie();
    expect(screen.getByTestId("webcam")).toBeInTheDocument();
  });

  it("renders the footer buttons", () => {
    renderSelfie();
    expect(screen.getByTestId("take-photo")).toBeInTheDocument();
  });

  it("calls the capture function when the 'Take Photo' button is clicked", () => {
    renderSelfie();
    const captureButton = screen.getByTestId("take-photo");
    fireEvent.click(captureButton);
    expect(mockCapture).toHaveBeenCalled();
  });

  it("displays the correct text for aligning face", () => {
    renderSelfie();
    expect(screen.getByTestId("align-face")).toBeInTheDocument();
  });

  it("shows loading overlay when status is loading", () => {
    mockUseSelfie.mockReturnValueOnce({
      imgSrc: null,
      status: {
        loading: true,
        verified: false,
        saving: false,
        failed: false,
      },
      capture: vi.fn(),
      onSaveSelfie: vi.fn(),
      onReloadCamera: vi.fn(),
    });

    renderSelfie();
    expect(screen.getByTestId("selfie-overlay")).toBeInTheDocument();
  });
});
