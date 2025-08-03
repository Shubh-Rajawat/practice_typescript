import { LanguageContext } from "@/context/LanguageContext";
import { ChangeEvent, useContext, useEffect, useState } from "react";
import Input from "@/components/input";
import SelectDropdown from "@/components/select";
import Button from "@/components/button";
import timeRanges from "@/utils/common/timeRanges";
import { Modal } from "rsuite";
import { useFetchCenters } from "@/hooks/useCenters";

type FormTypes = {
  errors: any;
  handleSubmit: () => void;
  isSubmitting: boolean;
  values: any;
  handleChange: (e: ChangeEvent<any>) => void;
  setFieldValue: any;
  handleClose?: () => void;
};

export default function TimeSlotForm({
  errors,
  handleSubmit,
  isSubmitting,
  values,
  handleClose,
  setFieldValue,
}: FormTypes) {
  const { translation } = useContext(LanguageContext);
  const { loadingCenters, centers, fetchCentersData } =
    useFetchCenters("dropdown");

  useEffect(() => {
    fetchCentersData({
      offset: 0,
      limit: 50,
    });
  }, []);

  return (
    <div className="formBody">
      <SelectDropdown
        options={centers}
        name="center"
        label={translation.center}
        placeholder={translation.select}
        required
        value={values.center}
        error={errors.center}
        loading={loadingCenters}
        onChange={(e) => setFieldValue("center", e)}
      />

      <Input
        name="time"
        label={translation.time}
        placeholder={translation.select}
        required
        value={values.time}
        onChange={(value) => setFieldValue("time", value)}
        error={errors.time}
        type="time"
        step="1"
      />

      <Input
        name="name"
        label={translation.name}
        placeholder={translation.name_placeholder}
        required
        value={values.name}
        onChange={(value) => setFieldValue("name", value)}
        error={errors.name}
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
        />
      </Modal.Footer>
    </div>
  );
}
