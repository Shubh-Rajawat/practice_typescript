import { LanguageContext } from "@/context/LanguageContext";
import { ChangeEvent, useContext } from "react";
import Input from "@/components/input";
import Button from "@/components/button";
import { Modal } from "rsuite";

type FormTypes = {
  errors: any;
  handleSubmit: () => void;
  isSubmitting: boolean;
  values: any;
  handleChange: (e: ChangeEvent<any>) => void;
  setFieldValue: any;
  handleClose?: () => void;
};

export default function EmailTemplateForm({
  errors,
  handleSubmit,
  isSubmitting,
  values,
  handleChange,
  handleClose,
  setFieldValue,
}: FormTypes) {
  const { translation } = useContext(LanguageContext);

  return (
    <div className="formBody">
      <Input
        name="flowId"
        label={translation.flow_id}
        placeholder={translation.flow_id_placeholder}
        required
        value={values.flowId}
        onChange={(value) => setFieldValue("flowId", value)}
        error={errors.flowId}
      />
      <Input
        name="emailSub"
        label={translation.subject}
        placeholder={translation.subject_placeholder}
        required
        value={values.emailSub}
        onChange={(value) => setFieldValue("emailSub", value)}
        error={errors.emailSub}
      />
      <Input
        name="emailText"
        label={translation.message}
        placeholder={translation.message_placeholder}
        required
        value={values.emailText}
        onChange={(value) => setFieldValue("emailText", value)}
        error={errors.emailText}
        isMulti
        testId="emailText"
      />

      <Input
        name="effectiveDate"
        label={translation.effective_date}
        required
        value={values.effectiveDate}
        onChange={(value) => setFieldValue("effectiveDate", value)}
        error={errors.effectiveDate}
        type="date"
      />
      <Modal.Footer>
        <Button
          text={translation.cancel}
          onClick={() => (handleClose ? handleClose() : null)}
          appearance="default"
        />
        <Button
          text={translation.submit}
          onClick={handleSubmit}
          loading={isSubmitting}
          testId="submit-button"
        />
      </Modal.Footer>
    </div>
  );
}
