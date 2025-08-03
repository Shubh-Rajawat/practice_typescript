import React, {
  useState,
  useEffect,
  useRef,
  useContext,
  ChangeEvent,
} from "react";
import { useFormik, FormikProvider } from "formik";
import * as Yup from "yup";
import { Districts, Sectors, Cells, Villages } from "rwanda";
import { Text, SelectPicker, Checkbox } from "rsuite";
import { LanguageContext } from "@/context/LanguageContext";
import Input from "@/components/input";
import Button from "@/components/button";
import FormLayout from "@/layout/form/formLayout";
import toastMessage from "@/utils/common/toastMessage";
import Footer from "@/components/footer";
import { useNavigate } from "react-router-dom";
import Modal from "@/components/Modal";
import Icon from "@/components/icon";
import loginBackground from "@/assets/login-background.png";
import "./style.css";
import { ApplyNotary } from "@/types/ApplyNotary";
import { getStorage } from "@/utils/storage"; // Assuming you have this utility
import { initialValues, validationSchema } from "./schema";
import { Steps, ButtonToolbar, Button as RsuiteButton } from "rsuite";
import AppLayout from "@/layout";

// --- 1. Reusable Custom Hook for Address Logic ---
const useAddressLogic = (formik: any, type: "res" | "office") => {
  const { translation } = useContext(LanguageContext);
  const prefix = type === "res" ? "res" : "office";
  const provinceField = `${prefix}Province`;
  const districtField = `${prefix}District`;
  const sectorField = `${prefix}Sector`;
  const cellField = `${prefix}Cell`;
  const villageField = `${prefix}Village`;

  const [provinces] = useState([
    { label: translation.kigali_city || "Kigali City", value: "Kigali" },
    {
      label: translation.eastern_province || "Eastern Province",
      value: "East",
    },
    {
      label: translation.northern_province || "Northern Province",
      value: "North",
    },
    {
      label: translation.southern_province || "Southern Province",
      value: "South",
    },
    {
      label: translation.western_province || "Western Province",
      value: "West",
    },
  ]);

  const [districts, setDistricts] = useState<any[]>([]);
  const [sectors, setSectors] = useState<any[]>([]);
  const [cells, setCells] = useState<any[]>([]);
  const [villages, setVillages] = useState<any[]>([]);

  useEffect(() => {
    const province = formik.values[provinceField];
    if (province) {
      const districtList = Districts(province).map((d: string) => ({
        label: d,
        value: d,
      }));
      setDistricts(districtList);
    } else {
      setDistricts([]);
    }
  }, [formik.values[provinceField]]);

  useEffect(() => {
    const { [provinceField]: province, [districtField]: district } =
      formik.values;
    if (province && district) {
      const sectorList = Sectors(province, district).map((s: string) => ({
        label: s,
        value: s,
      }));
      setSectors(sectorList);
    } else {
      setSectors([]);
    }
  }, [formik.values[provinceField], formik.values[districtField]]);

  useEffect(() => {
    const {
      [provinceField]: province,
      [districtField]: district,
      [sectorField]: sector,
    } = formik.values;
    if (province && district && sector) {
      const cellList = Cells(province, district, sector).map((c: string) => ({
        label: c,
        value: c,
      }));
      setCells(cellList);
    } else {
      setCells([]);
    }
  }, [
    formik.values[provinceField],
    formik.values[districtField],
    formik.values[sectorField],
  ]);

  useEffect(() => {
    const {
      [provinceField]: province,
      [districtField]: district,
      [sectorField]: sector,
      [cellField]: cell,
    } = formik.values;
    if (province && district && sector && cell) {
      const villageList = Villages(province, district, sector, cell).map(
        (v: string) => ({ label: v, value: v })
      );
      setVillages(villageList);
    } else {
      setVillages([]);
    }
  }, [
    formik.values[provinceField],
    formik.values[districtField],
    formik.values[sectorField],
    formik.values[cellField],
  ]);

  const handleFieldChange = (field: string, value: string | null) => {
    formik.setFieldValue(field, value);
    // Reset dependent fields
    const fieldsToReset: string[] = [];
    if (field === provinceField)
      fieldsToReset.push(districtField, sectorField, cellField, villageField);
    if (field === districtField)
      fieldsToReset.push(sectorField, cellField, villageField);
    if (field === sectorField) fieldsToReset.push(cellField, villageField);
    if (field === cellField) fieldsToReset.push(villageField);

    fieldsToReset.forEach((f) => formik.setFieldValue(f, ""));
  };

  return { provinces, districts, sectors, cells, villages, handleFieldChange };
};

// --- 2. Reusable File Upload Row Component ---
interface FileUploadRowProps {
  label: string;
  fieldName: keyof ApplyNotary;
  formik: any;
}
const FileUploadRow: React.FC<FileUploadRowProps> = ({
  label,
  fieldName,
  formik,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const errorField = `${fieldName}Error`;
  const file = formik.values[fieldName];
  const error = formik.errors[fieldName] || formik.values[errorField];

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type !== "application/pdf") {
        formik.setFieldValue(errorField, "Only PDF files are allowed");
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        // 10MB
        formik.setFieldValue(errorField, "File size should not exceed 10MB");
        return;
      }
      formik.setFieldValue(fieldName, file);
      formik.setFieldValue(errorField, null);
    }
  };

  return (
    <tr>
      <td className="align-middle">
        <div className="d-flex align-items-center">
          <i className="fa fa-file-pdf-o text-danger me-2"></i>
          <span>
            {label} <span className="text-danger">*</span>
          </span>
        </div>
      </td>
      <td className="align-middle">
        {file ? (
          <span className="text-success">
            <i className="fa fa-check-circle me-1"></i>Uploaded: {file.name}
          </span>
        ) : (
          <span className="text-muted">Not uploaded</span>
        )}
        {error && <div className="text-danger small mt-1">{error}</div>}
      </td>
      <td className="align-middle">
        <input
          ref={inputRef}
          type="file"
          accept=".pdf"
          style={{ display: "none" }}
          onChange={handleFileChange}
          disabled={formik.isSubmitting}
        />
        <Button
          appearance={file ? "link" : "primary"}
          text={file ? "Replace" : "Upload"}
          loading={formik.isSubmitting}
          size="sm"
          block
          type="button"
          onClick={() => inputRef.current?.click()}
        />
      </td>
    </tr>
  );
};

