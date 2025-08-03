import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import SelfieVerification from "@/screens/dashboard/admin/requests/selfieVerifications";
import { useFetchSelfieVerificationRequests } from "@/hooks/useRequest";
import { FilterContext } from "@/context/FilterContext";
import { LanguageContext } from "@/context/LanguageContext";
import { vi, Mock } from "vitest";
import moment from "moment";

// Mocking useNavigate
const mockNavigate = vi.fn();

// Mock the react-router-dom module and specifically useNavigate
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// Mock the useFetchSelfieVerificationRequests hook
vi.mock("@/hooks/useRequest", () => ({
  useFetchSelfieVerificationRequests: vi.fn(),
}));

// Mock the RequestFilters and List components
vi.mock("./filters", () => ({
  default: () => <div data-testid="requestsFilter">Filters Component</div>,
}));
vi.mock("./list", () => ({
  default: () => <div data-testid="requestsList">List Component</div>,
}));

describe("SelfieVerification Component", () => {
  const mockFetchSelfieVerificationData = vi.fn();

  const mockUseFetchSelfieVerificationRequests = {
    selfieVerifications: [],
    loadingSelfieVerificationRequest: false,
    fetchSelfieVerificationData: mockFetchSelfieVerificationData,
    totalPages: 1,
  };

  const mockFilters = {
    selfie: {
      offset: 0,
      limit: 10,
      order: "desc",
    },
    search: "",
  };

  const mockTranslation = {
    requests: "Requests",
  };

  beforeEach(() => {
    (useFetchSelfieVerificationRequests as Mock).mockReturnValue(
      mockUseFetchSelfieVerificationRequests
    );
  });

  const renderComponent = () => {
    render(
      <FilterContext.Provider
        value={{ filters: mockFilters, setFilters: vi.fn() }}
      >
        <LanguageContext.Provider
          value={{ translation: mockTranslation, setLanguage: () => {} }}
        >
          <SelfieVerification />
        </LanguageContext.Provider>
      </FilterContext.Provider>
    );
  };

  test("SelfieVerification-renders Filters and List components", () => {
    renderComponent();

    expect(screen.getByTestId("requests-filter")).toBeInTheDocument();
    expect(screen.getByTestId("requests-list")).toBeInTheDocument();
  });

  test("SelfieVerification-fetches selfie verification data on mount", () => {
    renderComponent();

    expect(mockFetchSelfieVerificationData).toHaveBeenCalledWith({
      offset: mockFilters?.selfie?.offset || 0,
      limit: mockFilters?.selfie?.limit || 10,
      selfieVerificationSkipStatus: "SKIP_SELFIE_PENDING",
      identifier: mockFilters.search,
      order: "desc",
    });
  });

  test("SelfieVerification-displays loading state", () => {
    (useFetchSelfieVerificationRequests as Mock).mockReturnValue({
      ...mockUseFetchSelfieVerificationRequests,
      loadingSelfieVerificationRequest: true,
    });

    renderComponent();

    expect(screen.getByTestId("requests-list")).toHaveTextContent("Loading");
  });

  test("SelfieVerification-displays data when loaded", async () => {
    (useFetchSelfieVerificationRequests as Mock).mockReturnValue({
      ...mockUseFetchSelfieVerificationRequests,
      selfieVerifications: [{ id: 1, name: "Test Verification" }],
    });

    renderComponent();

    await waitFor(() => {
      expect(screen.getByTestId("requests-filter")).toBeInTheDocument();
      expect(screen.getByTestId("requests-list")).toBeInTheDocument();
    });
  });

  test("handles status change", async () => {
    renderComponent();

    const radioButtons = screen.getAllByRole("radio");
    const rejectedStatusRadio = radioButtons.find(
      (radio) => radio.getAttribute("value") === "SKIP_SELFIE_REJECTED"
    );

    expect(rejectedStatusRadio).toBeInTheDocument();

    rejectedStatusRadio && rejectedStatusRadio.click();

    await waitFor(() => {
      expect(mockFetchSelfieVerificationData).toHaveBeenCalledWith({
        offset: mockFilters?.selfie?.offset || 0,
        limit: mockFilters?.selfie?.limit || 10,
        identifier: mockFilters.search,
        selfieVerificationSkipStatus: "SKIP_SELFIE_REJECTED",
        order: "desc",
      });
    });
  });
});
