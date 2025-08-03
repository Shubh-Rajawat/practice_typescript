import { LanguageContext } from "@/context/LanguageContext";
import { useContext } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import toastMessage from "@/utils/common/toastMessage";
import FormLayout from "@/layout/form/formLayout";
import { ResetPasswordType } from "@/types/ResetPassword";
import ResetPasswordForm from "@/components/forms/resetPassword";
import { passwordReset } from "@/api/accounts";
import { useNavigate, useParams } from "react-router-dom";

export default function ResetPassword() {
  const { translation } = useContext(LanguageContext);
  const { token } = useParams();
  const navigate = useNavigate();
  const validationSchema = Yup.object({
    password: Yup.string()
      .min(8, translation.password_length)
      .required(translation.password_required)
      .typeError(translation.password_required),
    newPassword: Yup.string()
      .min(8, translation.password_length)
      .oneOf([Yup.ref("password"), ""], translation.password_must_match)
      .required(translation.password_required)
      .typeError(translation.password_required),
  });

  const formik = useFormik<ResetPasswordType>({
    initialValues: {
      password: "",
      newPassword: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        if (!token)
          return toastMessage("error", "Missing required field: TOKEN");
        const data = await passwordReset({
          newPassword: values.newPassword,
          token,
        });

        if (data) {
          toastMessage("success", data.message);

          navigate(`/authentication/login`);

          return;
        }

        toastMessage("error");
      } catch (error: any) {
        toastMessage("error", error);
      }
    },
  });
  return (
    <FormLayout
      title={translation.reset_password}
      size={4}
      headerStyle={{ flexDirection: "column", alignItems: "flex-start" }}
    >
      <div className="formBody">
        <ResetPasswordForm {...formik} />
      </div>
    </FormLayout>
  );
}
