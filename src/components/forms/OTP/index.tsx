import { LanguageContext } from "@/context/LanguageContext";
import { ChangeEvent, useContext } from "react";
import Input from "@/components/input";
import { Text } from "rsuite";
import Button from "@/components/button";

type FormTypes = {
  errors: any;
  handleSubmit: () => void;
  isSubmitting: boolean;
  values: any;
  handleChange: (e: ChangeEvent<any>) => void;
  setFieldValue: any;
};

export default function OTPForm({
  errors,
  handleSubmit,
  isSubmitting,
  values,
  setFieldValue,
}: FormTypes) {
  const { translation } = useContext(LanguageContext);
  return (
    <>
      <Input
        name="code"
        label={translation.otp}
        placeholder={translation.enter_otp_code}
        required
        value={values.code}
        onChange={(value) => setFieldValue("code", value)}
        error={errors.code}
        leftIcon="key"
        type="number"
        maxLength={6}
        rightContent={
          <div onClick={() => console.log("resend")}>
            <Text style={{ color: "#0D47A1" }}>{translation.resend}</Text>
          </div>
        }
        helperText={
          !values.code || values.code === ""
            ? translation.otp_code_description
            : ""
        }
      />
      <center>
        <div style={{ marginBottom: "1.5rem" }}>
          <Button
            text={translation.verify_otp}
            onClick={handleSubmit}
            style={{ backgroundColor: "#0D47A1", color: "#fff" }}
            loading={isSubmitting}
            disabled={isSubmitting || values.code === ""}
            block
          />
        </div>
      </center>
    </>
  );
}
