import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import Reports from "@/screens/dashboard/admin/reports";
import { useFetchReports } from "@/hooks/useReport";
import { FilterContext } from "@/context/FilterContext";
import { vi, Mock } from "vitest";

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

// Mock the fetchReports function
vi.mock("@/api/reports", () => ({
  fetchReports: vi.fn(),
}));

// Mock the useFetchReports hook
vi.mock("@/hooks/useReport", () => ({
  useFetchReports: vi.fn(),
}));

// Mock the Filters and List components
vi.mock("@/components/filters", () => ({
  default: () => <div>Filters Component</div>,
}));
vi.mock("@/components/list", () => ({
  default: () => <div>List Component</div>,
}));

describe("Reports Dashboard Component", () => {
  const mockFetchReportsData = vi.fn();

  const mockUseFetchReports = {
    reports: [],
    loadingReport: false,
    fetchReportsData: mockFetchReportsData,
    setLoading: vi.fn(),
    totalPages: 1,
  };

  const mockFilters = {
    reports: {
      offset: 0,
      limit: 10,
    },
    province: [{ value: "Province 1" }],
    center: [{ value: "Center 1" }],
    startDate: "2024-07-10",
    endDate: "2024-08-10",
  };

  beforeEach(() => {
    (useFetchReports as Mock).mockReturnValue(mockUseFetchReports);
  });

  const renderComponent = () => {
    render(
      <FilterContext.Provider
        value={{ filters: mockFilters, setFilters: vi.fn() }}
      >
        <Reports />
      </FilterContext.Provider>
    );
  };

  test("Reports-renders Filters and List components", () => {
    renderComponent();

    expect(screen.getByTestId("reports-filters")).toBeInTheDocument();
    expect(screen.getByTestId("reports-list")).toBeInTheDocument();
  });

  test("Reports-fetches reports data on mount", () => {
    renderComponent();

    expect(mockFetchReportsData).toHaveBeenCalledWith({
      offset: mockFilters?.reports?.offset || 0,
      limit: mockFilters?.reports?.limit || 10,
      center: mockFilters?.center?.map((el: any) => el._id),
    });
  });

  test("Reports-displays loading state", () => {
    (useFetchReports as Mock).mockReturnValue({
      ...mockUseFetchReports,
      loadingReport: true,
    });

    renderComponent();

    expect(screen.getByTestId("reports-filters")).toBeInTheDocument();
    expect(screen.getByTestId("reports-list")).toBeInTheDocument();
  });

  test("Reports-displays data when loaded", async () => {
    (useFetchReports as Mock).mockReturnValue({
      ...mockUseFetchReports,
      reports: [{ id: 1, name: "Test Report" }],
    });

    renderComponent();

    await waitFor(() => {
      expect(screen.getByTestId("reports-filters")).toBeInTheDocument();
      expect(screen.getByTestId("reports-list")).toBeInTheDocument();
    });
  });
});
