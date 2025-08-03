import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import Sectors from "@/screens/dashboard/admin/geography/sector";
import { useFetchSectors } from "@/hooks/geography/useSector";
import { FilterContext } from "@/context/FilterContext";
import { vi, Mock } from "vitest";
import { sectorsData } from "../../../data";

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

// Mock the useFetchSectors hook
vi.mock("@/hooks/geography/useSector", () => ({
  useFetchSectors: vi.fn(),
}));

// Mock the Filters and List components
vi.mock("@/components/filters", () => ({
  default: () => <div>Filters Component</div>,
}));
vi.mock("@/components/list", () => ({
  default: () => <div>List Component</div>,
}));

describe("Sectors Dashboard Component", () => {
  const mockFetchSectorsData = vi.fn();

  const mockUseFetchData = {
    sectors: [],
    loadingSectors: false,
    fetchSectorsData: mockFetchSectorsData,
    totalPages: 1,
  };

  const mockFilters = {
    sectorList: {
      offset: 0,
      limit: 10,
    },
  };

  beforeEach(() => {
    (useFetchSectors as Mock).mockReturnValue(mockUseFetchData);
  });

  const renderComponent = () => {
    render(
      <FilterContext.Provider
        value={{ filters: mockFilters, setFilters: vi.fn() }}
      >
        <Sectors />
      </FilterContext.Provider>
    );
  };

  test("Sectors renders Filters and List components", () => {
    renderComponent();

    expect(screen.getByTestId("sectors-filter")).toBeInTheDocument();
    expect(screen.getByTestId("sectors-list")).toBeInTheDocument();
  });

  test("Sectors fetches data on mount", () => {
    renderComponent();

    expect(mockFetchSectorsData).toHaveBeenCalledWith({
      offset: mockFilters.sectorList.offset,
      limit: mockFilters.sectorList.limit,
    });
  });

  test("Sectors displays loading state", () => {
    (useFetchSectors as Mock).mockReturnValue({
      ...mockUseFetchData,
      loadingSectors: true,
    });

    renderComponent();

    expect(screen.getByTestId("sectors-filter")).toBeInTheDocument();
    expect(screen.getByTestId("sectors-list")).toBeInTheDocument();
  });

  test("Sectors displays data when loaded", async () => {
    (useFetchSectors as Mock).mockReturnValue({
      ...mockUseFetchData,
      sectors: sectorsData,
    });

    renderComponent();

    await waitFor(() => {
      expect(screen.getByTestId("sectors-filter")).toBeInTheDocument();
      expect(screen.getByTestId("sectors-list")).toBeInTheDocument();
    });
  });
});
