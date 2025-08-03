import { LanguageContext } from "@/context/LanguageContext";
import { ChangeEvent, useContext } from "react";
import Input from "@/components/input";
import { Link, useNavigate } from "react-router-dom";
import Button from "@/components/button";
import { goBack } from "@/utils/common/goBack";

type FormTypes = {
  errors: any;
  handleSubmit: () => void;
  isSubmitting: boolean;
  values: any;
  handleChange: (e: ChangeEvent<any>) => void;
  setFieldValue: any;
  touched: any;
};

export default function ForgotPasswordForm({
  errors,
  handleSubmit,
  isSubmitting,
  values,
  setFieldValue,
  touched
}: FormTypes) {
  const { translation } = useContext(LanguageContext);
  const navigate = useNavigate();

  return (
    <div className="formBody">
      <Input
        name="email"
        label={translation.email_address}
        placeholder={translation.email_address_placeholder}
        required
        value={values.email}
        onChange={(value) => setFieldValue("email", value)}
        error={touched.email && errors.email}
        leftIcon="email"
        testId="email"
      />
      <center>
        <div style={{ marginBottom: "1.5rem" }}>
          <Button
            text={translation.submit}
            onClick={handleSubmit}
            loading={isSubmitting}
            testId="submit-button"
            block
          />
        </div>
        <Link onClick={() => goBack(navigate)} to="#" data-testid="back-button">
          <span className="textBold textPrimary">{translation.go_back}</span>
        </Link>
      </center>
    </div>
  );
}
