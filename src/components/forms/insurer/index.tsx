import { LanguageContext } from "@/context/LanguageContext";
import { ChangeEvent, useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import Button from "@/components/button";
import SelectDropdown from "@/components/select";
import Input from "@/components/input";
import { useFetchDocumentTypes } from "@/hooks/useDocumentTypes";
import { DocumentType } from "@/types/DocumentType";
import RadioGroup from "@/components/radio/group";
import { Radio } from "rsuite";
import { ApplicantCategoryType } from "@/types/ApplicantCategory";

type FormTypes = {
  errors: any;
  handleSubmit: () => void;
  isSubmitting: boolean;
  values: any;
  handleChange: (e: ChangeEvent<any>) => void;
  categories?: any[];
  loadingCategories?: boolean;
  setFieldValue: any;
};

export default function InsurerForm({
  errors,
  handleSubmit,
  isSubmitting,
  values,
  setFieldValue,
  loadingCategories,
  categories = [],
}: FormTypes) {
  const { translation } = useContext(LanguageContext);

  const { loadingDocumentTypes, documentTypes, fetchDocumentTypesData } =
    useFetchDocumentTypes("dropdown");

  useEffect(() => {
    if (!values.category || !values.category._id) return;
    fetchDocumentTypesData({
      offset: 0,
      limit: 10,
      category: values.category._id,
    });
  }, [values.category]);

  //get selected document type
  const currentDocumentType = documentTypes.find(
    (el: DocumentType) => el.value === values.type
  );

  const maxLength = currentDocumentType?.maxLength;

  return (
    <>
      <RadioGroup
        error={errors.category}
        onChange={(category) => setFieldValue("category", category)}
        value={values.category.value}
        loading={loadingCategories}
        testId="category"
        data-testid="category"
        inline
      >
        {categories.map((el: ApplicantCategoryType, i) => {
          return (
            <Radio value={el.value} key={i}>
              {el.name}
            </Radio>
          );
        })}
      </RadioGroup>
      <SelectDropdown
        options={documentTypes}
        label={translation.document_type}
        value={values.type}
        error={errors.type}
        onChange={(type) => setFieldValue("type", type)}
        name="type"
        leftIcon="demography"
        loading={loadingDocumentTypes}
        testId="type"
      />
      <Input
        name="documentIdentificationNumber"
        label={translation.document_number}
        placeholder={translation.document_number_placeholder}
        required
        value={values.documentIdentificationNumber}
        onChange={(value) =>
          setFieldValue("documentIdentificationNumber", value)
        }
        error={errors.documentIdentificationNumber}
        leftIcon="badge"
        helperText={translation.otp_identification_description}
        maxLength={maxLength}
        testId="documentIdentificationNumber"
      />
      <center>
        <div style={{ marginBottom: "3rem", marginTop: "2rem" }}>
          <Button
            text={translation.proceed}
            onClick={handleSubmit}
            loading={isSubmitting}
            disabled={
              isSubmitting
                ? true
                : values.documentIdentificationNumber === ""
                ? true
                : false
            }
            testId="submit-button"
          />
        </div>
        <Link to="/authentication/withIdentifier/adult">
          <span className="textBold textPrimary">{translation.go_back}</span>
        </Link>
      </center>
    </>
  );
}
