import { LanguageContext } from "@/context/LanguageContext";
import { useContext } from "react";
import Button from "@/components/button";
import { Modal } from "rsuite";
import Input from "@/components/input";
import { useFormik } from "formik";
import * as Yup from "yup";
import api from "@/api";
import toastMessage from "@/utils/common/toastMessage";

type FormTypes = {
  filters: any;
  url: string;
  method?: string;
};

export default function ExportForm({
  filters = {},
  url,
  method = "GET",
}: FormTypes) {
  const { translation } = useContext(LanguageContext);

  const validationSchema = Yup.object({
    fileName: Yup.string()
      .required(translation.file_name_required)
      .typeError(translation.file_name_required),
    page: Yup.string()
      .required(translation.page_required)
      .typeError(translation.page_required),
    limit: Yup.string()
      .required(translation.limit_required)
      .typeError(translation.limit_required),
  });

  const formik = useFormik<{
    fileName: string;
    page: number;
    limit: number;
  }>({
    initialValues: {
      fileName: "Untitled",
      page: 0,
      limit: 10,
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        const options = {
          method,
          url,
          ...filters,
        };

        const { data } = await api(options);
      } catch (error: any) {
        toastMessage("error", error);
      }
    },
  });

  return (
    <div className="formBody">
      <Input
        name="fileName"
        label={translation.fileName}
        placeholder={translation.page_placeholder}
        value={formik.values.page + ""}
        onChange={(e) => formik.setFieldValue("fileName", e)}
        error={formik.errors.fileName}
      />

      <Input
        name="page"
        label={translation.page}
        placeholder={translation.page_placeholder}
        value={formik.values.page + ""}
        onChange={(e) => formik.setFieldValue("page", e)}
        error={formik.errors.page}
      />

      <Input
        name="limit"
        label={translation.limit}
        placeholder={translation.limit_placeholder}
        value={formik.values.limit + ""}
        onChange={(e) => formik.setFieldValue("limit", e)}
        error={formik.errors.limit}
      />

      <Modal.Footer>
        <Button
          text={translation.submit}
          onClick={formik.handleSubmit}
          loading={formik.isSubmitting}
        />
      </Modal.Footer>
    </div>
  );
}
