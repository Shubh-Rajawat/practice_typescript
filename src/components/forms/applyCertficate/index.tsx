import { LanguageContext } from "@/context/LanguageContext";
import { ChangeEvent, useContext, useState } from "react";
import Input from "@/components/input";

type FormTypes = {
  errors: any;
  handleSubmit: () => void;
  isSubmitting: boolean;
  values: any;
  handleChange: (e: ChangeEvent<any>) => void;
  setFieldValue: any;
};

export default function ApplyCertificateSectionOneForm({
  errors,
  handleSubmit,
  values,
  setFieldValue,
}: FormTypes) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const { translation } = useContext(LanguageContext);

  const handleShowPassword = () => {
    setPasswordVisible(!passwordVisible);
  };

  return (
    <form
      onKeyDown={(e: any) => e.key === "Enter" && handleSubmit()}
      className="formBody"
    >
      <div className="row">
        <div className="col-md-6">
          <Input
            name="applicantName"
            label={translation.applicant_name}
            placeholder={translation.applicant_name_placeholder}
            required
            value={values.applicantName}
            onChange={(value) => setFieldValue("applicantName", value)}
            error={errors.applicantName}
            testId="applicantName"
          />
        </div>
        <div className="col-md-6">
          <Input
            name="nationalIdNumber"
            label={translation.national_id_number}
            placeholder={translation.national_id_number_placeholder}
            required
            value={values.nationalIdNumber}
            onChange={(value) => setFieldValue("nationalIdNumber", value)}
            error={errors.nationalIdNumber}
            testId="nationalIdNumber"
          />
        </div>
      </div>
      <div className="row">
        <div className="col-md-6">
          <Input
            name="mobileNumber"
            label={translation.mobile_number}
            placeholder={translation.mobile_number_placeholder}
            required
            value={values.mobileNumber}
            onChange={(value) => setFieldValue("mobileNumber", value)}
            error={errors.mobileNumber}
            testId="mobileNumber"
          />
        </div>
        <div className="col-md-6">
          <Input
            name="confirmMobileNumber"
            label={translation.confirm_mobile_number}
            placeholder={translation.confirm_mobile_number_placeholder}
            required
            value={values.confirmMobileNumber}
            onChange={(value) => setFieldValue("confirmMobileNumber", value)}
            error={errors.confirmMobileNumber}
            testId="confirmMobileNumber"
          />
        </div>
      </div>
      <Input
        name="emailAddress"
        label={translation.email_address}
        placeholder={translation.email_address_placeholder}
        required
        value={values.emailAddress}
        onChange={(value) => setFieldValue("emailAddress", value)}
        error={errors.emailAddress}
        testId="emailAddress"
        helperText="Please provide your valid email. This email will be used in all services related to your digital cetificate."
      />
    </form>
  );
}
