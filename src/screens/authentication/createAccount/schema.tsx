import * as Yup from "yup";

export const validationSchema = (translation:any)=>{
    return Yup.object({
        firstName: Yup.string()
          .required(translation.first_name_required)
          .typeError(translation.first_name_required),
        lastName: Yup.string()
          .required(translation.last_name_required)
          .typeError(translation.last_name_required),
        dateOfBirth: Yup.date()
          .required(translation.date_of_birth_required)
          .typeError(translation.date_of_birth_required),
        nationalIdNumber: Yup.string()
          .length(16, translation.m16)
          .required(translation.national_id_number_required)
          .typeError(translation.national_id_number_required),
        phoneNumber: Yup.string()
          .required(translation.phone_number_required)
          .typeError(translation.phone_number_required),
        email: Yup.string()
          .email(translation.invalid_email)
          .required(translation.email_address_required)
          .typeError(translation.email_address_required),
        // province: Yup.string().required("Province is required"),
        // district: Yup.string().required("District is required"),
        // sector: Yup.string().required("Sector is required"),
        // cell: Yup.string().required("Cell is required"),
        // village: Yup.string().required("Village is required"),
        // officeProvince: Yup.string().required("Office province is required"),
        // officeDistrict: Yup.string().required("Office district is required"),
        // officeSector: Yup.string().required("Office sector is required"),
        // officeCell: Yup.string().required("Office cell is required"),
        // // officeVillage: Yup.string().required("Office village is required"),
        // cv: Yup.mixed().required("CV is required"),
        // nationalId: Yup.mixed().required("National ID is required"),
        // criminalRecord: Yup.mixed().required("Criminal record is required"),
        // birthCertificate: Yup.mixed().required("Birth certificate is required"),
        // applicationLetter: Yup.mixed().required("Application letter is required"),
        // lawDegree: Yup.mixed().required("Law degree is required"),
        // experienceCertificate: Yup.mixed().required("Experience certificate is required"),
        // goodConduct: Yup.mixed().required("Good conduct certificate is required"),
        // certificateOfNationality: Yup.mixed().required("Certificate of nationality is required"),
        // declaration: Yup.boolean().oneOf([true], "You must accept the declaration"),
      });
}

 export const initialValues = {
    nationalIdNumber: "",
    phoneNumber: "",
    email: "",
    resProvince: "",
    resDistrict: "",
    resSector: "",
    resCell: "",
    resVillage: "",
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
}