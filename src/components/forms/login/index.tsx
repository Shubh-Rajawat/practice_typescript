import { LanguageContext } from "@/context/LanguageContext";
import { ChangeEvent, useContext, useState } from "react";
import Input from "@/components/input";
import { Link } from "react-router-dom";
import Button from "@/components/button";

type FormTypes = {
  errors: any;
  handleSubmit: () => void;
  isSubmitting: boolean;
  values: any;
  handleChange: (e: ChangeEvent<any>) => void;
  setFieldValue: any;
};

export default function LoginForm({
  errors,
  handleSubmit,
  isSubmitting,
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
      />
      <Input
        name="password"
        label={translation.password}
        placeholder={translation.password_placeholder}
        required
        value={values.password}
        onChange={(value) => setFieldValue("password", value)}
        error={errors.password}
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
              style={{ color: "#0D47A1", fontWeight:'normal' }}
            >
              {translation.forgot_password}?
            </Link>
          </>
        }
      />
      <center>
        <div style={{ marginBottom: "1.5rem" }}>
          <Button
            text={translation.login}
            onClick={handleSubmit}
            loading={isSubmitting}
            style={{ backgroundColor: "#0D47A1", color: "#fff" }}
            testId="submit-button"
            block
          />
        </div>
      </center>
    </form>
  );
}
