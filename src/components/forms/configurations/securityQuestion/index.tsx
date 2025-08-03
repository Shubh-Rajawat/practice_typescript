import { LanguageContext } from "@/context/LanguageContext";
import { ChangeEvent, useContext } from "react";
import Input from "@/components/input";
import Button from "@/components/button";
import { Modal } from "rsuite";
import { DocumentType } from "@/types/DocumentType";
import CheckboxGroup from "@/components/checkbox/group";
import Checkbox from "@/components/checkbox";

type FormTypes = {
  errors: any;
  handleSubmit: () => void;
  isSubmitting: boolean;
  values: any;
  handleChange: (e: ChangeEvent<any>) => void;
  setFieldValue: any;
  handleClose?: () => void;

  documentTypes: DocumentType[];
  loadingDocumentTypes: boolean;
};

export default function SecurityQuestionForm({
  errors,
  handleSubmit,
  isSubmitting,
  values,
  handleClose,
  documentTypes,
  loadingDocumentTypes,
  setFieldValue,
}: FormTypes) {
  const { translation } = useContext(LanguageContext);
  console.log(values.documentType);

  return (
    <>
      <div className="row">
        <div className="col-md-12">
          <Input
            name="name"
            label={translation.question}
            required
            value={values.name}
            onChange={(value) => setFieldValue("name", value)}
            error={errors.name}
          />
        </div>
        <div className="col-md-12">
          <Input
            name="value"
            label={translation.value}
            required
            value={values.value}
            onChange={(value) => setFieldValue("value", value)}
            error={errors.value}
          />
        </div>
        <div className="col-md-12">
          <Input
            name="answerType"
            label={translation.answer_type}
            required
            value={values.answerType}
            onChange={(value) => setFieldValue("answerType", value)}
            error={errors.answerType}
          />
        </div>
        {/* <div className="col-md-12">
          <SelectDropdown
            options={documentTypes}
            name="documentType"
            label={translation.document_type}
            required
            value={values.documentType}
            onChange={handleChange}
            error={errors.documentType}
            onSearch={(search: string) => fetchDocumentTypes(search)}
          />
        </div> */}
        <CheckboxGroup
          name={translation.document_type}
          error={errors.documentType}
          onChange={(documentType) =>
            setFieldValue("documentType", documentType)
          }
          value={values.documentType}
          loading={loadingDocumentTypes}
          testId="documentType"
        >
          {documentTypes.map((el: DocumentType, i) => {
            return (
              <Checkbox
                key={i}
                name={el.name}
                label={el.name}
                value={el._id || ""}
              />
            );
          })}
        </CheckboxGroup>
      </div>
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
        />
      </Modal.Footer>
    </>
  );
}
