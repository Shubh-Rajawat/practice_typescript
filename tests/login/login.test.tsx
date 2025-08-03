import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { LanguageContext } from "@/context/LanguageContext";
import Login from "@/screens/authentication/login";
import * as storageUtils from "@/utils/storage";
import * as api from "@/api/login";
import * as toastUtils from "@/utils/common/toastMessage";
import * as tokenUtils from "@/utils/common/isTokenExpired";
import { translations } from "@/internationalization";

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

describe("Login Component", () => {
  const mockTranslation = translations["english"];

  const renderComponent = () => {
    render(
      <LanguageContext.Provider
        value={{ translation: mockTranslation, setLanguage: () => null }}
      >
        <BrowserRouter>
          <Login />
        </BrowserRouter>
      </LanguageContext.Provider>
    );
  };

  it("should render the login form", () => {
    renderComponent();
    expect(screen.getByTestId("login-form")).toBeInTheDocument();
  });

  it("should validate form fields correctly", async () => {
    renderComponent();

    fireEvent.submit(screen.getByTestId("login-form"));

    expect(await screen.getByTestId("email")).toBeInTheDocument();
    expect(await screen.getByTestId("password")).toBeInTheDocument();
  });

  // it("should call the login API and handle success", async () => {
  //   const mockSetStorage = vi
  //     .spyOn(storageUtils, "setStorage")
  //     .mockResolvedValueOnce(undefined);
  //   const mockUserLoginApi = vi
  //     .spyOn(api, "userLoginApi")
  //     .mockResolvedValueOnce({
  //       token: "test-token",
  //       firstName: "John",
  //       lastName: "Doe",
  //     });

  //   renderComponent();

  //   fireEvent.change(screen.getByTestId("email"), {
  //     target: { value: "test@example.com" },
  //   });
  //   fireEvent.change(screen.getByTestId("password"), {
  //     target: { value: "password123" },
  //   });

  //   fireEvent.click(screen.getByTestId("submit-button"));

  //   await waitFor(() => expect(mockUserLoginApi).toHaveBeenCalled());

  //   await waitFor(() => {
  //     expect(mockSetStorage).toHaveBeenCalledWith({
  //       token: "test-token",
  //       firstName: "John",
  //       lastName: "Doe",
  //     });
  //   });

  //   await waitFor(() => {
  //     expect(mockNavigate).toHaveBeenCalledWith("/dashboard/admin");
  //   });
  // });

  // it("should handle login failure", async () => {
  //   const mockToastMessage = vi.spyOn(toastUtils, "default");
  //   const mockUserLoginApi = vi
  //     .spyOn(api, "userLoginApi")
  //     .mockResolvedValueOnce({
  //       message: "Invalid credentials",
  //     });

  //   renderComponent();

  //   fireEvent.change(screen.getByTestId("email"), {
  //     target: { value: "test@example.com" },
  //   });
  //   fireEvent.change(screen.getByTestId("password"), {
  //     target: { value: "password123" },
  //   });

  //   fireEvent.click(screen.getByTestId("submit-button"));

  //   await waitFor(() => expect(mockUserLoginApi).toHaveBeenCalled());

  //   await waitFor(() => {
  //     expect(mockToastMessage).toHaveBeenCalledWith(
  //       "error",
  //       "Invalid credentials"
  //     );
  //   });
  // });

  // it("should redirect to dashboard if token is valid", async () => {
  //   const mockGetStorage = vi
  //     .spyOn(storageUtils, "getStorage")
  //     .mockResolvedValueOnce({
  //       token: "test-token",
  //     });
  //   const mockIsTokenExpired = vi
  //     .spyOn(tokenUtils, "isTokenExpired")
  //     .mockReturnValueOnce(false);

  //   renderComponent();

  //   await waitFor(() => {
  //     expect(mockNavigate).toHaveBeenCalledWith("/dashboard/admin");
  //   });

  //   mockGetStorage.mockRestore();
  //   mockIsTokenExpired.mockRestore();
  // });
});
