import { LanguageContext } from "@/context/LanguageContext";
import { ChangeEvent, useContext, useEffect } from "react";
import Input from "@/components/input";
import Button from "@/components/button";
import Checkbox from "@/components/checkbox";
import { Modal } from "rsuite";
import { useFetchApplicantCategories } from "@/hooks/useApplicantCategories";
import CheckboxGroup from "@/components/checkbox/group";
import RadioGroup from "@/components/radio/group";
import Radio from "@/components/radio";
import { ApplicantCategoryType } from "@/types/ApplicantCategory";

type FormTypes = {
  errors: any;
  handleSubmit: () => void;
  isSubmitting: boolean;
  values: any;
  handleChange: (e: ChangeEvent<any>) => void;
  setFieldValue: any;
  handleClose?: () => void;
};

export default function DocumentTypeForm({
  errors,
  handleSubmit,
  isSubmitting,
  values,
  handleChange,
  handleClose,
  setFieldValue,
}: FormTypes) {
  const { translation } = useContext(LanguageContext);

  const { loadingCategories, categories, fetchApplicantCategoriesData } =
    useFetchApplicantCategories();

  useEffect(() => {
    fetchApplicantCategoriesData({ offset: 0, limit: 10 });
  }, []);

  return (
    <div className="formBody">
      <Input
        name="name"
        label={translation.name}
        placeholder={translation.name_placeholder}
        required
        value={values.name}
        onChange={(value) => setFieldValue("name", value)}
        error={errors.name}
      />
      <Input
        name="maxLength"
        label={translation.max_length}
        placeholder={translation.max_length_placeholder}
        required
        value={values.maxLength}
        onChange={(value) => setFieldValue("maxLength", value)}
        error={errors.maxLength}
        type="number"
      />
      <CheckboxGroup
        name={translation.category}
        error={errors.category}
        onChange={(category) => setFieldValue("category", category)}
        value={values.category}
        loading={loadingCategories}
        testId="category"
        inline={categories.length <= 2}
      >
        {categories.map((el: ApplicantCategoryType, i) => {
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
      <Input
        name="value"
        label={translation.value}
        placeholder={translation.value_placeholder}
        value={values.value}
        onChange={(value) => setFieldValue("value", value)}
        error={errors.value}
      />
      <RadioGroup
        name={translation.status}
        error={errors.status}
        onChange={(status) => setFieldValue("status", status)}
        value={values.status}
        testId="status"
        data-testid="status"
        inline
      >
        {[
          {
            label: translation.active,
            value: "active",
          },
          {
            label: translation.inactive,
            value: "inactive",
          },
        ].map((el: any, i) => {
          return (
            <Radio name={el.label} label={el.label} value={el.value} key={i} />
          );
        })}
      </RadioGroup>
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
    </div>
  );
}
