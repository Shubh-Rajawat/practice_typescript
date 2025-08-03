import { LanguageContext } from '@/context/LanguageContext';
import { useContext, useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { LoginType } from '@/types/LoginType';
import FormLayout from '@/layout/form/formLayout';
import LoginForm from '@/components/forms/login';
import toastMessage from '@/utils/common/toastMessage';
import { getStorage, setStorage } from '@/utils/storage';
import Footer from '@/components/footer';
import { isTokenExpired } from '@/utils/common/isTokenExpired';
import { useNavigate, useParams } from 'react-router-dom';
import { OTPType } from '@/types/OTP';
import OTPForm from '@/components/forms/OTP';
import { c } from 'vite/dist/node/types.d-aGj9QkWt';
import { userLoginVerifyCodeApi } from '@/api/login';

export default function OTP() {
  const { translation } = useContext(LanguageContext);
  const navigate = useNavigate();
  const { email, pendingLoginId } = useParams();

  const validationSchema = Yup.object({
    code: Yup.string()
      .length(6, translation.m6)
      .required(translation.code_required)
      .typeError(translation.code_required),
  });

  const formik = useFormik<OTPType>({
    initialValues: {
      code: '',
      pendingLoginId: pendingLoginId ?? '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        // await setStorage({

        // });
        const userInfo = await userLoginVerifyCodeApi({
          otp: values.code,
          pendingLoginId: values.pendingLoginId,
        });

        if (!userInfo) return toastMessage('error', translation.login_failed);

        await setStorage(userInfo);
        navigate('/dashboard/home');

        //navigate("/dashboard/home");
      } catch (error) {
        toastMessage('error', translation.otp_code_failed);
      }
    },
  });
  return (
    <>
      <FormLayout
        title={translation.check_your_email}
        description={translation.check_your_email_description + ' ' + email}
        size={4}
        headerStyle={{ flexDirection: 'column', alignItems: 'flex-start' }}
      >
        <div className="formBody formPadding" data-testid="login-form">
          <OTPForm {...formik} />
        </div>
      </FormLayout>
      <Footer />
    </>
  );
}
