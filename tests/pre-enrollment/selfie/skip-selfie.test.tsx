import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import SkipSelfie from "@/screens/pre-unrollment/action/selfie/skipSelfie";
import { requestSelfieSkipVerificationCode } from "@/api/otp";
import { LanguageContext } from "@/context/LanguageContext";
import { vi, Mock } from "vitest";
import { translations } from "@/internationalization";

// Mocking the API calls
vi.mock("@/api/otp", () => ({
  requestSelfieSkipVerificationCode: vi.fn(),
}));

// Mocking components
vi.mock("@/components/button", () => ({
  default: ({ text, onClick, testId }: any) => (
    <button data-testid={testId} onClick={onClick}>
      {text}
    </button>
  ),
}));

vi.mock("@/components/input", () => ({
  default: ({ value, onChange, placeholder }: any) => (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  ),
}));

vi.mock("@/components/header", () => ({
  default: ({ title, description }: any) => (
    <div>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  ),
}));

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

describe("SkipSelfie Component", () => {
  const mockSetOpen = vi.fn();
  const mockNavigate = vi.fn();

  const mockTranslation = translations["english"];

  const mockApplicantInformation = {
    preEnrollmentTempId: "12345",
    maskedPhoneNumbers: [{ key: "1", number: "****1234" }],
  };

  const renderComponent = (props = {}) =>
    render(
      <LanguageContext.Provider
        value={{ translation: mockTranslation, setLanguage: () => {} }}
      >
        <SkipSelfie
          openModal={true}
          setOpen={mockSetOpen}
          selfie={{ id: 1 }}
          {...props}
        />
      </LanguageContext.Provider>
    );

  beforeEach(() => {
    vi.mocked(requestSelfieSkipVerificationCode).mockResolvedValue({
      message: "OTP sent successfully",
    });
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  test("renders the component correctly", () => {
    renderComponent({ selfie: { id: 1 } });

    expect(
      screen.getByText(mockTranslation.skip_selfie_verification)
    ).toBeInTheDocument();
    expect(
      screen.getByText(mockTranslation.skip_selfie_verification_description)
    ).toBeInTheDocument();
  });

  test("displays manual phone number entry form", () => {
    renderComponent();

    fireEvent.click(
      screen.getByText(mockTranslation.enter_phone_number_manually)
    );

    expect(
      screen.getByPlaceholderText(mockTranslation.phone_number_placeholder)
    ).toBeInTheDocument();
  });
  test("closes the modal when cancel button is clicked", () => {
    renderComponent();

    fireEvent.click(screen.getByTestId("go_back"));
    expect(mockSetOpen).toHaveBeenCalledWith(false);
  });
});
