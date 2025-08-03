import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import Districts from "@/screens/dashboard/admin/geography/district";
import { useFetchDistricts } from "@/hooks/geography/useDistrict";
import { FilterContext } from "@/context/FilterContext";
import { vi, Mock } from "vitest";
import { districtsData } from "../../../data";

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

// Mock the useFetchDistricts hook
vi.mock("@/hooks/geography/useDistrict", () => ({
  useFetchDistricts: vi.fn(),
}));

// Mock the Filters and List components
vi.mock("@/components/filters", () => ({
  default: () => <div>Filters Component</div>,
}));
vi.mock("@/components/list", () => ({
  default: () => <div>List Component</div>,
}));

describe("districts Dashboard Component", () => {
  const mockFetchDistrictsData = vi.fn();

  const mockUseFetchData = {
    districts: [],
    loadingDistricts: false,
    fetchDistrictsData: mockFetchDistrictsData,
    totalPages: 1,
  };

  const mockFilters = {
    districtList: {
      offset: 0,
      limit: 10,
    },
  };

  beforeEach(() => {
    (useFetchDistricts as Mock).mockReturnValue(mockUseFetchData);
  });

  const renderComponent = () => {
    render(
      <FilterContext.Provider
        value={{ filters: mockFilters, setFilters: vi.fn() }}
      >
        <Districts />
      </FilterContext.Provider>
    );
  };

  test("districts renders Filters and List components", () => {
    renderComponent();

    expect(screen.getByTestId("districts-filter")).toBeInTheDocument();
    expect(screen.getByTestId("districts-list")).toBeInTheDocument();
  });

  test("districts fetches data on mount", () => {
    renderComponent();

    expect(mockFetchDistrictsData).toHaveBeenCalledWith({
      offset: mockFilters.districtList.offset,
      limit: mockFilters.districtList.limit,
    });
  });

  test("districts displays loading state", () => {
    (useFetchDistricts as Mock).mockReturnValue({
      ...mockUseFetchData,
      loadingDistricts: true,
    });

    renderComponent();

    expect(screen.getByTestId("districts-filter")).toBeInTheDocument();
    expect(screen.getByTestId("districts-list")).toBeInTheDocument();
  });

  test("districts displays data when loaded", async () => {
    (useFetchDistricts as Mock).mockReturnValue({
      ...mockUseFetchData,
      districts: districtsData,
    });

    renderComponent();

    await waitFor(() => {
      expect(screen.getByTestId("districts-filter")).toBeInTheDocument();
      expect(screen.getByTestId("districts-list")).toBeInTheDocument();
    });
  });
});
