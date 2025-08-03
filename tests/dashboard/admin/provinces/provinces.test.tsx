import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import Provinces from "@/screens/dashboard/admin/geography/province";
import { useFetchProvinces } from "@/hooks/geography/useProvince";
import { FilterContext } from "@/context/FilterContext";
import { vi, Mock } from "vitest";
import { provincesData } from "../../../data";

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

// Mock the useFetchProvinces hook
vi.mock("@/hooks/geography/useProvince", () => ({
  useFetchProvinces: vi.fn(),
}));

// Mock the Filters and List components
vi.mock("@/components/filters", () => ({
  default: () => <div>Filters Component</div>,
}));
vi.mock("@/components/list", () => ({
  default: () => <div>List Component</div>,
}));

describe("Provinces Dashboard Component", () => {
  const mockFetchProvincesData = vi.fn();

  const mockUseFetchData = {
    provinces: [],
    loadingProvinces: false,
    fetchProvincesData: mockFetchProvincesData,
    totalPages: 1,
  };

  const mockFilters = {
    provinceList: {
      offset: 0,
      limit: 10,
    },
  };

  beforeEach(() => {
    (useFetchProvinces as Mock).mockReturnValue(mockUseFetchData);
  });

  const renderComponent = () => {
    render(
      <FilterContext.Provider
        value={{ filters: mockFilters, setFilters: vi.fn() }}
      >
        <Provinces />
      </FilterContext.Provider>
    );
  };

  test("Provinces renders Filters and List components", () => {
    renderComponent();

    expect(screen.getByTestId("provinces-filter")).toBeInTheDocument();
    expect(screen.getByTestId("provinces-list")).toBeInTheDocument();
  });

  test("Provinces fetches data on mount", () => {
    renderComponent();

    expect(mockFetchProvincesData).toHaveBeenCalledWith({
      offset: mockFilters.provinceList.offset,
      limit: mockFilters.provinceList.limit,
    });
  });

  test("Provinces displays loading state", () => {
    (useFetchProvinces as Mock).mockReturnValue({
      ...mockUseFetchData,
      loadingProvinces: true,
    });

    renderComponent();

    expect(screen.getByTestId("provinces-filter")).toBeInTheDocument();
    expect(screen.getByTestId("provinces-list")).toBeInTheDocument();
  });

  test("Provinces displays data when loaded", async () => {
    (useFetchProvinces as Mock).mockReturnValue({
      ...mockUseFetchData,
      provinces: provincesData,
    });

    renderComponent();

    await waitFor(() => {
      expect(screen.getByTestId("provinces-filter")).toBeInTheDocument();
      expect(screen.getByTestId("provinces-list")).toBeInTheDocument();
    });
  });
});
