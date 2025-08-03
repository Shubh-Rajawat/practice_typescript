import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom/extend-expect";
import Accounts from "@/screens/dashboard/admin/accounts";
import { useFetchAccounts } from "@/hooks/useAccounts";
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

// Mock the useFetchAccounts function
vi.mock("@/api/accounts", () => ({
  useFetchAccounts: vi.fn(),
}));

// Mock the useFetchAccounts hook
vi.mock("@/hooks/useAccounts", () => ({
  useFetchAccounts: vi.fn(),
}));

// Mock the Filters and List components
vi.mock("@/components/filters", () => ({
  default: () => <div>Filters Component</div>,
}));
vi.mock("@/components/list", () => ({
  default: () => <div>List Component</div>,
}));

describe("Accounts Dashboard Component", () => {
  const mockFetchData = vi.fn();

  const mockUseFetchData = {
    data: [],
    loading: false,
    fetchAccountData: mockFetchData,
    totalPages: 1,
  };

  const mockFilters = {
    accounts: {
      offset: 0,
      limit: 10,
    },
    province: [{ value: "Province 1" }],
    center: [{ value: "Center 1" }],
    search: "joe doe",
  };

  beforeEach(() => {
    (useFetchAccounts as Mock).mockReturnValue(mockUseFetchData);
  });

  const renderComponent = () => {
    render(
      <FilterContext.Provider
        value={{ filters: mockFilters, setFilters: vi.fn() }}
      >
        <Accounts />
      </FilterContext.Provider>
    );
  };

  test("Accounts-renders Filters and List components", () => {
    renderComponent();

    expect(screen.getByTestId("accounts-filters")).toBeInTheDocument();
    expect(screen.getByTestId("accounts-list")).toBeInTheDocument();
  });

  test("Accounts-fetches data on mount", () => {
    renderComponent();

    expect(mockFetchData).toHaveBeenCalledWith({
      offset: mockFilters?.accounts?.offset || 0,
      limit: mockFilters?.accounts?.limit || 10,
      province: mockFilters?.province?.map((el: any) => el.value),
      center: mockFilters?.center?.map((el: any) => el._id),
    });
  });

  test("Accounts-displays loading state", () => {
    (useFetchAccounts as Mock).mockReturnValue({
      ...mockUseFetchData,
      loadingReport: true,
    });

    renderComponent();

    expect(screen.getByTestId("accounts-filters")).toBeInTheDocument();
    expect(screen.getByTestId("accounts-list")).toBeInTheDocument();
  });

  test("Accounts-displays data when loaded", async () => {
    (useFetchAccounts as Mock).mockReturnValue({
      ...mockUseFetchData,
      data: [{ _id: 1, firstName: "Test", lastName: "name" }],
    });

    renderComponent();

    await waitFor(() => {
      expect(screen.getByTestId("accounts-filters")).toBeInTheDocument();
      expect(screen.getByTestId("accounts-list")).toBeInTheDocument();
    });
  });
});
