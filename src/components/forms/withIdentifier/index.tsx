import { LanguageContext } from "@/context/LanguageContext";
import { ChangeEvent, useContext, useEffect } from "react";
import Button from "@/components/button";
import SelectDropdown from "@/components/select";
import Input from "@/components/input";
import { useFetchDocumentTypes } from "@/hooks/useDocumentTypes";
import { useFetchApplicantCategories } from "@/hooks/useApplicantCategories";
import { DocumentType } from "@/types/DocumentType";
import { ItemDataType } from "rsuite/esm/MultiCascadeTree";
import RadioGroup from "@/components/radio/group";
import { Radio } from "rsuite";
import { ApplicantCategoryType } from "@/types/ApplicantCategory";
import { setStorage } from "@/utils/storage";

type FormTypes = {
  errors: any;
  handleSubmit: () => void;
  isSubmitting: boolean;
  values: any;
  handleChange: (e: ChangeEvent<any>) => void;
  setFieldValue: any;
  onSelect?: (value: string, item: ItemDataType) => void;
};

export default function WithIdentifierForm({
  errors,
  handleSubmit,
  isSubmitting,
  values,
  setFieldValue,
  onSelect,
}: FormTypes) {
  const { translation } = useContext(LanguageContext);

  const { loadingCategories, categories, fetchApplicantCategoriesData } =
    useFetchApplicantCategories("dropdown");

  const { loadingDocumentTypes, documentTypes, fetchDocumentTypesData } =
    useFetchDocumentTypes("dropdown");

  useEffect(() => {
    fetchApplicantCategoriesData({ offset: 0, limit: 10 });
  }, []);

  useEffect(() => {
    if (!values.category || Object.keys(values.category || {}).length === 0)
      return;
    fetchDocumentTypesData({
      offset: 0,
      limit: 10,
      category: values.category._id,
    });
  }, [values.category.value]);

  //get selected document type
  const currentDocumentType = documentTypes.find(
    (el: DocumentType) => el.value === values.type
  );

  const maxLength = currentDocumentType?.maxLength;

  return (
    <form
      onKeyDown={(e: any) => e.key === "Enter" && handleSubmit()}
      className="formBody"
    >
      <RadioGroup
        name={translation.how_old_are_you}
        error={errors.category}
        onChange={(category) => {
          const selectedCategory = categories.find(
            (el: any) => el.value === category
          );
          setFieldValue("category", selectedCategory);
        }}
        value={values.category.value}
        loading={loadingCategories}
        testId="category"
        data-testid="category"
        valueType="object"
        inline={categories.length <= 2}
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
        onSelect={async (e, item) => {
          await setStorage(
            {
              ...item,
              value: item.type || item.value,
            },
            "documentTypeInfo"
          );
        }}
        onSearch={(search: string) => {
          fetchDocumentTypesData({
            offset: 0,
            limit: 10,
            category: values.category.value,
            search: search !== "" ? search : undefined,
          });
        }}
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
        // helperText={
        //   values.documentIdentificationNumber !== "" &&
        //   translation.otp_identification_description
        // }
        maxLength={maxLength}
        testId="documentIdentificationNumber"
      />
      <center>
        <div style={{ marginBottom: "1.5rem", marginTop: "2rem" }}>
          <Button
            text={translation.get_started}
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
        {/* <Link to="/">
          <span className="textBold textPrimary">{translation.go_back}</span>
        </Link> */}
      </center>
    </form>
  );
}
