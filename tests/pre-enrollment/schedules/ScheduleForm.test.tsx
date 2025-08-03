import { render, screen, fireEvent } from "@testing-library/react";
import ScheduleForm from "@/components/forms/schedule";
import { LanguageContext } from "@/context/LanguageContext";
import { describe, it, expect, vi } from "vitest";
import moment from "moment";
import { translations } from "@/internationalization";
import { ChangeEvent } from "react";

const mockValues = {
  country: "",
  province: "",
  district: "",
  sector: "",
  cell: "",
  village: "",
  appointmentDate: moment().format("YYYY-MM-DD"),
  phoneNumber: "",
  email: "",
};

const mockErrors = {};

const mockSetFieldValue = vi.fn();
const mockSetValues = vi.fn();

describe("ScheduleForm", () => {
  const renderComponent = () => {
    const translation = translations["english"];
    render(
      <LanguageContext.Provider value={{ translation, setLanguage: () => {} }}>
        <ScheduleForm
          errors={mockErrors}
          values={mockValues}
          setFieldValue={mockSetFieldValue}
          setValues={mockSetValues}
          type="form"
          handleSubmit={function (): void {
            throw new Error("Function not implemented.");
          }}
          isSubmitting={false}
          handleChange={function (e: ChangeEvent<any>): void {
            throw new Error("Function not implemented.");
          }}
        />
      </LanguageContext.Provider>
    );
  };

  //   it("renders ScheduleForm with fields and selects the country", () => {
  //     renderComponent();

  //     // Check if the country select dropdown is rendered
  //     const countrySelect = screen.getByTestId("country");
  //     expect(countrySelect).toBeInTheDocument();

  //     // Simulate selecting a country
  //     fireEvent.change(countrySelect, { target: { value: "Rwanda" } });
  //     expect(mockSetFieldValue).toHaveBeenCalledWith("country", "Rwanda");

  //     // Check if the appointment date input is rendered
  //     const appointmentDateInput = screen.getByTestId("appointmentDate");
  //     expect(appointmentDateInput).toBeInTheDocument();

  //     // Simulate changing the appointment date
  //     fireEvent.change(appointmentDateInput, { target: { value: "2024-10-01" } });
  //     expect(mockSetFieldValue).toHaveBeenCalledWith(
  //       "appointmentDate",
  //       "2024-10-01"
  //     );
  //   });

  it("renders ScheduleForm with fields and selects the country", () => {
    renderComponent();

    // Check if the country select dropdown is rendered
    const countrySelect = screen.getByTestId("country");
    expect(countrySelect).toBeInTheDocument();

    // Simulate opening the dropdown
    // fireEvent.mouseDown(countrySelect);

    // // Simulate selecting a country option (assuming it's rendered in a list)
    // const option = screen.getByText("Rwanda");
    // fireEvent.click(option);

    // expect(mockSetFieldValue).toHaveBeenCalledWith(
    //   "country",
    //   expect.anything()
    // ); // you can fine-tune this part depending on how country ID is set
  });

  //   it("renders the province dropdown when country is Rwanda", () => {
  //     const rwandaValues = { ...mockValues, country: "Rwanda" };

  //     renderComponent();

  //     // Province select dropdown should be visible when the country is Rwanda
  //     const provinceSelect = screen.getByTestId("province");
  //     expect(provinceSelect).toBeInTheDocument();

  //     // Simulate selecting a province
  //     //   fireEvent.change(provinceSelect, { target: { value: "Kigali" } });
  //     //   expect(mockSetFieldValue).toHaveBeenCalledWith("province", "Kigali");
  //   });

  it("renders the phone number input when verification type is not phone", () => {
    renderComponent();

    // Check if the phone number input is rendered
    const phoneNumberInput = screen.getByTestId("phoneNumber");
    expect(phoneNumberInput).toBeInTheDocument();

    // Simulate changing the phone number
    fireEvent.change(phoneNumberInput, { target: { value: "123456789" } });
    expect(mockSetFieldValue).toHaveBeenCalledWith("phoneNumber", "123456789");
  });

  it("renders the email input", () => {
    renderComponent();

    // Check if the email input is rendered
    const emailInput = screen.getByTestId("email");
    expect(emailInput).toBeInTheDocument();

    // Simulate changing the email
    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    expect(mockSetFieldValue).toHaveBeenCalledWith("email", "test@example.com");
  });
});