// --- 3. The Main Form Component (UI Only) ---
const CreateAccountForm: React.FC<{
  formik: any;
  citizenInfo: any;
  form: boolean;
}> = ({ formik, citizenInfo, form }) => {
  const { translation } = useContext(LanguageContext);
  const residentialAddress = useAddressLogic(formik, "res");
  const officeAddress = useAddressLogic(formik, "office");
  const [currentStep, setCurrentStep] = useState(0);
  const windowWidth = window.innerWidth;

  const steps = [
    "Applicant Info",
    "Contact Info",
    "Residence Address",
    "Office Address",
    "Required Documents",
  ];

  const goNext = () =>
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const goBack = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const isNationalIdVerified =
    formik.values.nationalIdNumber &&
    formik.values.nationalIdNumber.length === 16 &&
    !formik.errors.nationalIdNumber;
  return (
    <FormikProvider value={formik}>
      <Steps current={currentStep} className="my-4">
        {steps.map((title, idx) => (
          <Steps.Item key={idx} title={windowWidth < 768 ? "" : title} />
        ))}
      </Steps>
      <form onSubmit={formik.handleSubmit} className="formBody">
        {/* Applicant Info Section */}
        {currentStep === 0 && (
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
            {/* Header Section */}
            <div
              className="card-header bg-gradient border-0 py-3 px-4"
              style={{
                background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
              }}
            >
              <div className="d-flex align-items-center">
                <h4 className="mb-0 text-dark fw-semibold">
                  {translation?.applicant_information ||
                    "Applicant Information"}
                </h4>
              </div>
            </div>

            {/* Form Content */}
            <div className="card-body p-4" style={{ background: "#f1f5f9" }}>
              {/* National ID Section */}
              <div className="mb-4">
                <div className="d-flex align-items-center mb-3">
                  <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3">
                    <svg
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="text-primary"
                      viewBox="0 0 16 16"
                    >
                      <path d="M2.5 8a5.5 5.5 0 0 1 8.25-4.764.5.5 0 0 0 .5-.866A6.5 6.5 0 1 0 14.5 8a.5.5 0 0 0-1 0 5.5 5.5 0 1 1-11 0z" />
                      <path d="M15.354 3.354a.5.5 0 0 0-.708-.708L8 9.293 5.354 6.646a.5.5 0 1 0-.708.708l3 3a.5.5 0 0 0 .708 0l7-7z" />
                    </svg>
                  </div>
                  <h6 className="mb-0 text-dark fw-semibold">
                    Identity Verification
                  </h6>
                </div>

                <Input
                  name="nationalIdNumber"
                  label={
                    translation?.national_id_number || "National ID Number"
                  }
                  placeholder={
                    translation?.national_id_number_placeholder ||
                    "Enter 16-digit National ID"
                  }
                  value={formik.values.nationalIdNumber}
                  onChange={(value) =>
                    formik.setFieldValue("nationalIdNumber", value)
                  }
                  error={
                    formik.touched.nationalIdNumber &&
                    formik.errors.nationalIdNumber
                  }
                />

                {/* Verification Status */}
                <div className="mt-3">
                  {isNationalIdVerified ? (
                    <div className="alert alert-success border-0 rounded-3 py-3">
                      <div className="d-flex align-items-center">
                        <div>
                          <h6 className="mb-1 text-success fw-semibold">
                            National ID Verified Successfully!
                          </h6>
                          <small className="text-success-emphasis">
                            Your identity has been confirmed. You can now
                            proceed with the application.
                          </small>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="alert alert-info border-0 rounded-3 py-3" style={{background:'#EDFAFD'}}>
                      <div className="d-flex align-items-start">
                        <div>
                          <h6 className="mb-1 text-info fw-semibold">
                            Identity Verification Required
                          </h6>
                          <small className="text-info-emphasis">
                            Please enter your 16-digit National ID number to
                            verify your identity and continue.
                          </small>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Personal Details Section - Only show if form is available */}
              {form && (
                <div className="border-top pt-4">
                  <div className="d-flex align-items-center mb-4">
                    <div className="bg-secondary bg-opacity-10 rounded-circle p-2 me-3">
                      <svg
                        width="16"
                        height="16"
                        fill="currentColor"
                        className="text-secondary"
                        viewBox="0 0 16 16"
                      >
                        <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
                        <path
                          fillRule="evenodd"
                          d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"
                        />
                      </svg>
                    </div>
                    <h6 className="mb-0 text-dark fw-semibold">
                      Personal Details
                    </h6>
                  </div>

                  <div className="row g-4">
                    {/* Name Fields */}
                    <div className="col-md-6">
                      <Input
                        name="firstName"
                        label={translation?.first_name || "First Name"}
                        value={formik.values.firstName}
                        onChange={(v) => formik.setFieldValue("firstName", v)}
                        placeholder={
                          translation?.first_name_placeholder ||
                          "Enter First Name"
                        }
                        error={
                          formik.touched.firstName && formik.errors.firstName
                        }
                      />
                    </div>
                    <div className="col-md-6">
                      <Input
                        name="lastName"
                        label={translation?.last_name || "Last Name"}
                        value={formik.values.lastName}
                        onChange={(v) => formik.setFieldValue("lastName", v)}
                        placeholder={
                          translation?.last_name_placeholder ||
                          "Enter Last Name"
                        }
                        error={
                          formik.touched.lastName && formik.errors.lastName
                        }
                      />
                    </div>

                    {/* Date of Birth */}
                    <div className="col-md-6">
                      <Input
                        name="dateOfBirth"
                        label={translation?.date_of_birth || "Date of Birth"}
                        type="date"
                        value={formik.values.dateOfBirth}
                        onChange={(v) => formik.setFieldValue("dateOfBirth", v)}
                        error={
                          formik.touched.dateOfBirth &&
                          formik.errors.dateOfBirth
                        }
                        placeholder=""
                      />
                    </div>

                    {/* Gender */}
                    <div className="col-md-6">
                      <label
                        htmlFor="gender"
                        className="form-label fw-medium text-dark"
                        style={{ marginTop: 7 }}
                      >
                        {translation?.gender || "Gender"}
                      </label>
                      <SelectPicker
                        id="gender"
                        data={[
                          { label: translation?.male || "Male", value: "male" },
                          {
                            label: translation?.female || "Female",
                            value: "female",
                          },
                        ]}
                        style={{ width: "100%" }}
                        placeholder={
                          translation?.gender_placeholder || "Select Gender"
                        }
                        value={formik.values.gender}
                        onChange={(v) => formik.setFieldValue("gender", v)}
                        error={formik.touched.gender && formik.errors.gender}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="card-footer bg-white border-0 px-4 py-3">
              <div className="d-flex align-items-center justify-content-between">
                <small className="text-muted d-flex align-items-center">
                  <svg
                    width="14"
                    height="14"
                    fill="currentColor"
                    className="me-1"
                    viewBox="0 0 16 16"
                  >
                    <path d="M9.405 1.05c-.413-1.4-2.397-1.4-2.81 0l-.1.34a1.464 1.464 0 0 1-2.105.872l-.31-.17c-1.283-.698-2.686.705-1.987 1.987l.169.311c.446.82.023 1.841-.872 2.105l-.34.1c-1.4.413-1.4 2.397 0 2.81l.34.1a1.464 1.464 0 0 1 .872 2.105l-.17.31c-.698 1.283.705 2.686 1.987 1.987l.311-.169a1.464 1.464 0 0 1 2.105.872l.1.34c.413 1.4 2.397 1.4 2.81 0l.1-.34a1.464 1.464 0 0 1 2.105-.872l.31.17c1.283.698 2.686-.705 1.987-1.987l-.169-.311a1.464 1.464 0 0 1 .872-2.105l.34-.1c1.4-.413 1.4-2.397 0-2.81l-.34-.1a1.464 1.464 0 0 1-.872-2.105l.17-.31c.698-1.283-.705-2.686-1.987-1.987l-.311.169a1.464 1.464 0 0 1-2.105-.872l-.1-.34zM8 10.93a2.929 2.929 0 1 1 0-5.86 2.929 2.929 0 0 1 0 5.858z" />
                  </svg>
                  All information is processed securely
                </small>
                {isNationalIdVerified && (
                  <div className="d-flex align-items-center text-success">
                    <svg
                      width="14"
                      height="14"
                      fill="currentColor"
                      className="me-1"
                      viewBox="0 0 16 16"
                    >
                      <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
                      <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.061L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z" />
                    </svg>
                    <small className="fw-medium">Identity Verified</small>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* The rest of the form is shown only after NID is verified */}
        {form && (
          <>
            {currentStep === 1 && (
              <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
                {/* Header Section */}
                <div
                  className="card-header bg-gradient border-0 py-3 px-4"
                  style={{
                    background:
                      "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                  }}
                >
                  <div className="d-flex align-items-center">
                    <h5 className="mb-0 text-dark fw-semibold">
                      {translation?.contact_information ||
                        "Contact Information"}
                    </h5>
                  </div>
                </div>

                {/* Form Content */}
                <div
                  className="card-body p-4"
                  style={{ background: "#f8fafc" }}
                >
                  <div className="row g-4">
                    <div className="col-md-6">
                      <div className="position-relative">
                        <Input
                          name="phoneNumber"
                          label={translation?.phone_number || "Phone Number"}
                          value={formik.values.phoneNumber}
                          onChange={(v) =>
                            formik.setFieldValue("phoneNumber", v)
                          }
                          error={
                            formik.touched.phoneNumber &&
                            formik.errors.phoneNumber
                          }
                          placeholder="+250..."
                        />
                        <div
                          className="mt-2 p-3 bg-white rounded-3"
                          style={{ borderLeft: "4px solid #0d47a1" }}
                        >
                          <div className="d-flex align-items-start">
                            <svg
                              width="16"
                              height="16"
                              fill="#0d47a1"
                              className="text-info me-2 mt-1 flex-shrink-0"
                              viewBox="0 0 16 16"
                            >
                              <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
                            </svg>
                            <small className="text-muted mb-0">
                              Please enter your phone number in the format:{" "}
                              <strong>+250XXXXXXXXX</strong>
                            </small>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="position-relative">
                        <Input
                          name="email"
                          label={translation?.email_address || "Email Address"}
                          value={formik.values.email}
                          onChange={(v) => formik.setFieldValue("email", v)}
                          error={formik.touched.email && formik.errors.email}
                          placeholder="example@domain.com"
                        />
                        <div
                          className="mt-2 p-3 bg-white rounded-3"
                          style={{ borderLeft: "4px solid #0d47a1" }}
                        >
                          <div className="d-flex align-items-start">
                            <svg
                              width="16"
                              height="16"
                              fill="#0d47a1"
                              className="text-primary me-2 mt-1 flex-shrink-0"
                              viewBox="0 0 16 16"
                            >
                              <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414.05 3.555ZM0 4.697v7.104l5.803-3.558L0 4.697ZM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586l-1.239-.757Zm3.436-.586L16 11.801V4.697l-5.803 3.546Z" />
                            </svg>
                            <small className="text-muted mb-0">
                              We'll use this email for important updates and
                              notifications
                            </small>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Optional Footer for additional actions */}
                <div className="card-footer bg-white border-0 px-4 py-3">
                  <div className="d-flex align-items-center justify-content-between">
                    <small className="text-muted d-flex align-items-center">
                      <svg
                        width="14"
                        height="14"
                        fill="currentColor"
                        className="me-1"
                        viewBox="0 0 16 16"
                      >
                        <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
                      </svg>
                      Your information is secure and encrypted
                    </small>
                    <div className="d-flex align-items-center text-success">
                      <svg
                        width="14"
                        height="14"
                        fill="currentColor"
                        className="me-1"
                        viewBox="0 0 16 16"
                      >
                        <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.061L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z" />
                      </svg>
                      <small className="fw-medium">Required fields</small>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
                {/* Header Section */}
                <div
                  className="card-header bg-gradient border-0 py-3 px-4"
                  style={{
                    background:
                      "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)",
                  }}
                >
                  <div className="d-flex align-items-center">
                    <h5 className="mb-0 text-dark fw-semibold">
                      Residence Address
                    </h5>
                  </div>
                </div>

                {/* Form Content */}
                <div
                  className="card-body p-4"
                  style={{ background: "#f1f5f9" }}
                >
                  {/* Address Hierarchy Info */}
                  <div
                    className="mb-4 p-3 bg-white rounded-3"
                    style={{ borderLeft: "4px solid #0d47a1" }}
                  >
                    <div className="d-flex align-items-start">
                      <svg
                        width="16"
                        height="16"
                        fill="#0d47a1"
                        className="text-info me-2 mt-1 flex-shrink-0"
                        viewBox="0 0 16 16"
                      >
                        <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
                      </svg>
                      <div>
                        <small
                          className="fw-medium mb-1 d-block"
                          style={{ color: "#0d47a1" }}
                        >
                          Address Selection Guide
                        </small>
                        <small className="text-muted mb-0">
                          Please select your location starting from Province,
                          then District, and continue down to Village level.
                        </small>
                      </div>
                    </div>
                  </div>

                  <div className="row g-4">
                    {/* Province and District */}
                    <div className="col-md-6">
                      <div className="position-relative">
                        <label className="form-label fw-medium text-dark d-flex align-items-center">
                          <svg
                            width="14"
                            height="14"
                            fill="gray"
                            className="me-2 text-primary"
                            viewBox="0 0 16 16"
                          >
                            <path d="M1 11a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-3zM8 7a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V7zM13 3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V3z" />
                          </svg>
                          Province
                        </label>
                        <SelectPicker
                          data={residentialAddress.provinces}
                          block
                          placeholder="Select Province"
                          value={formik.values.resProvince}
                          style={{ fontSize: "12px" }}
                          onChange={(v) =>
                            residentialAddress.handleFieldChange(
                              "resProvince",
                              v
                            )
                          }
                        />
                        {formik.touched.resProvince &&
                          formik.errors.resProvince && (
                            <div className="invalid-feedback d-block">
                              {formik.errors.resProvince}
                            </div>
                          )}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="position-relative">
                        <label className="form-label fw-medium text-dark d-flex align-items-center">
                          <svg
                            width="14"
                            height="14"
                            fill="gray"
                            className="me-2 text-primary"
                            viewBox="0 0 16 16"
                          >
                            <path d="M6 1v3a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V1a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1zM1 7v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1zm7-6v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V1a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1zm5 6v3a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1z" />
                          </svg>
                          District
                        </label>
                        <SelectPicker
                          data={residentialAddress.districts}
                          block
                          placeholder="Select District"
                          value={formik.values.resDistrict}
                          onChange={(v) =>
                            residentialAddress.handleFieldChange(
                              "resDistrict",
                              v
                            )
                          }
                        />
                        {formik.touched.resDistrict &&
                          formik.errors.resDistrict && (
                            <div className="invalid-feedback d-block">
                              {formik.errors.resDistrict}
                            </div>
                          )}
                      </div>
                    </div>

                    {/* Sector, Cell, and Village */}
                    <div className="col-md-4">
                      <div className="position-relative">
                        <label className="form-label fw-medium text-dark d-flex align-items-center">
                          <svg
                            width="14"
                            height="14"
                            fill="#0d47a1"
                            className="me-2 text-secondary"
                            viewBox="0 0 16 16"
                          >
                            <path d="M8 4.754a3.246 3.246 0 1 0 0 6.492 3.246 3.246 0 0 0 0-6.492zM5.754 8a2.246 2.246 0 1 1 4.492 0 2.246 2.246 0 0 1-4.492 0z" />
                            <path d="M9.796 1.343c-.527-1.79-3.065-1.79-3.592 0l-.094.319a.873.873 0 0 1-1.255.52l-.292-.16c-1.64-.892-3.433.902-2.54 2.541l.159.292a.873.873 0 0 1-.52 1.255l-.319.094c-1.79.527-1.79 3.065 0 3.592l.319.094a.873.873 0 0 1 .52 1.255l-.16.292c-.892 1.64.901 3.434 2.541 2.54l.292-.159a.873.873 0 0 1 1.255.52l.094.319c.527 1.79 3.065 1.79 3.592 0l.094-.319a.873.873 0 0 1 1.255-.52l.292.16c1.64.893 3.434-.902 2.54-2.541l-.159-.292a.873.873 0 0 1 .52-1.255l.319-.094c1.79-.527 1.79-3.065 0-3.592l-.319-.094a.873.873 0 0 1-.52-1.255l.16-.292c.893-1.64-.902-3.433-2.541-2.54l-.292.159a.873.873 0 0 1-1.255-.52l-.094-.319z" />
                          </svg>
                          Sector
                        </label>
                        <SelectPicker
                          data={residentialAddress.sectors}
                          block
                          placeholder="Select Sector"
                          value={formik.values.resSector}
                          onChange={(v) =>
                            residentialAddress.handleFieldChange("resSector", v)
                          }
                        />
                        {formik.touched.resSector &&
                          formik.errors.resSector && (
                            <div className="invalid-feedback d-block">
                              {formik.errors.resSector}
                            </div>
                          )}
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="position-relative">
                        <label className="form-label fw-medium text-dark d-flex align-items-center">
                          <svg
                            width="14"
                            height="14"
                            fill="#0d47a1"
                            className="me-2 text-secondary"
                            viewBox="0 0 16 16"
                          >
                            <path d="M7 14s-3-2-3-6 3-6 3-6 3 2 3 6-3 6-3 6z" />
                            <path d="M7 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
                          </svg>
                          Cell
                        </label>
                        <SelectPicker
                          data={residentialAddress.cells}
                          block
                          placeholder="Select Cell"
                          value={formik.values.resCell}
                          onChange={(v) =>
                            residentialAddress.handleFieldChange("resCell", v)
                          }
                        />
                        {formik.touched.resCell && formik.errors.resCell && (
                          <div className="invalid-feedback d-block">
                            {formik.errors.resCell}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="position-relative">
                        <label className="form-label fw-medium text-dark d-flex align-items-center">
                          <svg
                            width="14"
                            height="14"
                            fill="#0d47a1"
                            className="me-2 text-success"
                            viewBox="0 0 16 16"
                          >
                            <path d="M2 13.5V7h1v6.5a.5.5 0 0 0 .5.5h9a.5.5 0 0 0 .5-.5V7h1v6.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5zm11-11V6l-2-2V2.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5z" />
                            <path d="m7.293 1.5-.896.896.707.707L7.5 2.707V6.5h1V2.707l.396.396.707-.707L8.707 1.5a1 1 0 0 0-1.414 0z" />
                          </svg>
                          Village
                        </label>
                        <SelectPicker
                          data={residentialAddress.villages}
                          block
                          placeholder="Select Village"
                          value={formik.values.resVillage}
                          onChange={(v) =>
                            formik.setFieldValue("resVillage", v)
                          }
                        />
                        {formik.touched.resVillage &&
                          formik.errors.resVillage && (
                            <div className="invalid-feedback d-block">
                              {formik.errors.resVillage}
                            </div>
                          )}
                      </div>
                    </div>
                  </div>

                  {/* Address Summary */}
                  {(formik.values.resProvince ||
                    formik.values.resDistrict ||
                    formik.values.resSector ||
                    formik.values.resCell ||
                    formik.values.resVillage) && (
                    <div className="mt-4 p-3 bg-white rounded-3 border border-light">
                      <div className="d-flex align-items-start">
                        <svg
                          width="16"
                          height="16"
                          fill="#0d47a1"
                          className="text-success me-2 mt-1 flex-shrink-0"
                          viewBox="0 0 16 16"
                        >
                          <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
                        </svg>
                        <div>
                          <h6 className="mb-2 text-dark fw-semibold">
                            Selected Address
                          </h6>
                          <div className="text-muted small">
                            {[
                              formik.values.resVillage &&
                                `Village: ${formik.values.resVillage}`,
                              formik.values.resCell &&
                                `Cell: ${formik.values.resCell}`,
                              formik.values.resSector &&
                                `Sector: ${formik.values.resSector}`,
                              formik.values.resDistrict &&
                                `District: ${formik.values.resDistrict}`,
                              formik.values.resProvince &&
                                `Province: ${formik.values.resProvince}`,
                            ]
                              .filter(Boolean)
                              .join(" • ")}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="card-footer bg-white border-0 px-4 py-3">
                  <div className="d-flex align-items-center justify-content-between">
                    <small className="text-muted d-flex align-items-center">
                      <svg
                        width="14"
                        height="14"
                        fill="#0d47a1"
                        className="me-1"
                        viewBox="0 0 16 16"
                      >
                        <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1zm3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4h-3.5z" />
                      </svg>
                      Address information is kept confidential
                    </small>
                    <div className="d-flex align-items-center text-info">
                      <svg
                        width="14"
                        height="14"
                        fill="#0d47a1"
                        className="me-1"
                        viewBox="0 0 16 16"
                      >
                        <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
                        <path d="M5.255 5.786a.237.237 0 0 0 .241.247h.825c.138 0 .248-.113.266-.25.09-.656.54-1.134 1.342-1.134.686 0 1.314.343 1.314 1.168 0 .635-.374.927-.965 1.371-.673.489-1.206 1.06-1.168 1.987l.003.217a.25.25 0 0 0 .25.246h.811a.25.25 0 0 0 .25-.25v-.105c0-.718.273-.927 1.01-1.486.609-.463 1.244-.977 1.244-2.056 0-1.511-1.276-2.241-2.673-2.241-1.267 0-2.655.59-2.75 2.286zm1.557 5.763c0 .533.425.927 1.01.927.609 0 1.028-.394 1.028-.927 0-.552-.42-.94-1.029-.94-.584 0-1.009.388-1.009.94z" />
                      </svg>
                      <small className="fw-medium" style={{ color: "#0d47a1" }}>
                        Complete all levels
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
                {/* Header Section */}
                <div
                  className="card-header bg-gradient border-0 py-3 px-4"
                  style={{
                    background:
                      "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                  }}
                >
                  <div className="d-flex align-items-center">
                    <h5 className="mb-0 text-dark fw-semibold">
                      Office Address
                    </h5>
                  </div>
                </div>

                {/* Form Content */}
                <div
                  className="card-body p-4"
                  style={{ background: "#f8fafc" }}
                >
                  {/* Office Address Info */}
                  <div
                    className="mb-4 p-3 bg-white rounded-3"
                    style={{ borderLeft: "4px solid #0d47a1" }}
                  >
                    <div className="d-flex align-items-start">
                      <svg
                        width="16"
                        height="16"
                        fill="#0d47a1"
                        className="text-warning me-2 mt-1 flex-shrink-0"
                        viewBox="0 0 16 16"
                      >
                        <path d="M8.5 5.5a.5.5 0 0 0-1 0v3.362l-1.429-2.38a.5.5 0 1 0-.858.515l2 3.333a.5.5 0 0 0 .858 0l2-3.333a.5.5 0 1 0-.858-.515L8.5 8.862V5.5z" />
                        <path d="M15.854 12.146c-.34-.34-.8-.586-1.204-.737l-1.49-2.93a.5.5 0 0 0-.447-.279H8.5V7.5a.5.5 0 0 0-1 0V8H3.287a.5.5 0 0 0-.447.279l-1.49 2.93c-.404.151-.864.397-1.204.737-.194.194-.194.512 0 .707.340.34.8.586 1.204.737l1.49 2.93a.5.5 0 0 0 .447.279H8.5v.5a.5.5 0 0 0 1 0v-.5h4.213a.5.5 0 0 0 .447-.279l1.49-2.93c.404-.151.864-.397 1.204-.737.194-.194.194-.512 0-.707z" />
                      </svg>
                      <div>
                        <small
                          className="fw-medium mb-1 d-block"
                          style={{ color: "#0d47a1" }}
                        >
                          Business Location
                        </small>
                        <small className="text-muted mb-0">
                          Please provide the complete address where your office
                          or business is located.
                        </small>
                      </div>
                    </div>
                  </div>

                  <div className="row g-4">
                    {/* Province and District */}
                    <div className="col-md-6">
                      <div className="position-relative">
                        <label className="form-label fw-medium text-dark d-flex align-items-center">
                          <svg
                            width="14"
                            height="14"
                            fill="#0d47a1"
                            className="me-2 text-warning"
                            viewBox="0 0 16 16"
                          >
                            <path d="M1 11a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-3zM8 7a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V7zM13 3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V3z" />
                          </svg>
                          Province
                        </label>
                        <SelectPicker
                          data={officeAddress.provinces}
                          block
                          placeholder="Select Province"
                          value={formik.values.officeProvince}
                          onChange={(v) =>
                            officeAddress.handleFieldChange("officeProvince", v)
                          }
                        />
                        {formik.touched.officeProvince &&
                          formik.errors.officeProvince && (
                            <div className="invalid-feedback d-block">
                              {formik.errors.officeProvince}
                            </div>
                          )}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="position-relative">
                        <label className="form-label fw-medium text-dark d-flex align-items-center">
                          <svg
                            width="14"
                            height="14"
                            fill="#0d47a1"
                            className="me-2 text-warning"
                            viewBox="0 0 16 16"
                          >
                            <path d="M6 1v3a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V1a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1zM1 7v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1zm7-6v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V1a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1zm5 6v3a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1z" />
                          </svg>
                          District
                        </label>
                        <SelectPicker
                          data={officeAddress.districts}
                          block
                          placeholder="Select District"
                          value={formik.values.officeDistrict}
                          onChange={(v) =>
                            officeAddress.handleFieldChange("officeDistrict", v)
                          }
                        />
                        {formik.touched.officeDistrict &&
                          formik.errors.officeDistrict && (
                            <div className="invalid-feedback d-block">
                              {formik.errors.officeDistrict}
                            </div>
                          )}
                      </div>
                    </div>

                    {/* Sector, Cell, and Village */}
                    <div className="col-md-4">
                      <div className="position-relative">
                        <label className="form-label fw-medium text-dark d-flex align-items-center">
                          <svg
                            width="14"
                            height="14"
                            fill="#0d47a1"
                            className="me-2 text-secondary"
                            viewBox="0 0 16 16"
                          >
                            <path d="M8 4.754a3.246 3.246 0 1 0 0 6.492 3.246 3.246 0 0 0 0-6.492zM5.754 8a2.246 2.246 0 1 1 4.492 0 2.246 2.246 0 0 1-4.492 0z" />
                            <path d="M9.796 1.343c-.527-1.79-3.065-1.79-3.592 0l-.094.319a.873.873 0 0 1-1.255.52l-.292-.16c-1.64-.892-3.433.902-2.54 2.541l.159.292a.873.873 0 0 1-.52 1.255l-.319.094c-1.79.527-1.79 3.065 0 3.592l.319.094a.873.873 0 0 1 .52 1.255l-.16.292c-.892 1.64.901 3.434 2.541 2.54l.292-.159a.873.873 0 0 1 1.255.52l.094.319c.527 1.79 3.065 1.79 3.592 0l.094-.319a.873.873 0 0 1 1.255-.52l.292.16c1.64.893 3.434-.902 2.54-2.541l-.159-.292a.873.873 0 0 1 .52-1.255l.319-.094c1.79-.527 1.79-3.065 0-3.592l-.319-.094a.873.873 0 0 1-.52-1.255l.16-.292c.893-1.64-.902-3.433-2.541-2.54l-.292.159a.873.873 0 0 1-1.255-.52l-.094-.319z" />
                          </svg>
                          Sector
                        </label>
                        <SelectPicker
                          data={officeAddress.sectors}
                          block
                          placeholder="Select Sector"
                          value={formik.values.officeSector}
                          onChange={(v) =>
                            officeAddress.handleFieldChange("officeSector", v)
                          }
                        />
                        {formik.touched.officeSector &&
                          formik.errors.officeSector && (
                            <div className="invalid-feedback d-block">
                              {formik.errors.officeSector}
                            </div>
                          )}
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="position-relative">
                        <label className="form-label fw-medium text-dark d-flex align-items-center">
                          <svg
                            width="14"
                            height="14"
                            fill="#0d47a1"
                            className="me-2 text-secondary"
                            viewBox="0 0 16 16"
                          >
                            <path d="M7 14s-3-2-3-6 3-6 3-6 3 2 3 6-3 6-3 6z" />
                            <path d="M7 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
                          </svg>
                          Cell
                        </label>
                        <SelectPicker
                          data={officeAddress.cells}
                          block
                          placeholder="Select Cell"
                          value={formik.values.officeCell}
                          onChange={(v) =>
                            officeAddress.handleFieldChange("officeCell", v)
                          }
                        />
                        {formik.touched.officeCell &&
                          formik.errors.officeCell && (
                            <div className="invalid-feedback d-block">
                              {formik.errors.officeCell}
                            </div>
                          )}
                      </div>
                    </div>

                    <div className="col-md-4">
                      <div className="position-relative">
                        <label className="form-label fw-medium text-dark d-flex align-items-center">
                          <svg
                            width="14"
                            height="14"
                            fill="#0d47a1"
                            className="me-2 text-success"
                            viewBox="0 0 16 16"
                          >
                            <path d="M2 13.5V7h1v6.5a.5.5 0 0 0 .5.5h9a.5.5 0 0 0 .5-.5V7h1v6.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5zm11-11V6l-2-2V2.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5z" />
                            <path d="m7.293 1.5-.896.896.707.707L7.5 2.707V6.5h1V2.707l.396.396.707-.707L8.707 1.5a1 1 0 0 0-1.414 0z" />
                          </svg>
                          Village
                        </label>
                        <SelectPicker
                          data={officeAddress.villages}
                          block
                          placeholder="Select Village"
                          value={formik.values.officeVillage}
                          onChange={(v) =>
                            formik.setFieldValue("officeVillage", v)
                          }
                        />
                        {formik.touched.officeVillage &&
                          formik.errors.officeVillage && (
                            <div className="invalid-feedback d-block">
                              {formik.errors.officeVillage}
                            </div>
                          )}
                      </div>
                    </div>
                  </div>

                  {/* Office Address Summary */}
                  {(formik.values.officeProvince ||
                    formik.values.officeDistrict ||
                    formik.values.officeSector ||
                    formik.values.officeCell ||
                    formik.values.officeVillage) && (
                    <div className="mt-4 p-3 bg-white rounded-3 border border-light">
                      <div className="d-flex align-items-start">
                        <svg
                          width="16"
                          height="16"
                          fill="#0d47a1"
                          className="text-warning me-2 mt-1 flex-shrink-0"
                          viewBox="0 0 16 16"
                        >
                          <path d="M2.5 14V1.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 .5.5V14a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5zm2-13v12h7V1H4.5z" />
                          <path d="M6 2h2v1H6V2zM6 4h2v1H6V4zM6 6h2v1H6V6zM6 8h2v1H6V8zM6 10h2v1H6v-1zM9 2h1v1H9V2zM9 4h1v1H9V4zM9 6h1v1H9V6zM9 8h1v1H9V8zM9 10h1v1H9v-1z" />
                        </svg>
                        <div>
                          <h6 className="mb-2 text-dark fw-semibold">
                            Selected Office Address
                          </h6>
                          <div className="text-muted small">
                            {[
                              formik.values.officeVillage &&
                                `Village: ${formik.values.officeVillage}`,
                              formik.values.officeCell &&
                                `Cell: ${formik.values.officeCell}`,
                              formik.values.officeSector &&
                                `Sector: ${formik.values.officeSector}`,
                              formik.values.officeDistrict &&
                                `District: ${formik.values.officeDistrict}`,
                              formik.values.officeProvince &&
                                `Province: ${formik.values.officeProvince}`,
                            ]
                              .filter(Boolean)
                              .join(" • ")}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="card-footer bg-white border-0 px-4 py-3">
                  <div className="d-flex align-items-center justify-content-between">
                    <small className="text-muted d-flex align-items-center">
                      <svg
                        width="14"
                        height="14"
                        fill="currentColor"
                        className="me-1"
                        viewBox="0 0 16 16"
                      >
                        <path d="M2.5 14V1.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 .5.5V14a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5zm2-13v12h7V1H4.5z" />
                        <path d="M6 2h2v1H6V2zM6 4h2v1H6V4zM6 6h2v1H6V6zM6 8h2v1H6V8zM6 10h2v1H6v-1zM9 2h1v1H9V2zM9 4h1v1H9V4zM9 6h1v1H9V6zM9 8h1v1H9V8zM9 10h1v1H9v-1z" />
                      </svg>
                      Business address information is secure
                    </small>
                    <div className="d-flex align-items-center text-warning">
                      <svg
                        width="14"
                        height="14"
                        fill="#0d47a1"
                        className="me-1"
                        viewBox="0 0 16 16"
                      >
                        <path d="M2.5 14V1.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 .5.5V14a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5zm2-13v12h7V1H4.5z" />
                        <path d="M6 2h2v1H6V2zM6 4h2v1H6V4zM6 6h2v1H6V6zM6 8h2v1H6V8zM6 10h2v1H6v-1zM9 2h1v1H9V2zM9 4h1v1H9V4zM9 6h1v1H9V6zM9 8h1v1H9V8zM9 10h1v1H9v-1z" />
                      </svg>
                      <small className="fw-medium" style={{ color: "#0d47a1" }}>
                        Business Location
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <>
                {/* Required Documents Section */}
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-4">
                  {/* Header Section */}
                  <div
                    className="card-header bg-gradient border-0 py-3 px-4"
                    style={{
                      background:
                        "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
                    }}
                  >
                    <div className="d-flex align-items-center">
                      <h5 className="mb-0 text-dark fw-semibold">
                        Required Documents
                      </h5>
                    </div>
                  </div>

                  {/* Form Content */}
                  <div
                    className="card-body p-4"
                    style={{ background: "#f1f5f9" }}
                  >
                    {/* Documents Info */}
                    <div className="mb-4 p-3 bg-white rounded-3 border-start border-4 border-danger">
                      <div className="d-flex align-items-start">
                        <svg
                          width="16"
                          height="16"
                          fill="currentColor"
                          className="text-danger me-2 mt-1 flex-shrink-0"
                          viewBox="0 0 16 16"
                        >
                          <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
                        </svg>
                        <div>
                          <small className="text-danger fw-medium mb-1 d-block">
                            Document Requirements
                          </small>
                          <small className="text-muted mb-0">
                            All documents listed below are mandatory for your
                            application. Please ensure all files are clear and
                            legible.
                          </small>
                        </div>
                      </div>
                    </div>

                    {/* Documents Table */}
                    <div className="bg-white rounded-3 border border-light overflow-hidden">
                      <div className="table-responsive">
                        <table className="table table-hover mb-0 align-middle">
                          <thead>
                            <tr className="bg-light border-0">
                              <th className="py-3 px-4 border-0 text-dark fw-semibold">
                                <div className="d-flex align-items-center">
                                  <svg
                                    width="16"
                                    height="16"
                                    fill="currentColor"
                                    className="me-2 text-danger"
                                    viewBox="0 0 16 16"
                                  >
                                    <path d="M4 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H4zm0 1h8a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z" />
                                  </svg>
                                  Document
                                </div>
                              </th>
                              <th className="py-3 px-4 border-0 text-dark fw-semibold">
                                <div className="d-flex align-items-center">
                                  <svg
                                    width="16"
                                    height="16"
                                    fill="currentColor"
                                    className="me-2 text-warning"
                                    viewBox="0 0 16 16"
                                  >
                                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
                                    <path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0zM7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 4.995z" />
                                  </svg>
                                  Status
                                </div>
                              </th>
                              <th className="py-3 px-4 border-0 text-dark fw-semibold">
                                <div className="d-flex align-items-center">
                                  <svg
                                    width="16"
                                    height="16"
                                    fill="currentColor"
                                    className="me-2 text-success"
                                    viewBox="0 0 16 16"
                                  >
                                    <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z" />
                                    <path d="M7.646 1.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 2.707V11.5a.5.5 0 0 1-1 0V2.707L5.354 4.854a.5.5 0 1 1-.708-.708l3-3z" />
                                  </svg>
                                  Action
                                </div>
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <FileUploadRow
                              label="National ID"
                              fieldName="nationalId"
                              formik={formik}
                            />
                            <FileUploadRow
                              label="Birth Certificate"
                              fieldName="birthCertificate"
                              formik={formik}
                            />
                            <FileUploadRow
                              label="Certificate of Nationality"
                              fieldName="certificateOfNationality"
                              formik={formik}
                            />
                            <FileUploadRow
                              label="Notarized Law Degree"
                              fieldName="lawDegree"
                              formik={formik}
                            />
                            <FileUploadRow
                              label="Criminal Record Certificate"
                              fieldName="criminalRecord"
                              formik={formik}
                            />
                            <FileUploadRow
                              label="Curriculum Vitae (CV)"
                              fieldName="cv"
                              formik={formik}
                            />
                            <FileUploadRow
                              label="Certificate of Good Conduct"
                              fieldName="goodConduct"
                              formik={formik}
                            />
                            <FileUploadRow
                              label="Application Letter"
                              fieldName="applicationLetter"
                              formik={formik}
                            />
                            <FileUploadRow
                              label="Service Certificate of Experience"
                              fieldName="experienceCertificate"
                              formik={formik}
                            />
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Upload Guidelines */}
                    <div className="mt-4 p-3 bg-white rounded-3 border border-light">
                      <div className="row g-3">
                        <div className="col-md-4">
                          <div className="d-flex align-items-start">
                            <div className="bg-info bg-opacity-10 rounded-circle p-2 me-3 mt-1">
                              <svg
                                width="14"
                                height="14"
                                fill="currentColor"
                                className="text-info"
                                viewBox="0 0 16 16"
                              >
                                <path d="M14 1a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H4.414A2 2 0 0 0 3 11.586l-2 2V2a1 1 0 0 1 1-1h12zM2 0a2 2 0 0 0-2 2v12.793a.5.5 0 0 0 .854.353l2.853-2.853A1 1 0 0 1 4.414 12H14a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2H2z" />
                              </svg>
                            </div>
                            <div>
                              <small className="text-info fw-medium d-block mb-1">
                                File Format
                              </small>
                              <small className="text-muted">
                                PDF, JPG, PNG only
                              </small>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="d-flex align-items-start">
                            <div className="bg-warning bg-opacity-10 rounded-circle p-2 me-3 mt-1">
                              <svg
                                width="14"
                                height="14"
                                fill="currentColor"
                                className="text-warning"
                                viewBox="0 0 16 16"
                              >
                                <path d="M8 2a5.53 5.53 0 0 0-3.594 1.342c-.766.66-1.321 1.52-1.464 2.383C1.266 6.095 0 7.555 0 9.318 0 11.366 1.708 13 3.781 13h8.906C14.502 13 16 11.57 16 9.773c0-1.636-1.281-2.99-2.906-3.129A6.35 6.35 0 0 0 8 2z" />
                              </svg>
                            </div>
                            <div>
                              <small className="text-warning fw-medium d-block mb-1">
                                File Size
                              </small>
                              <small className="text-muted">
                                Maximum 5MB per file
                              </small>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="d-flex align-items-start">
                            <div className="bg-success bg-opacity-10 rounded-circle p-2 me-3 mt-1">
                              <svg
                                width="14"
                                height="14"
                                fill="currentColor"
                                className="text-success"
                                viewBox="0 0 16 16"
                              >
                                <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.061L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z" />
                              </svg>
                            </div>
                            <div>
                              <small className="text-success fw-medium d-block mb-1">
                                Quality
                              </small>
                              <small className="text-muted">
                                Clear and legible scans
                              </small>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="card-footer bg-white border-0 px-4 py-3">
                    <div className="d-flex align-items-center justify-content-between">
                      <small className="text-muted d-flex align-items-center">
                        <svg
                          width="14"
                          height="14"
                          fill="currentColor"
                          className="me-1"
                          viewBox="0 0 16 16"
                        >
                          <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
                        </svg>
                        All documents are securely stored and encrypted
                      </small>
                      <div className="d-flex align-items-center text-danger">
                        <svg
                          width="14"
                          height="14"
                          fill="currentColor"
                          className="me-1"
                          viewBox="0 0 16 16"
                        >
                          <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
                        </svg>
                        <small className="fw-medium">All Required</small>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Declaration Section */}
                <div className="card shadow-sm border-0 rounded-4 p-4 mb-4">
                  <div className="form-check">
                    <Checkbox
                      name="declaration"
                      checked={formik.values.declaration}
                      onChange={(_, checked) =>
                        formik.setFieldValue("declaration", checked)
                      }
                    >
                      <label
                        className="form-check-label ms-2"
                        style={{ fontSize: 16, fontWeight: 500 }}
                      >
                        I hereby declare that the information provided is true
                        and correct. I understand that any falsification of
                        information may lead to rejection of my application or
                        revocation of my notary status.
                      </label>
                    </Checkbox>
                  </div>
                  {formik.touched.declaration && formik.errors.declaration && (
                    <div className="text-danger fw-bold mt-2">
                      {formik.errors.declaration}
                    </div>
                  )}
                </div>
              </>
            )}
          </>
        )}

        <ButtonToolbar className="justify-content-between my-4">
          <Button
            style={{ color: "black", backgroundColor: "#dee2e6" }}
            onClick={goBack}
            text={"Back"}
            disabled={currentStep === 0}
          />
          {currentStep < steps.length - 1 ? (
            <Button onClick={goNext} text={"Next"} />
          ) : (
            <Button
              text={translation.submit || "Submit Application"}
              type="submit"
              style={{ backgroundColor: "#0d47a1" }}
              loading={formik.isSubmitting}
              disabled={!formik.values.declaration}
            />
          )}
        </ButtonToolbar>
      </form>
    </FormikProvider>
  );
};

// --- 4. The Parent Page Component (with Formik logic) ---
export default function CreateAccount() {
  const { translation } = useContext(LanguageContext);
  const navigate = useNavigate();
  const [citizenInfo, setCitizenInfo] = useState<any>({});
  const [open, setOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const formik = useFormik<ApplyNotary>({
    initialValues: initialValues,
    validationSchema: validationSchema(translation),
    onSubmit: async (values) => {
      try {
        const formData = new FormData();

        // --- Map formik values to the API's expected field names ---
        formData.append("nationalId", values.nationalIdNumber);
        formData.append("firstName", values.firstName);
        formData.append("lastName", values.lastName);
        formData.append("dateOfBirth", values.dateOfBirth);
        formData.append("gender", values.gender);
        formData.append("phoneNumber", values.phoneNumber);
        formData.append("email", values.email);
        formData.append("resProvince", values.resProvince);
        formData.append("resDistrict", values.resDistrict);
        formData.append("resSector", values.resSector);
        formData.append("resCell", values.resCell);
        formData.append("resVillage", values.resVillage);
        formData.append("officeProvince", values.officeProvince);
        formData.append("officeDistrict", values.officeDistrict);
        formData.append("officeSector", values.officeSector);
        formData.append("officeVillage", values.officeVillage);

        // --- Append files with the correct API keys ---
        if (values.cv) formData.append("cv", values.cv);
        if (values.nationalId)
          formData.append("nationalIdDoc", values.nationalId);
        if (values.criminalRecord)
          formData.append("criminalRecord", values.criminalRecord);
        if (values.birthCertificate)
          formData.append("birthCertificate", values.birthCertificate);
        if (values.applicationLetter)
          formData.append("applicationLetter", values.applicationLetter);
        if (values.lawDegree)
          formData.append("notarizedLawDegree", values.lawDegree);
        if (values.experienceCertificate)
          formData.append(
            "experienceCertificate",
            values.experienceCertificate
          );
        if (values.goodConduct)
          formData.append("goodConductCertificate", values.goodConduct);
        if (values.certificateOfNationality)
          formData.append(
            "nationalityCertificate",
            values.certificateOfNationality
          );

        // Get auth token from storage
        toastMessage("info", "Submitting your application...");

        const res = await fetch(
          "https://minijust.nss.api.dev.huzalabs.com/api/v1/notary-applications",
          {
            method: "POST",
            body: formData,
          }
        );

        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(
            errorData.message ||
              "Submission failed. Please check your details and try again."
          );
        }

        setOpen(true); // Show success modal
      } catch (error: any) {
        toastMessage("error", error.message);
      }
    },
  });

  useEffect(() => {
    if (
      formik.values.nationalIdNumber.length === 16 &&
      !formik.errors.nationalIdNumber
    ) {
      // Mock fetching citizen info
      const info = {
        idNumber: formik.values.nationalIdNumber,
        firstName: "",
        lastName: "",
        dob: "",
        gender: "",
      };
      setCitizenInfo(info);
      // Pre-fill formik values
      formik.setFieldValue("firstName", info.firstName);
      formik.setFieldValue("lastName", info.lastName);
      formik.setFieldValue("dateOfBirth", info.dob);
      formik.setFieldValue("gender", info.gender);
      setShowForm(true);
    } else {
      setCitizenInfo({});
      setShowForm(false);
    }
  }, [formik.values.nationalIdNumber, formik.errors.nationalIdNumber]);

  return (
    <>
      <div className="container">
        <div
          style={{
            backgroundImage: `url(${loginBackground})`,
            backgroundSize: "cover",
            borderRadius: 10,
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            padding: "36px 32px 24px 32px",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            gap: 24,
            margin: '10px 10px 0px 10px',
          }}
        >
          <i className="fa fa-user-tie fa-3x" style={{ opacity: 0.9 }} />
          <div>
            <h2
              style={{
                color: "#fff",
                margin: 0,
                fontWeight: '500',
                letterSpacing: 1,
                fontSize: 32,
              }}
            >
              Private Notary Application
            </h2>
          </div>
        </div>
        <div className="container">
          <CreateAccountForm
            formik={formik}
            citizenInfo={citizenInfo}
            form={showForm}
          />
        </div>
      </div>
      <Modal show={open} handleClose={() => setOpen(false)}>
        <center>
          <Icon name="check" />
          <Text className="mb-2" weight="semibold">
            {translation.app_sent_success_title ||
              "Application Sent Successfully"}
          </Text>
          <Button
            onClick={() => navigate("/authentication/login")}
            text={translation.close || "Close"}
          />
        </center>
      </Modal>
    </>
  );
}
