import { LanguageContext } from "@/context/LanguageContext";
import { useContext, useEffect } from "react";
import loginImage from "@/assets/forgot-password.png";
import { useFormik } from "formik";
import * as Yup from "yup";
import toastMessage from "@/utils/common/toastMessage";
import FormLayout from "@/layout/form/formLayout";
import { ForgotPasswordType } from "@/types/ForgotPassword";
import ForgotPasswordForm from "@/components/forms/forgotPassword";
import { sendPasswordResetLink } from "@/api/accounts";
import { useParams } from "react-router-dom";

export default function ForgotPassword() {
  const { translation } = useContext(LanguageContext);
  const { email } = useParams();

  const validationSchema = Yup.object({
    email: Yup.string()
      .email(translation.invalid_email)
      .required(translation.email_address_required)
      .typeError(translation.email_address_required),
  });

  const formik = useFormik<ForgotPasswordType>({
    initialValues: {
      email: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      handleSendOtp(values.email);
    },
    validateOnChange:true,
    validateOnBlur:true,
    validateOnMount:false
  });

  useEffect(() => {
    if (email || email !== "") {
      formik.setValues({
        email: email || "",
      });

      handleSendOtp(email);
    }
  }, [email]);

  const handleSendOtp = async (email?: string) => {
    if (!email) return;

    try {
      const data = await sendPasswordResetLink({
        email,
      });

      if (data) {
        toastMessage("success", data.message);

        return;
      }

      toastMessage("error");
    } catch (error: any) {
      toastMessage("error", error);
    }
  };

  return (
    <FormLayout
      title={translation.forgot_password + "?"}
      description={translation.forgot_password_description}
      size={4}
      image={loginImage}
      headerStyle={{ flexDirection: "column", alignItems: "flex-start" }}
    >
      <div className="formBody">
        <ForgotPasswordForm {...formik} />
      </div>
    </FormLayout>
  );
}
