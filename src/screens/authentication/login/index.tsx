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
import { useNavigate } from 'react-router-dom';
import { adminLoginApi } from '@/api/login';

// const users = [
//    {
//     token: "TEST",
//     firstName: "NSS",
//     lastName: "Admin",
//     email: "nssminijust@minijust.gov.rw",
//     password: "password1",
//     institution: "minijust",
//     type: "superAdmin",
//   },
//   {
//     token: "TEST",
//     firstName: "Info",
//     lastName: "Admin",
//     email: "info@huzalabs.com",
//     password: "password1",
//     type: "superAdmin",
//   },
//   {
//     token: "TEST",
//     firstName: "Notary",
//     lastName: "Admin",
//     email: "enotaryadmin@minijust.gov.rw",
//     password: "password1",
//     type: "notaryAdmin",
//   },
//   {
//     token: "TEST",
//     firstName: "Level",
//     lastName: "2",
//     email: "level2@minijust.gov.rw",
//     password: "password1",
//     type: "minijustLevel2",
//   },
//   {
//     token: "TEST",
//     firstName: "Level",
//     lastName: "3",
//     email: "level3@minijust.gov.rw",
//     password: "password1",
//     type: "minijustLevel3",
//   },
//   {
//     token: "TEST",
//     firstName: "Level",
//     lastName: "4",
//     email: "level4@minijust.gov.rw",
//     password: "password1",
//     type: "minijustLevel4",
//   },
//   {
//     token: "TEST",
//     firstName: "Stamp",
//     lastName: "Admin",
//     email: "estampadmin@minijust.gov.rw",
//     password: "password1",
//     type: "eStampAdmin",
//   },
//   {
//     token: "TEST",
//     firstName: "District",
//     lastName: "Notary",
//     email: "districtnotary@district.gov.rw",
//     password: "password1",
//     type: "districtNotary",
//     district: "Gasabo",
//   },
//   {
//     token: "TEST",
//     firstName: "Private",
//     lastName: "Notary",
//     email: "privatenotary@gmail.com",
//     password: "password1",
//     type: "privateNotary",
//   },
//   {
//     token: "TEST",
//     firstName: "Temp Private",
//     lastName: "Notary",
//     email: "tempprivatenotary@gmail.com",
//     password: "password1",
//     type: "tempPrivateNotary",
//   },
//   {
//     token: "TEST",
//     firstName: "Ambassador",
//     lastName: "Test",
//     email: "ambassador@embassy.gov.rw",
//     password: "password1",
//     type: "ambassador",
//     country: "United States of America"
//   },
//   {
//     token: "TEST",
//     firstName: "MINAFFET",
//     lastName: "Focal Person",
//     email: "focalperson@minaffet.gov.rw",
//     password: "password1",
//     type: "focalPerson",
//     institution: "MINAFFET",
//   },
//   {
//     token: "TEST",
//     firstName: "MINALOC",
//     lastName: "Focal Person",
//     email: "focalperson@minaloc.gov.rw",
//     password: "password1",
//     type: "focalPerson",
//     institution: "MINALOC",
//   },
//   {
//     token: "TEST",
//     firstName: "MINALOC",
//     lastName: "Secretary",
//     email: "secretary@minaloc.gov.rw",
//     password: "password1",
//     type: "institutionEmployee",
//     institution: "MINALOC",
//   },
// ];

export default function Login() {
  const { translation } = useContext(LanguageContext);
  const navigate = useNavigate();

  useEffect(() => {
    const handleUserInfo = async () => {
      const user = await getStorage();

      if (user?.accessToken && !isTokenExpired(user.accessToken)) {
        navigate('/dashboard/admin');
      }
    };

    handleUserInfo();
  }, []);

  const validationSchema = Yup.object({
    email: Yup.string()
      .email(translation.invalid_email)
      .required(translation.email_address_required)
      .typeError(translation.email_address_required),
    password: Yup.string()
      .required(translation.password_required)
      .typeError(translation.password_required),
  });

  const formik = useFormik<LoginType>({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        // let userInfo;
        // for (const el of users) {
        //   if (el.email === values.email && el.password === values.password) {
        //     userInfo = {
        //       ...el,
        //     };
        //   }
        // }
        const userInfo = await adminLoginApi({
          email: values.email,
          password: values.password,
        });

        console.log('******** login response', userInfo);

        if (!userInfo) return toastMessage('error', translation.login_failed);

        await setStorage(userInfo);

        window.location.href = `/authentication/otp/${values.email}/${userInfo.pendingLoginId}`;
      } catch (error) {
        toastMessage('error', translation.login_failed);
      }
    },
  });
  return (
    <>
      <FormLayout
        title={translation.login}
        description={translation.enter_credentials_to_continue}
        size={4}
        headerStyle={{ flexDirection: 'column', alignItems: 'flex-start' }}
      >
        <div className="formBody" data-testid="login-form">
          <LoginForm {...formik} />
        </div>
      </FormLayout>
    </>
  );
}
