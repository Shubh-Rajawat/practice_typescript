import { LanguageContext } from "@/context/LanguageContext";
import { ChangeEvent, useContext, useEffect, useState } from "react";
import SelectDropdown from "@/components/select";
import Button from "@/components/button";
import { listProvinces } from "@/utils/rwanda";
import formatSelectData from "@/utils/common/formatSelectData";
import { Districts } from "rwanda";
import { Modal } from "rsuite";
import RadioGroup from "@/components/radio/group";
import Radio from "@/components/radio";
import { useFetchProvinces } from "@/hooks/geography/useProvince";
import {
  useFetchDistricts,
  useFetchDistrictsByProvince,
} from "@/hooks/geography/useDistrict";
import Input from "@/components/input";

type FormTypes = {
  errors: any;
  handleSubmit: () => void;
  isSubmitting: boolean;
  values: any;
  handleChange: (e: ChangeEvent<any>) => void;
  setFieldValue: any;
  handleClose?: () => void;
};

export default function DistrictForm({
  errors,
  handleSubmit,
  isSubmitting,
  values,
  handleClose,
  setFieldValue,
  handleChange,
}: FormTypes) {
  const { translation } = useContext(LanguageContext);
  const { provinces, loadingProvinces, fetchProvincesData } =
    useFetchProvinces("dropdown");

  useEffect(() => {
    fetchProvinces();
  }, []);

  const fetchProvinces = (search?: string) => {
    fetchProvincesData({
      offset: 0,
      limit: 10,
      search: search ? search : undefined,
    });
  };

  return (
    <div className="formBody">
      <SelectDropdown
        options={provinces}
        name="provinceId"
        label={translation.province}
        placeholder={translation.select}
        required
        value={values.provinceId}
        onChange={(e) => setFieldValue("provinceId", e)}
        error={errors.provinceId}
        onSearch={fetchProvinces}
        loading={loadingProvinces}
      />

      <Input
        name="name"
        label={translation.district}
        placeholder={translation.name_placeholder}
        required
        value={values.name}
        onChange={(value) => setFieldValue("name", value)}
        error={errors.name}
      />

      <RadioGroup
        name={translation.status}
        error={errors.status}
        onChange={(status) => setFieldValue("status", status)}
        value={values.status}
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
