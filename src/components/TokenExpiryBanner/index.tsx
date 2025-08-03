import React, { useContext, useEffect, useState } from "react";
import { isTokenExpired } from "@/utils/common/isTokenExpired";
import { getStorage, setStorage } from "@/utils/storage";
import Button from "../button";
import { LanguageContext } from "@/context/LanguageContext";
import Modal from "../Modal";
import * as Yup from "yup";
import { Avatar, Heading, Text } from "rsuite";
import { UserType } from "@/types/User";
import Input from "../input";
import { useFormik } from "formik";
import { adminLoginApi } from "@/api/login";
import toastMessage from "@/utils/common/toastMessage";
import { Link, useNavigate } from "react-router-dom";

const TokenExpiryBanner: React.FC = () => {
  const { translation } = useContext(LanguageContext);
  const [isExpired, setIsExpired] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [userInfo, setUserInfo] = useState<UserType>({});
  const [open, setOpen] = useState(true);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchToken = async () => {
      const user = await getStorage();
      setToken(user?.accessToken || null);
      setUserInfo(user);
    };

    fetchToken();
  }, []);

  useEffect(() => {
    if (token) {
      setIsExpired(isTokenExpired(token));
    }
  }, [token]);

  const handleShowPassword = () => {
    setPasswordVisible(!passwordVisible);
  };

  const validationSchema = Yup.object({
    password: Yup.string()
      .required(translation.password_required)
      .typeError(translation.password_required),
  });

  const formik = useFormik<{ password: string }>({
    initialValues: {
      password: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      if (!token) return navigate("/authentication/login");

      const emailAddress = userInfo?.email;

      if (!emailAddress || emailAddress == "")
        return navigate("/authentication/login");

      const data = await adminLoginApi({
        email: emailAddress,
        password: values.password,
      });

      if (data.shouldResetPassword && data.passwordResetLink) {
        return (window.location.href = data.passwordResetLink);
      }

      if (data.accessToken) {
        const userInfo = {
          ...data,
          userName: data.username,
        };
        await setStorage(userInfo);

        document.location.reload();

        return;
      }

      if (data.message) {
        return toastMessage("error", data.message);
      }

      toastMessage("error", translation.login_failed);
    },
  });

  if (!token) return null;
  if (!isExpired) return null;

  if (navigator.onLine) return null;

  return (
    <>
      <Modal
        show={open}
        size="xs"
        handleClose={() => {
          setOpen(false);
        }}
        backdrop="static"
        role="alertdialog"
      >
        <center>
          <Avatar
            circle
            src={userInfo?.photo}
            size="lg"
            style={{ marginBottom: "1rem" }}
          >
            <Text>
              {userInfo?.firstName?.charAt(0)}
              {userInfo?.lastName?.charAt(0)}
            </Text>
          </Avatar>
          <Heading>{translation.retry_login}</Heading>
          <Text muted>{translation.retry_login_description}</Text>
        </center>
        <div style={{ height: "1rem" }}></div>
        <Input
          name="password"
          label={translation.password}
          placeholder={translation.password_placeholder}
          required
          value={formik.values.password}
          onChange={(value) => formik.setFieldValue("password", value)}
          error={formik.errors.password}
          type={passwordVisible ? "text" : "password"}
          leftIcon="lock"
          rightIcon={passwordVisible ? "visibility" : "visibility_off"}
          handleShowPassword={handleShowPassword}
          testId="password"
          labelRightContent={
            <>
              <Link
                to="/authentication/forgotPassword"
                data-testid="forgot-password-link"
              >
                {translation.forgot_password}?
              </Link>
            </>
          }
        />
        <Button
          block
          text={translation.login}
          onClick={formik.handleSubmit}
          size="lg"
          loading={formik.isSubmitting}
        />
      </Modal>
    </>
  );
};

export default TokenExpiryBanner;
