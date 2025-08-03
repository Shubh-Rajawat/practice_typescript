import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import Cells from "@/screens/dashboard/admin/geography/cell";
import { useFetchCells } from "@/hooks/geography/useCell";
import { FilterContext } from "@/context/FilterContext";
import { vi, Mock } from "vitest";
import { cellsData } from "../../../data";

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

// Mock the useFetchCells hook
vi.mock("@/hooks/geography/useCell", () => ({
  useFetchCells: vi.fn(),
}));

// Mock the Filters and List components
vi.mock("@/components/filters", () => ({
  default: () => <div>Filters Component</div>,
}));
vi.mock("@/components/list", () => ({
  default: () => <div>List Component</div>,
}));

describe("Cells Dashboard Component", () => {
  const mockFetchCellsData = vi.fn();

  const mockUseFetchData = {
    cells: [],
    loadingCells: false,
    fetchCellsData: mockFetchCellsData,
    totalPages: 1,
  };

  const mockFilters = {
    cellList: {
      offset: 0,
      limit: 10,
    },
  };

  beforeEach(() => {
    (useFetchCells as Mock).mockReturnValue(mockUseFetchData);
  });

  const renderComponent = () => {
    render(
      <FilterContext.Provider
        value={{ filters: mockFilters, setFilters: vi.fn() }}
      >
        <Cells />
      </FilterContext.Provider>
    );
  };

  test("Cells renders Filters and List components", () => {
    renderComponent();

    expect(screen.getByTestId("cells-filter")).toBeInTheDocument();
    expect(screen.getByTestId("cells-list")).toBeInTheDocument();
  });

  test("Cells fetches data on mount", () => {
    renderComponent();

    expect(mockFetchCellsData).toHaveBeenCalledWith({
      offset: mockFilters.cellList.offset,
      limit: mockFilters.cellList.limit,
    });
  });

  test("Cells displays loading state", () => {
    (useFetchCells as Mock).mockReturnValue({
      ...mockUseFetchData,
      loadingCells: true,
    });

    renderComponent();

    expect(screen.getByTestId("cells-filter")).toBeInTheDocument();
    expect(screen.getByTestId("cells-list")).toBeInTheDocument();
  });

  test("Cells displays data when loaded", async () => {
    (useFetchCells as Mock).mockReturnValue({
      ...mockUseFetchData,
      cells: cellsData,
    });

    renderComponent();

    await waitFor(() => {
      expect(screen.getByTestId("cells-filter")).toBeInTheDocument();
      expect(screen.getByTestId("cells-list")).toBeInTheDocument();
    });
  });
});
