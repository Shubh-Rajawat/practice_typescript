import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import Countries from "@/screens/dashboard/admin/geography/country";
import { useFetchCountries } from "@/hooks/geography/useCountries";
import { FilterContext } from "@/context/FilterContext";
import { vi, Mock } from "vitest";
import { countriesData } from "../../../data";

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

// Mock the useFetchCountries hook
vi.mock("@/hooks/geography/useCountries", () => ({
  useFetchCountries: vi.fn(),
}));

// Mock the Filters and List components
vi.mock("@/components/filters", () => ({
  default: () => <div>Filters Component</div>,
}));
vi.mock("@/components/list", () => ({
  default: () => <div>List Component</div>,
}));

describe("Countries Dashboard Component", () => {
  const mockFetchCountriesData = vi.fn();

  const mockUseFetchData = {
    countries: [],
    loadingCountries: false,
    fetchCountriesData: mockFetchCountriesData,
    totalPages: 1,
  };

  const mockFilters = {
    country: {
      page: 0,
      limit: 10,
      search: "joe doe",
    },
    center: [{ value: "Center 1" }],
  };

  beforeEach(() => {
    (useFetchCountries as Mock).mockReturnValue(mockUseFetchData);
  });

  const renderComponent = () => {
    render(
      <FilterContext.Provider
        value={{ filters: mockFilters, setFilters: vi.fn() }}
      >
        <Countries />
      </FilterContext.Provider>
    );
  };

  test("Country renders Filters and List components", () => {
    renderComponent();

    expect(screen.getByTestId("country-filter")).toBeInTheDocument();
    expect(screen.getByTestId("country-list")).toBeInTheDocument();
  });

  test("Country fetches data on mount", () => {
    renderComponent();

    expect(mockFetchCountriesData).toHaveBeenCalledWith({
      offset: mockFilters.country.page,
      limit: mockFilters.country.limit,
      search: mockFilters.country.search,
    });
  });

  test("Country displays loading state", () => {
    (useFetchCountries as Mock).mockReturnValue({
      ...mockUseFetchData,
      loadingCountries: true,
    });

    renderComponent();

    expect(screen.getByTestId("country-filter")).toBeInTheDocument();
    expect(screen.getByTestId("country-list")).toBeInTheDocument();
  });

  test("Country displays data when loaded", async () => {
    (useFetchCountries as Mock).mockReturnValue({
      ...mockUseFetchData,
      countries: countriesData,
    });

    renderComponent();

    await waitFor(() => {
      expect(screen.getByTestId("country-filter")).toBeInTheDocument();
      expect(screen.getByTestId("country-list")).toBeInTheDocument();
    });
  });
});
