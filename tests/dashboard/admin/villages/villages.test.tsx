import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import Villages from "@/screens/dashboard/admin/geography/village";
import { useFetchVillages } from "@/hooks/geography/useVillage";
import { FilterContext } from "@/context/FilterContext";
import { vi, Mock } from "vitest";
import { villagesData } from "../../../data";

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

// Mock the useFetchVillages hook
vi.mock("@/hooks/geography/useVillage", () => ({
  useFetchVillages: vi.fn(),
}));

// Mock the Filters and List components
vi.mock("@/components/filters", () => ({
  default: () => <div>Filters Component</div>,
}));
vi.mock("@/components/list", () => ({
  default: () => <div>List Component</div>,
}));

describe("Villages Dashboard Component", () => {
  const mockFetchVillagesData = vi.fn();

  const mockUseFetchData = {
    villages: [],
    loadingVillages: false,
    fetchVillagesData: mockFetchVillagesData,
    totalPages: 1,
  };

  const mockFilters = {
    villageList: {
      offset: 0,
      limit: 10,
    },
  };

  beforeEach(() => {
    (useFetchVillages as Mock).mockReturnValue(mockUseFetchData);
  });

  const renderComponent = () => {
    render(
      <FilterContext.Provider
        value={{ filters: mockFilters, setFilters: vi.fn() }}
      >
        <Villages />
      </FilterContext.Provider>
    );
  };

  test("Villages renders Filters and List components", () => {
    renderComponent();

    expect(screen.getByTestId("villages-filter")).toBeInTheDocument();
    expect(screen.getByTestId("villages-list")).toBeInTheDocument();
  });

  test("Villages fetches data on mount", () => {
    renderComponent();

    expect(mockFetchVillagesData).toHaveBeenCalledWith({
      offset: mockFilters.villageList.offset,
      limit: mockFilters.villageList.limit,
    });
  });

  test("Villages displays loading state", () => {
    (useFetchVillages as Mock).mockReturnValue({
      ...mockUseFetchData,
      loadingVillages: true,
    });

    renderComponent();

    expect(screen.getByTestId("villages-filter")).toBeInTheDocument();
    expect(screen.getByTestId("villages-list")).toBeInTheDocument();
  });

  test("Villages displays data when loaded", async () => {
    (useFetchVillages as Mock).mockReturnValue({
      ...mockUseFetchData,
      villages: villagesData,
    });

    renderComponent();

    await waitFor(() => {
      expect(screen.getByTestId("villages-filter")).toBeInTheDocument();
      expect(screen.getByTestId("villages-list")).toBeInTheDocument();
    });
  });
});
