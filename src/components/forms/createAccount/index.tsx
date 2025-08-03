import { LanguageContext } from "@/context/LanguageContext";
import { ChangeEvent, useContext, useState, useEffect, useRef } from "react";
import { Districts, Sectors, Cells, Villages } from 'rwanda';
import Input from "@/components/input";
import Button from "@/components/button";
import { Text, Divider, SelectPicker, Uploader, Message } from "rsuite";
import * as Yup from "yup";

type FormTypes = {
  errors: any;
  handleSubmit: () => void;
  isSubmitting: boolean;
  values: any;
  handleChange: (e: ChangeEvent<any>) => void;
  setFieldValue: any;
  citizenInfo: any;
};

export default function Form({
  errors,
  handleSubmit,
  isSubmitting,
  values,
  setFieldValue,
  citizenInfo,
}: FormTypes) {
  const { translation } = useContext(LanguageContext);

  // State variables for address dropdowns
  const [provinces, setProvinces] = useState([
    { label: translation.kigali_city, value: "Kigali" },
    { label: translation.eastern_province, value: "East" },
    { label: translation.northern_province, value: "North" },
    { label: translation.southern_province, value: "South" },
    { label: translation.western_province, value: "West" }
  ]);

  // State for selected residential address values
  const [selectedProvince, setSelectedProvince] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedSector, setSelectedSector] = useState("");
  const [selectedCell, setSelectedCell] = useState("");
  const [selectedVillage, setSelectedVillage] = useState("");

  // State for dropdown options
  const [districts, setDistricts] = useState([]);
  const [sectors, setSectors] = useState([]);
  const [cells, setCells] = useState([]);
  const [villages, setVillages] = useState([]);

  // Office address dropdowns
  const [officeProvinces, setOfficeProvinces] = useState([
    { label: translation.kigali_city, value: "Kigali" },
    { label: translation.eastern_province, value: "East" },
    { label: translation.northern_province, value: "North" },
    { label: translation.southern_province, value: "South" },
    { label: translation.western_province, value: "West" }
  ]);

  // State for selected office address values
  const [selectedOfficeProvince, setSelectedOfficeProvince] = useState("");
  const [selectedOfficeDistrict, setSelectedOfficeDistrict] = useState("");
  const [selectedOfficeSector, setSelectedOfficeSector] = useState("");
  const [selectedOfficeVillage, setSelectedOfficeVillage] = useState("");

  // State for office dropdown options
  const [officeDistricts, setOfficeDistricts] = useState([]);
  const [officeSectors, setOfficeSectors] = useState([]);
  const [officeCells, setOfficeCells] = useState([]);
  const [officeVillages, setOfficeVillages] = useState([]);

  // Handle file upload validation
  const handleFileChange = (name: string, fileList: any) => {
    const file = fileList[fileList.length - 1];
    if (file && file.blobFile) {
      // Only store the file in Formik state, do not upload
      // Optionally validate type and size here
      if (file.blobFile.type !== "application/pdf") {
        setFieldValue(`${name}Error`, "Only PDF files are allowed");
        return;
      }
      if (file.blobFile.size > 10 * 1024 * 1024) {
        setFieldValue(`${name}Error`, "File size should not exceed 10MB");
        return;
      }
      setFieldValue(name, file.blobFile);
      setFieldValue(`${name}Error`, null);
    }
  };

  // Handle residential province selection and load appropriate districts
  const handleProvinceChange = (value: string) => {
    setSelectedProvince(value);
    setFieldValue("province", value);

    if (value) {
      try {
        // Get districts from the rwanda package
        const districtList = Districts(value);
        // Transform district data for SelectPicker
        const formattedDistricts = districtList.map(district => ({
          label: district,
          value: district
        }));
        setDistricts(formattedDistricts);
      } catch (error) {
        console.error("Error fetching districts:", error);
        setDistricts([]);
      }
    } else {
      setDistricts([]);
    }

    // Clear dependent fields
    setSelectedDistrict("");
    setSelectedSector("");
    setSelectedCell("");
    setSelectedVillage("");
    setFieldValue("district", null);
    setFieldValue("sector", null);
    setFieldValue("cell", null);
    setFieldValue("village", null);
    setSectors([]);
    setCells([]);
    setVillages([]);
  };

  // Handle residential district selection and load appropriate sectors
  const handleDistrictChange = (value: string) => {
    setSelectedDistrict(value);
    setFieldValue("district", value);

    if (selectedProvince && value) {
      try {
        // Get sectors from the rwanda package
        const sectorList = Sectors(selectedProvince, value);
        // Transform sector data for SelectPicker
        const formattedSectors = sectorList.map(sector => ({
          label: sector,
          value: sector
        }));
        setSectors(formattedSectors);
      } catch (error) {
        console.error("Error fetching sectors:", error);
        setSectors([]);
      }
    } else {
      setSectors([]);
    }

    // Clear dependent fields
    setSelectedSector("");
    setSelectedCell("");
    setSelectedVillage("");
    setFieldValue("sector", null);
    setFieldValue("cell", null);
    setFieldValue("village", null);
    setCells([]);
    setVillages([]);
  };

  // Handle residential sector selection and load appropriate cells
  const handleSectorChange = (value: string) => {
    setSelectedSector(value);
    setFieldValue("sector", value);

    if (selectedProvince && selectedDistrict && value) {
      try {
        // Get cells from the rwanda package
        const cellList = Cells(selectedProvince, selectedDistrict, value);
        // Transform cell data for SelectPicker
        const formattedCells = cellList.map(cell => ({
          label: cell,
          value: cell
        }));
        setCells(formattedCells);
      } catch (error) {
        console.error("Error fetching cells:", error);
        setCells([]);
      }
    } else {
      setCells([]);
    }

    // Clear dependent fields
    setSelectedCell("");
    setSelectedVillage("");
    setFieldValue("cell", null);
    setFieldValue("village", null);
    setVillages([]);
  };

  // Handle residential cell selection and load appropriate villages
  const handleCellChange = (value: string) => {
    setSelectedCell(value);
    setFieldValue("cell", value);

    if (selectedProvince && selectedDistrict && selectedSector && value) {
      try {
        // Get villages from the rwanda package
        const villageList = Villages(selectedProvince, selectedDistrict, selectedSector, value);
        // Transform village data for SelectPicker
        const formattedVillages = villageList.map(village => ({
          label: village,
          value: village
        }));
        setVillages(formattedVillages);
      } catch (error) {
        console.error("Error fetching villages:", error);
        setVillages([]);
      }
    } else {
      setVillages([]);
    }

    // Clear dependent fields
    setSelectedVillage("");
    setFieldValue("village", null);
  };

  // Handle residential village selection
  const handleVillageChange = (value: string) => {
    setSelectedVillage(value);
    setFieldValue("village", value);
  };

  // Handle office province selection and load appropriate districts
  const handleOfficeProvinceChange = (value: string) => {
    setSelectedOfficeProvince(value);
    setFieldValue("officeProvince", value);

    if (value) {
      try {
        // Get districts from the rwanda package
        const districtList = Districts(value);
        // Transform district data for SelectPicker
        const formattedDistricts = districtList.map(district => ({
          label: district,
          value: district
        }));
        setOfficeDistricts(formattedDistricts);
      } catch (error) {
        console.error("Error fetching office districts:", error);
        setOfficeDistricts([]);
      }
    } else {
      setOfficeDistricts([]);
    }

    // Clear dependent fields
    setSelectedOfficeDistrict("");
    setSelectedOfficeSector("");
    setSelectedOfficeVillage("");
    setFieldValue("officeDistrict", null);
    setFieldValue("officeSector", null);
    setFieldValue("officeVillage", null);
    setOfficeSectors([]);
    setOfficeCells([]);
    setOfficeVillages([]);
  };

  // Handle office district selection and load appropriate sectors
  const handleOfficeDistrictChange = (value: string) => {
    setSelectedOfficeDistrict(value);
    setFieldValue("officeDistrict", value);

    if (selectedOfficeProvince && value) {
      try {
        // Get sectors from the rwanda package
        const sectorList = Sectors(selectedOfficeProvince, value);
        // Transform sector data for SelectPicker
        const formattedSectors = sectorList.map(sector => ({
          label: sector,
          value: sector
        }));
        setOfficeSectors(formattedSectors);
      } catch (error) {
        console.error("Error fetching office sectors:", error);
        setOfficeSectors([]);
      }
    } else {
      setOfficeSectors([]);
    }

    // Clear dependent fields
    setSelectedOfficeSector("");
    setSelectedOfficeVillage("");
    setFieldValue("officeSector", null);
    setFieldValue("officeVillage", null);
    setOfficeCells([]);
    setOfficeVillages([]);
  };

  // Handle office sector selection and load appropriate cells
  const handleOfficeSectorChange = (value: string) => {
    setSelectedOfficeSector(value);
    setFieldValue("officeSector", value);

    if (selectedOfficeProvince && selectedOfficeDistrict && value) {
      try {
        // Get cells from the rwanda package
        const cellList = Cells(selectedOfficeProvince, selectedOfficeDistrict, value);

        // Transform cell data for SelectPicker
        const formattedCells = cellList.map(cell => ({
          label: cell,
          value: cell
        }));
        setOfficeCells(formattedCells);
      } catch (error) {
        console.error("Error fetching office cells:", error);
        setOfficeCells([]);
      }
    } else {
      setOfficeCells([]);
    }

    // Clear dependent fields
    setSelectedOfficeVillage("");
    setFieldValue("officeVillage", null);
    setOfficeVillages([]);
  };

  // Handle office cell selection and load appropriate villages
  const handleOfficeCellChange = (value: string) => {
    setSelectedOfficeCell(value);
    setFieldValue("officeCell", value);

    if (selectedOfficeProvince && selectedOfficeDistrict && selectedOfficeSector && value) {
      try {
        // Get villages from the rwanda package
        const villageList = Villages(selectedOfficeProvince, selectedOfficeDistrict, selectedOfficeSector, value);
        // Transform village data for SelectPicker
        const formattedVillages = villageList.map(village => ({
          label: village,
          value: village
        }));
        setOfficeVillages(formattedVillages);
      } catch (error) {
        console.error("Error fetching office villages:", error);
        setOfficeVillages([]);
      }
    } else {
      setOfficeVillages([]);
    }

    // Clear dependent fields
    setSelectedOfficeVillage("");
    setFieldValue("officeVillage", null);
  };

  // Handle office village selection
  const handleOfficeVillageChange = (value: string) => {
    setSelectedOfficeVillage(value);
    setFieldValue("officeVillage", value);
  };

  // At the top of the component, add refs for each file input
  const cvInputRef = useRef<HTMLInputElement>(null);
  const nationalIdInputRef = useRef<HTMLInputElement>(null);
  const criminalRecordInputRef = useRef<HTMLInputElement>(null);
  const birthCertificateInputRef = useRef<HTMLInputElement>(null);
  const applicationLetterInputRef = useRef<HTMLInputElement>(null);
  const lawDegreeInputRef = useRef<HTMLInputElement>(null);
  const experienceCertificateInputRef = useRef<HTMLInputElement>(null);
  const goodConductInputRef = useRef<HTMLInputElement>(null);
  const certificateOfNationalityInputRef = useRef<HTMLInputElement>(null);

  // Gender options for dropdown
  const genderOptions = [
    { label: translation.male || 'Male', value: 'male' },
    { label: translation.female || 'Female', value: 'female' },
  ];

  const initialValues = {
    nationalIdNumber: "",
    phoneNumber: "",
    email: "",
    province: "",
    district: "",
    sector: "",
    cell: "",
    village: "",
    officeProvince: "",
    officeDistrict: "",
    officeSector: "",
    officeVillage: "",
    cv: null,
    nationalId: null,
    criminalRecord: null,
    birthCertificate: null,
    applicationLetter: null,
    lawDegree: null,
    experienceCertificate: null,
    goodConduct: null,
    certificateOfNationality: null,
    declaration: false,
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
  };

  const validationSchema = Yup.object({
    nationalIdNumber: Yup.string()
      .length(16, translation.m16)
      .required(translation.national_id_number_required)
      .typeError(translation.national_id_number_required),
    phoneNumber: Yup.string()
      .matches(/^\+\d{10,15}$/, translation.phone_number_required)
      .required(translation.phone_number_required)
      .typeError(translation.phone_number_required),
    email: Yup.string()
      .email(translation.invalid_email)
      .required(translation.email_address_required)
      .typeError(translation.email_address_required),
    dateOfBirth: Yup.string()
      .matches(/^\d{4}-\d{2}-\d{2}$/, 'Date of birth must be in YYYY-MM-DD format')
      .required('Date of birth is required'),
    gender: Yup.string()
      .oneOf(['male', 'female'], 'Gender must be one of: male, female')
      .required('Gender is required'),
    // ... other validations ...
    // Make officeCell and officeVillage optional
    officeCell: Yup.string().notRequired(),
    officeVillage: Yup.string().notRequired(),
  });

  // Add responsive styles at the bottom of the file
  // If using CSS-in-JS, you can use a <style jsx> block, otherwise add a <style> tag or import a CSS file

  // If you are not using CSS modules or styled-components, you can add a <style> tag like this:

  /* Responsive styles for create account form */
  const responsiveStyles = `
  @media (max-width: 900px) {
    .formBody {
      padding: 16px !important;
    }
    .card.p-4 {
      padding: 16px !important;
    }
    .row.g-4, .row.g-3, .row.mb-4 {
      gap: 12px !important;
    }
  }
  @media (max-width: 600px) {
    .formBody {
      padding: 4px !important;
    }
    .card.p-4 {
      padding: 8px !important;
    }
    .row.mb-4, .row.g-4, .row.g-3 {
      flex-direction: column !important;
      gap: 8px !important;
    }
    .col-md-12, .col-md-6, .col-md-4 {
      width: 100% !important;
      max-width: 100% !important;
      flex: 0 0 100% !important;
    }
    .d-flex.align-items-center {
      flex-direction: column !important;
      align-items: flex-start !important;
      gap: 8px !important;
    }
    .table-responsive {
      overflow-x: auto;
    }
    .table {
      font-size: 13px;
    }
  }
  `;

  // For dateOfBirth, ensure value is always in YYYY-MM-DD format
  const formatDateToISO = (dateStr: string) => {
    if (!dateStr) return '';
    // If already in YYYY-MM-DD, return as is
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
    // Try to parse other formats
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) {
      return d.toISOString().slice(0, 10);
    }
    return '';
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #e0e7ff 0%, #f8fafc 100%)', padding: '40px 0' }}>
      <div style={{ width: '100%', borderRadius: 24, boxShadow: '0 8px 32px rgba(80,80,160,0.10)', background: '#fff' }}>
        {/* Header */}
        <div style={{
          background: '#0D47A1',
          borderRadius: '24px 24px 0 0',
          padding: '36px 32px 24px 32px',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          gap: 24,
        }}>
          <i className="fa fa-user-tie fa-3x" style={{ opacity: 0.9 }} />
          <div>
            <h2 style={{ color: "#fff", margin: 0, fontWeight: 700, letterSpacing: 1, fontFamily: '-apple-system', fontSize: 32 }}>Private Notary Application</h2>
            {/* Subtitle removed as requested */}
          </div>
        </div>
        <form
          //onSubmit={handleSubmit}
          className="formBody"
          style={{ padding: 40 }}
        >
          {/* Section: Applicant Info */}
          <div className="row mb-4">
            <div className="col-md-12">
              <div className="card shadow-sm border-0 rounded-4 p-4 mb-0" style={{ background: '#f1f5f9' }}>
                <div className="d-flex align-items-center mb-3">
                  <i className="fa fa-id-card fa-lg text-primary me-2" />
                  <h4 className="mb-0 text-primary" style={{ fontWeight: 600 }}>Applicant Information</h4>
                </div>
                <Input
                  name="nationalIdNumber"
                  label={translation.national_id_number}
                  placeholder={translation.national_id_number_placeholder}
                  required
                  value={values.nationalIdNumber}
                  onChange={(value) => setFieldValue("nationalIdNumber", value)}
                  error={errors.nationalIdNumber}
                  leftIcon="badge"
                  testId="nationalIdNumber"
                  type="number"
                  maxLength={16}
                  helperContent={
                    citizenInfo &&
                    citizenInfo?.idNumber && (
                      <div className="mt-4 mb-2 p-3 bg-white rounded shadow-sm">
                        <div className="mb-2">
                          <Text className="textPrimary fw-bold">Verified Applicant Information</Text>
                        </div>
                        <div className="row g-3">
                          <div className="col-md-6">
                            <div className="form-group">
                              <label className="form-label text-muted">{translation.first_name}</label>
                              <Input
                                name="firstName"
                                value={values.firstName || citizenInfo.firstName || ''}
                                onChange={(value) => setFieldValue('firstName', value)}
                                className="bg-light"
                                leftIcon="person"
                                placeholder={translation.first_name_placeholder}
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="form-group">
                              <label className="form-label text-muted">{translation.last_name}</label>
                              <Input
                                name="lastName"
                                value={values.lastName || citizenInfo.lastName || ''}
                                onChange={(value) => setFieldValue('lastName', value)}
                                className="bg-light"
                                leftIcon="person"
                                placeholder={translation.last_name_placeholder}
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="form-group">
                              <Input
                                name="dateOfBirth"
                                label={translation.dateOfBirth}
                                value={formatDateToISO(values.dateOfBirth || citizenInfo.dob || '')}
                                onChange={(value) => setFieldValue('dateOfBirth', formatDateToISO(value))}
                                className="bg-light"
                                leftIcon="calendar_month"
                                placeholder={translation.date_of_birth_placeholder || 'YYYY-MM-DD'}
                                type="date"
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="form-group">
                              <label className="form-label text-muted">{translation.gender}</label>
                              <select
                                name="gender"
                                className="form-control bg-light"
                                value={values.gender || citizenInfo.gender || ''}
                                onChange={e => setFieldValue('gender', e.target.value)}
                              >
                                <option value="">{translation.gender_placeholder || 'Select gender'}</option>
                                {genderOptions.map(opt => (
                                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  }
                />
              </div>
            </div>
          </div>
          {citizenInfo && citizenInfo.idNumber && (
            <>
              {/* Section: Contact Info */}
              <div className="row mb-4">
                <div className="col-md-12">
                  <div className="card shadow-sm border-0 rounded-4 p-4 mb-0" style={{ background: '#f8fafc' }}>
                    <div className="d-flex align-items-center mb-3">
                      <i className="fa fa-phone fa-lg text-success me-2" />
                      <h5 className="mb-0 text-success" style={{ fontWeight: 600 }}>Contact Information</h5>
                    </div>
                    <div className="row g-4">
                      <div className="col-md-6">
                        <Input
                          name="phoneNumber"
                          label={translation.phone_number}
                          placeholder={translation.phone_number_placeholder || '+250XXXXXXXXX'}
                          required
                          value={values.phoneNumber}
                          onChange={(value) => {
                            // Only allow + and digits
                            const sanitized = value.replace(/[^\d+]/g, '');
                            setFieldValue("phoneNumber", sanitized);
                          }}
                          error={errors.phoneNumber}
                          leftIcon="phone"
                          testId="phoneNumber"
                          type="tel"
                          helperContent={<span style={{ fontSize: 12 }}>Format: +250XXXXXXXXX</span>}
                        />
                      </div>
                      <div className="col-md-6">
                        <Input
                          name="email"
                          label={translation.email_address}
                          placeholder={translation.email_address_placeholder}
                          required
                          value={values.email}
                          onChange={(value) => setFieldValue("email", value)}
                          error={errors.email}
                          leftIcon="email"
                          testId="email"
                          type="email"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Section: Residence Address */}
              <div className="row mb-4">
                <div className="col-md-12">
                  <div className="card shadow-sm border-0 rounded-4 p-4 mb-0" style={{ background: '#f1f5f9' }}>
                    <div className="d-flex align-items-center mb-3">
                      <i className="fa fa-home fa-lg text-info me-2" />
                      <h5 className="mb-0 text-info" style={{ fontWeight: 600 }}>Residence Address</h5>
                    </div>
                    <div className="row g-4">
                      <div className="col-md-6">
                        <label className="form-label required">Province</label>
                        <SelectPicker data={provinces} block placeholder="Select Province" value={values.province} onChange={(value) => value && handleProvinceChange(value)} cleanable={false} />
                        {errors.province && <div className="text-danger fw-bold mt-1">{errors.province}</div>}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label required">District</label>
                        <SelectPicker data={districts} block placeholder="Select District" value={values.district} onChange={(value) => value && handleDistrictChange(value)} disabled={!values.province} cleanable={false} />
                        {errors.district && <div className="text-danger fw-bold mt-1">{errors.district}</div>}
                      </div>
                      <div className="col-md-4">
                        <label className="form-label required">Sector</label>
                        <SelectPicker data={sectors} block placeholder="Select Sector" value={values.sector} onChange={(value) => value && handleSectorChange(value)} disabled={!values.district} cleanable={false} />
                        {errors.sector && <div className="text-danger fw-bold mt-1">{errors.sector}</div>}
                      </div>
                      <div className="col-md-4">
                        <label className="form-label">Cell</label>
                        <SelectPicker data={cells} block placeholder="Select Cell" value={values.cell} onChange={(value) => value && handleCellChange(value)} disabled={!values.sector} cleanable={false} />
                        {errors.cell && <div className="text-danger fw-bold mt-1">{errors.cell}</div>}
                      </div>
                      <div className="col-md-4">
                        <label className="form-label">Village</label>
                        <SelectPicker data={villages} block placeholder="Select Village" value={values.village} onChange={(value) => value && handleVillageChange(value)} disabled={!values.cell} cleanable={false} />
                        {errors.village && <div className="text-danger fw-bold mt-1">{errors.village}</div>}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Section: Office Address */}
              <div className="row mb-4">
                <div className="col-md-12">
                  <div className="card shadow-sm border-0 rounded-4 p-4 mb-0" style={{ background: '#f8fafc' }}>
                    <div className="d-flex align-items-center mb-3">
                      <i className="fa fa-building fa-lg text-warning me-2" />
                      <h5 className="mb-0 text-warning" style={{ fontWeight: 600 }}>Office Address</h5>
                    </div>
                    <div className="row g-4">
                      <div className="col-md-6">
                        <label className="form-label required">Province</label>
                        <SelectPicker data={officeProvinces} block placeholder="Select Province" value={values.officeProvince} onChange={(value) => value && handleOfficeProvinceChange(value)} cleanable={false} />
                        {errors.officeProvince && <div className="text-danger fw-bold mt-1">{errors.officeProvince}</div>}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label required">District</label>
                        <SelectPicker data={officeDistricts} block placeholder="Select District" value={values.officeDistrict} onChange={(value) => value && handleOfficeDistrictChange(value)} disabled={!values.officeProvince} cleanable={false} />
                        {errors.officeDistrict && <div className="text-danger fw-bold mt-1">{errors.officeDistrict}</div>}
                      </div>
                      <div className="col-md-4">
                        <label className="form-label required">Sector</label>
                        <SelectPicker data={officeSectors} block placeholder="Select Sector" value={values.officeSector} onChange={(value) => value && handleOfficeSectorChange(value)} disabled={!values.officeDistrict} cleanable={false} />
                        {errors.officeSector && <div className="text-danger fw-bold mt-1">{errors.officeSector}</div>}
                      </div>
                      <div className="col-md-4">
                        <label className="form-label">Village</label>
                        <SelectPicker data={officeVillages} block placeholder="Select Village" value={values.officeVillage} onChange={(value) => value && handleOfficeVillageChange(value)} disabled={!values.officeSector} cleanable={false} />
                        {errors.officeVillage && <div className="text-danger fw-bold mt-1">{errors.officeVillage}</div>}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Section: Required Documents */}
              <div className="row mb-4">
                <div className="col-md-12">
                  <div className="card shadow-sm border-0 rounded-4 p-4 mb-0" style={{ background: '#f1f5f9' }}>
                    <div className="d-flex align-items-center mb-3">
                      <i className="fa fa-file-pdf-o fa-lg text-danger me-2" />
                      <h5 className="mb-0 text-danger" style={{ fontWeight: 600 }}>Required Documents</h5>
                    </div>
                    <div className="mb-3">
                      <Text className="text-muted">All documents must be in PDF format and should not exceed 10MB</Text>
                    </div>
                    <div className="table-responsive">
                      <table className="table table-hover mb-0 align-middle">
                        <thead className="bg-white">
                          <tr>
                            <th style={{ width: "40%" }}>Document</th>
                            <th style={{ width: "40%" }}>Status</th>
                            <th style={{ width: "20%" }}>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {/* National ID */}
                          <tr>
                            <td className="align-middle">
                              <div className="d-flex align-items-center">
                                <i className="fa fa-file-pdf-o text-danger me-2"></i>
                                <span>National ID <span className="text-danger">*</span></span>
                              </div>
                            </td>
                            <td className="align-middle">
                              {values.nationalId ? (
                                <span className="text-success">
                                  <i className="fa fa-check-circle me-1"></i>
                                  Uploaded
                                </span>
                              ) : (
                                <span className="text-muted">Not uploaded</span>
                              )}
                              {values.nationalIdError && (
                                <div className="text-danger small mt-1">{values.nationalIdError}</div>
                              )}
                            </td>
                            <td className="align-middle">
                              <input
                                ref={nationalIdInputRef}
                                type="file"
                                accept=".pdf"
                                style={{ display: "none" }}
                                onChange={e => {
                                  const file = e.target.files?.[0];
                                  if (file) handleFileChange("nationalId", [{ blobFile: file }]);
                                }}
                                disabled={isSubmitting}
                              />
                              <Button
                                appearance={values.nationalId ? "link" : "primary"}
                                text={values.nationalId ? "Replace" : "Upload"}
                                loading={isSubmitting}
                                testId="upload-id-button"
                                size="sm"
                                block
                                type="button"
                                onClick={() => nationalIdInputRef.current && nationalIdInputRef.current.click()}
                              />
                            </td>
                          </tr>

                          {/* Birth Certificate */}
                          <tr>
                            <td className="align-middle">
                              <div className="d-flex align-items-center">
                                <i className="fa fa-file-pdf-o text-danger me-2"></i>
                                <span>Birth Certificate <span className="text-danger">*</span></span>
                              </div>
                            </td>
                            <td className="align-middle">
                              {values.birthCertificate ? (
                                <span className="text-success">
                                  <i className="fa fa-check-circle me-1"></i>
                                  Uploaded
                                </span>
                              ) : (
                                <span className="text-muted">Not uploaded</span>
                              )}
                              {values.birthCertificateError && (
                                <div className="text-danger small mt-1">{values.birthCertificateError}</div>
                              )}
                            </td>
                            <td className="align-middle">
                              <input
                                ref={birthCertificateInputRef}
                                type="file"
                                accept=".pdf"
                                style={{ display: "none" }}
                                onChange={e => {
                                  const file = e.target.files?.[0];
                                  if (file) handleFileChange("birthCertificate", [{ blobFile: file }]);
                                }}
                                disabled={isSubmitting}
                              />
                              <Button
                                appearance={values.birthCertificate ? "link" : "primary"}
                                text={values.birthCertificate ? "Replace" : "Upload"}
                                loading={isSubmitting}
                                testId="upload-id-button"
                                size="sm"
                                block
                                type="button"
                                onClick={() => birthCertificateInputRef.current && birthCertificateInputRef.current.click()}
                              />
                            </td>
                          </tr>

                          {/* Certificate of Nationality */}
                          <tr>
                            <td className="align-middle">
                              <div className="d-flex align-items-center">
                                <i className="fa fa-file-pdf-o text-danger me-2"></i>
                                <span>Certificate of Nationality <span className="text-danger">*</span></span>
                              </div>
                            </td>
                            <td className="align-middle">
                              {values.certificateOfNationality ? (
                                <span className="text-success">
                                  <i className="fa fa-check-circle me-1"></i>
                                  Uploaded
                                </span>
                              ) : (
                                <span className="text-muted">Not uploaded</span>
                              )}
                              {values.certificateOfNationalityError && (
                                <div className="text-danger small mt-1">{values.certificateOfNationalityError}</div>
                              )}
                            </td>
                            <td className="align-middle">
                              <input
                                ref={certificateOfNationalityInputRef}
                                type="file"
                                accept=".pdf"
                                style={{ display: "none" }}
                                onChange={e => {
                                  const file = e.target.files?.[0];
                                  if (file) handleFileChange("certificateOfNationality", [{ blobFile: file }]);
                                }}
                                disabled={isSubmitting}
                              />
                              <Button
                                appearance={values.certificateOfNationality ? "link" : "primary"}
                                text={values.certificateOfNationality ? "Replace" : "Upload"}
                                loading={isSubmitting}
                                testId="upload-id-button"
                                size="sm"
                                block
                                type="button"
                                onClick={() => certificateOfNationalityInputRef.current && certificateOfNationalityInputRef.current.click()}
                              />
                            </td>
                          </tr>

                          {/* Notarized Law Degree */}
                          <tr>
                            <td className="align-middle">
                              <div className="d-flex align-items-center">
                                <i className="fa fa-file-pdf-o text-danger me-2"></i>
                                <span>Notarized Law Degree <span className="text-danger">*</span></span>
                              </div>
                            </td>
                            <td className="align-middle">
                              {values.lawDegree ? (
                                <span className="text-success">
                                  <i className="fa fa-check-circle me-1"></i>
                                  Uploaded
                                </span>
                              ) : (
                                <span className="text-muted">Not uploaded</span>
                              )}
                              {values.lawDegreeError && (
                                <div className="text-danger small mt-1">{values.lawDegreeError}</div>
                              )}
                            </td>
                            <td className="align-middle">
                              <input
                                ref={lawDegreeInputRef}
                                type="file"
                                accept=".pdf"
                                style={{ display: "none" }}
                                onChange={e => {
                                  const file = e.target.files?.[0];
                                  if (file) handleFileChange("lawDegree", [{ blobFile: file }]);
                                }}
                                disabled={isSubmitting}
                              />
                              <Button
                                appearance={values.lawDegree ? "link" : "primary"}
                                text={values.lawDegree ? "Replace" : "Upload"}
                                loading={isSubmitting}
                                testId="upload-id-button"
                                size="sm"
                                block
                                type="button"
                                onClick={() => lawDegreeInputRef.current && lawDegreeInputRef.current.click()}
                              />
                            </td>
                          </tr>

                          {/* Criminal Record Certificate */}
                          <tr>
                            <td className="align-middle">
                              <div className="d-flex align-items-center">
                                <i className="fa fa-file-pdf-o text-danger me-2"></i>
                                <span>Criminal Record Certificate <span className="text-danger">*</span></span>
                              </div>
                            </td>
                            <td className="align-middle">
                              {values.criminalRecord ? (
                                <span className="text-success">
                                  <i className="fa fa-check-circle me-1"></i>
                                  Uploaded
                                </span>
                              ) : (
                                <span className="text-muted">Not uploaded</span>
                              )}
                              {values.criminalRecordError && (
                                <div className="text-danger small mt-1">{values.criminalRecordError}</div>
                              )}
                            </td>
                            <td className="align-middle">
                              <input
                                ref={criminalRecordInputRef}
                                type="file"
                                accept=".pdf"
                                style={{ display: "none" }}
                                onChange={e => {
                                  const file = e.target.files?.[0];
                                  if (file) handleFileChange("criminalRecord", [{ blobFile: file }]);
                                }}
                                disabled={isSubmitting}
                              />
                              <Button
                                appearance={values.criminalRecord ? "link" : "primary"}
                                text={values.criminalRecord ? "Replace" : "Upload"}
                                loading={isSubmitting}
                                testId="upload-id-button"
                                size="sm"
                                block
                                type="button"
                                onClick={() => criminalRecordInputRef.current && criminalRecordInputRef.current.click()}
                              />
                            </td>
                          </tr>

                          {/* Curriculum Vitae (CV) */}
                          <tr>
                            <td className="align-middle">
                              <div className="d-flex align-items-center">
                                <i className="fa fa-file-pdf-o text-danger me-2"></i>
                                <span>Curriculum Vitae (CV) <span className="text-danger">*</span></span>
                              </div>
                            </td>
                            <td className="align-middle">
                              {values.cv ? (
                                <span className="text-success">
                                  <i className="fa fa-check-circle me-1"></i>
                                  Uploaded
                                </span>
                              ) : (
                                <span className="text-muted">Not uploaded</span>
                              )}
                              {values.cvError && (
                                <div className="text-danger small mt-1">{values.cvError}</div>
                              )}
                            </td>
                            <td className="align-middle">
                              <input
                                ref={cvInputRef}
                                type="file"
                                accept=".pdf"
                                style={{ display: "none" }}
                                onChange={e => {
                                  const file = e.target.files?.[0];
                                  if (file) handleFileChange("cv", [{ blobFile: file }]);
                                }}
                                disabled={isSubmitting}
                              />
                              <Button
                                appearance={values.cv ? "link" : "primary"}
                                text={values.cv ? "Replace" : "Upload"}
                                loading={isSubmitting}
                                testId="upload-id-button"
                                size="sm"
                                block
                                type="button"
                                onClick={() => cvInputRef.current && cvInputRef.current.click()}
                              />
                            </td>
                          </tr>

                          {/* Certificate of Good Conduct */}
                          <tr>
                            <td className="align-middle">
                              <div className="d-flex align-items-center">
                                <i className="fa fa-file-pdf-o text-danger me-2"></i>
                                <span>Certificate of Good Conduct <span className="text-danger">*</span></span>
                              </div>
                            </td>
                            <td className="align-middle">
                              {values.goodConduct ? (
                                <span className="text-success">
                                  <i className="fa fa-check-circle me-1"></i>
                                  Uploaded
                                </span>
                              ) : (
                                <span className="text-muted">Not uploaded</span>
                              )}
                              {values.goodConductError && (
                                <div className="text-danger small mt-1">{values.goodConductError}</div>
                              )}
                            </td>
                            <td className="align-middle">
                              <input
                                ref={goodConductInputRef}
                                type="file"
                                accept=".pdf"
                                style={{ display: "none" }}
                                onChange={e => {
                                  const file = e.target.files?.[0];
                                  if (file) handleFileChange("goodConduct", [{ blobFile: file }]);
                                }}
                                disabled={isSubmitting}
                              />
                              <Button
                                appearance={values.goodConduct ? "link" : "primary"}
                                text={values.goodConduct ? "Replace" : "Upload"}
                                loading={isSubmitting}
                                testId="upload-id-button"
                                size="sm"
                                block
                                type="button"
                                onClick={() => goodConductInputRef.current && goodConductInputRef.current.click()}
                              />
                            </td>
                          </tr>

                          {/* Application Letter */}
                          <tr>
                            <td className="align-middle">
                              <div className="d-flex align-items-center">
                                <i className="fa fa-file-pdf-o text-danger me-2"></i>
                                <span>Application Letter to Minister of Justice <span className="text-danger">*</span></span>
                              </div>
                            </td>
                            <td className="align-middle">
                              {values.applicationLetter ? (
                                <span className="text-success">
                                  <i className="fa fa-check-circle me-1"></i>
                                  Uploaded
                                </span>
                              ) : (
                                <span className="text-muted">Not uploaded</span>
                              )}
                              {values.applicationLetterError && (
                                <div className="text-danger small mt-1">{values.applicationLetterError}</div>
                              )}
                            </td>
                            <td className="align-middle">
                              <input
                                ref={applicationLetterInputRef}
                                type="file"
                                accept=".pdf"
                                style={{ display: "none" }}
                                onChange={e => {
                                  const file = e.target.files?.[0];
                                  if (file) handleFileChange("applicationLetter", [{ blobFile: file }]);
                                }}
                                disabled={isSubmitting}
                              />
                              <Button
                                appearance={values.applicationLetter ? "link" : "primary"}
                                text={values.applicationLetter ? "Replace" : "Upload"}
                                loading={isSubmitting}
                                testId="upload-id-button"
                                size="sm"
                                block
                                type="button"
                                onClick={() => applicationLetterInputRef.current && applicationLetterInputRef.current.click()}
                              />
                            </td>
                          </tr>

                          {/* Service Certificate of Experience */}
                          <tr>
                            <td className="align-middle">
                              <div className="d-flex align-items-center">
                                <i className="fa fa-file-pdf-o text-danger me-2"></i>
                                <span>Service Certificate of Experience <span className="text-danger">*</span></span>
                              </div>
                            </td>
                            <td className="align-middle">
                              {values.experienceCertificate ? (
                                <span className="text-success">
                                  <i className="fa fa-check-circle me-1"></i>
                                  Uploaded
                                </span>
                              ) : (
                                <span className="text-muted">Not uploaded</span>
                              )}
                              {values.experienceCertificateError && (
                                <div className="text-danger small mt-1">{values.experienceCertificateError}</div>
                              )}
                            </td>
                            <td className="align-middle">
                              <input
                                ref={experienceCertificateInputRef}
                                type="file"
                                accept=".pdf"
                                style={{ display: "none" }}
                                onChange={e => {
                                  const file = e.target.files?.[0];
                                  if (file) handleFileChange("experienceCertificate", [{ blobFile: file }]);
                                }}
                                disabled={isSubmitting}
                              />
                              <Button
                                appearance={values.experienceCertificate ? "link" : "primary"}
                                text={values.experienceCertificate ? "Replace" : "Upload"}
                                loading={isSubmitting}
                                testId="upload-id-button"
                                size="sm"
                                block
                                type="button"
                                onClick={() => experienceCertificateInputRef.current && experienceCertificateInputRef.current.click()}
                              />
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row mb-4">
                <div className="col-md-12">
                  <div className="card shadow-sm border-0 rounded-4 p-4 mb-0" style={{ background: '#fff' }}>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="declaration"
                        checked={!!values.declaration}
                        onChange={(e) => setFieldValue("declaration", e.target.checked)}
                      />
                      <label className="form-check-label ms-2" htmlFor="declaration" style={{ fontSize: 16, fontWeight: 500 }}>
                        I hereby declare that the information provided is true and correct. I understand that any falsification of information may lead to rejection of my application or revocation of my notary status.
                      </label>
                    </div>
                    {errors.declaration && <div className="text-danger fw-bold mt-2">{errors.declaration}</div>}
                  </div>
                </div>
              </div>
              <div className="text-center">
                <Button
                  text={translation.submit}
                  type="button"
                  onClick={handleSubmit}
                  loading={isSubmitting}
                  testId="submit-button"
                  block
                  disabled={!values.declaration}
                  styles={{ fontSize: 20, padding: "16px 0", borderRadius: 12, boxShadow: "0 2px 8px rgba(80,80,160,0.10)", background: '#0D47A1', color: '#fff', fontWeight: 700, letterSpacing: 1 }}
                />
              </div>
            </>
          )}
        </form>
      </div>
      <style>{`
        .formBody input,
        .formBody select,
        .formBody textarea,
        .card input,
        .card select,
        .card textarea {
          background: #fff !important;
        }
        .formBody input::placeholder,
        .formBody textarea::placeholder,
        .card input::placeholder,
        .card textarea::placeholder {
          background: #fff !important;
          color: #b0b0b0;
        }
        .formBody input::-webkit-input-placeholder,
        .formBody textarea::-webkit-input-placeholder,
        .card input::-webkit-input-placeholder,
        .card textarea::-webkit-input-placeholder {
          background: #fff !important;
          color: #b0b0b0;
        }
        .formBody select:empty,
        .card select:empty {
          background: #fff !important;
        }
        /* Remove white from SelectPicker, and set grey for disabled; white for enabled */
        .formBody .rs-picker-toggle[aria-disabled='true'],
        .card .rs-picker-toggle[aria-disabled='true'] {
          background: #f1f5f9 !important;
        }
        .formBody .rs-picker-toggle:not([aria-disabled='true']),
        .card .rs-picker-toggle:not([aria-disabled='true']) {
          background: #fff !important;
        }
      `}</style>
    </div>
  );
}