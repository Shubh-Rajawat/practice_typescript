import { LanguageContext } from "@/context/LanguageContext";
import { useContext } from "react";
import Input from "@/components/input";
import Button from "@/components/button";
import { useFormik } from "formik";
import * as Yup from "yup";
import toastMessage from "@/utils/common/toastMessage";
import { useNavigate } from "react-router-dom";
import Options from "../Options";
import { SendOTPType } from "@/types/OTP";
import { sendOTP } from "@/api/otp";
import { setStorage } from "@/utils/storage";

type EmailType = {
  emailAddress: string;
};

export default function Email({
  verificationOptions,
}: {
  verificationOptions: any;
}) {
  const { translation } = useContext(LanguageContext);
  const navigate = useNavigate();

  let validationSchema = Yup.object({
    emailAddress: Yup.string()
      .required(translation.email_required)
      .typeError(translation.email_required),
  });

  const formik = useFormik<EmailType>({
    initialValues: {
      emailAddress: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        // let body: SendOTPType = {
        //   type: "email",
        //   emailAddress: values.emailAddress,
        // };

        // await sendOTP(body);

        // console.log("email verification successful");

        // await setStorage(values.emailAddress, "emailAddress");
        // await setStorage("email", "verificationType");
        // navigate("/authentication/otp/email-verification");
        toastMessage("info", "This service is not available at the moment");
      } catch (error: any) {
        toastMessage("error", error);
      }
    },
  });

  return (
    <>
      <Input
        name="emailAddress"
        label={translation.email_address}
        placeholder={translation.email_address_placeholder}
        required
        value={formik.values.emailAddress}
        onChange={(value) => formik.setFieldValue("emailAddress", value)}
        error={formik.errors.emailAddress}
        leftIcon="email"
      />
      <center>
        <div style={{ marginBottom: "1.5rem" }}>
          <Button
            text={translation.submit}
            onClick={formik.handleSubmit}
            loading={formik.isSubmitting}
            disabled={
              formik.isSubmitting
                ? true
                : formik.values.emailAddress === ""
                ? true
                : false
            }
          />
        </div>
        <Options list={verificationOptions} />
      </center>
    </>
  );
}
