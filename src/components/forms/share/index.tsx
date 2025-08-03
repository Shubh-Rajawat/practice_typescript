import { LanguageContext } from "@/context/LanguageContext";
import { ChangeEvent, useContext } from "react";
import Input from "@/components/input";
import Button from "@/components/button";
import { Modal } from "rsuite";

import { useFormik } from "formik";
import * as Yup from "yup";
import toastMessage from "@/utils/common/toastMessage";

export default function ShareForm({
  handleClose,
}: {
  handleClose: () => void;
}) {
  const { translation } = useContext(LanguageContext);

  const validationSchema = Yup.object({
    email: Yup.string()
      .email(translation.invalid_email)
      .required(translation.email_address_required)
      .typeError(translation.email_address_required),
  });

  const formik = useFormik<{ email: string }>({
    initialValues: {
      email: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        toastMessage("error", "Document shared success");
        handleClose();
      } catch (error) {
        toastMessage("error", error);
      }
    },
  });

  return (
    <>
      <div className="card-body">
        <div className="row">
          <div className="col-md-12">
            <Input
              name="email"
              label={translation.email_address}
              placeholder={translation.email_address_placeholder}
              required
              value={formik.values.email}
              onChange={(value) => formik.setFieldValue("email", value)}
              error={formik.errors.email}
              leftIcon="email"
            />
          </div>
        </div>
      </div>

      <Modal.Footer>
        <Button
          text={translation.cancel}
          onClick={() => (handleClose ? handleClose() : null)}
          appearance="default"
        />
        <Button
          text={translation.submit}
          onClick={formik.handleSubmit}
          loading={formik.isSubmitting}
        />
      </Modal.Footer>
    </>
  );
}
