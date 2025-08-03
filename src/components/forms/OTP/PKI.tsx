import { LanguageContext } from "@/context/LanguageContext";
import { useContext } from "react";
import Input from "@/components/input";
import Button from "@/components/button";
import { useFormik } from "formik";
import * as Yup from "yup";
import toastMessage from "@/utils/common/toastMessage";
import Options from "./Options";
import { useNavigate } from "react-router-dom";
import { getStorage } from "@/utils/storage";

type PKIType = {
  pkiNumber: string;
};

export default function PKI({
  verificationOptions,
}: {
  verificationOptions: any;
}) {
  const { translation } = useContext(LanguageContext);
  const navigate = useNavigate();

  let validationSchema = Yup.object({
    pkiNumber: Yup.string().required(translation.otp_code_required),
  });

  const formik = useFormik<PKIType>({
    initialValues: {
      pkiNumber: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const { preEnrollmentTempId } = await getStorage(
          "applicantInformation"
        );

        toastMessage("info", "This service is not available at the moment");
      } catch (error: any) {
        toastMessage("error", error);
      }
    },
  });

  return (
    <>
      <Input
        name="pkiNumber"
        label={translation.pki_number}
        placeholder={translation.pki_placeholder}
        required
        value={formik.values.pkiNumber}
        onChange={(e) => formik.setFieldValue("pkiNumber", e)}
        error={formik.errors.pkiNumber}
        leftIcon="key"
        rightContent={
          <div>
            <span className="textPrimary textBold">{translation.resend}</span>
          </div>
        }
      />
      <center>
        <div style={{ marginBottom: "3rem", marginTop: "2rem" }}>
          <Button
            text={translation.verify_otp}
            onClick={formik.handleSubmit}
            loading={formik.isSubmitting}
            disabled={
              formik.isSubmitting
                ? true
                : formik.values.pkiNumber === ""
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
