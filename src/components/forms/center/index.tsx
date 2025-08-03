import { LanguageContext } from "@/context/LanguageContext";
import { ChangeEvent, useContext, useEffect, useState } from "react";
import Input from "@/components/input";
import SelectDropdown from "@/components/select";
import Button from "@/components/button";
import { listProvinces } from "@/utils/rwanda";
import formatSelectData from "@/utils/common/formatSelectData";
import { Districts, Sectors, Cells, Villages } from "rwanda";
import { Modal } from "rsuite";
import { useFetchProvinces } from "@/hooks/geography/useProvince";
import { useFetchSectorsByDistrict } from "@/hooks/geography/useSector";
import { useFetchDistrictsByProvince } from "@/hooks/geography/useDistrict";
import { useFetchCellsBySector } from "@/hooks/geography/useCell";
import {
  useFetchVillages,
  useFetchVillagesByCell,
} from "@/hooks/geography/useVillage";
import { useFetchCountries } from "@/hooks/geography/useCountries";
import { CountryTypes } from "@/types/geography";
import RadioGroup from "@/components/radio/group";
import Radio from "@/components/radio";
import { CenterType } from "@/types/Center";

type FormTypes = {
  errors: any;
  handleSubmit: () => void;
  isSubmitting: boolean;
  values: any;
  handleChange: (e: ChangeEvent<any>) => void;
  setFieldValue: any;
  handleClose?: () => void;
  selectedData?: CenterType;
  setValues?: (data: any) => void;
};

export default function CenterForm({
  errors,
  handleSubmit,
  isSubmitting,
  values,
  handleClose,
  setFieldValue,
  selectedData,
  setValues,
}: FormTypes) {
  const { translation } = useContext(LanguageContext);

  const { countries, loadingCountries, fetchCountriesData } =
    useFetchCountries("dropdown");

  useEffect(() => {
    fetchCountriesData();
  }, []);

  const { provinces, loadingProvinces, fetchProvincesData } =
    useFetchProvinces("dropdown");
  const { districts, loadingDistricts, fetchDistrictsByProvinceData } =
    useFetchDistrictsByProvince("dropdown");
  const { sectors, loadingSectors, fetchSectorsByDistrictData } =
    useFetchSectorsByDistrict("dropdown");
  const { cells, loadingCells, fetchCellsBySectorData } =
    useFetchCellsBySector("dropdown");
  const { villages, loadingVillages, fetchVillagesByCellData } =
    useFetchVillagesByCell("dropdown");

  useEffect(() => {
    if (values.country?.name === "Rwanda") {
      fetchProvincesData();
    }
  }, [values.country]);

  useEffect(() => {
    if (values.province) {
      fetchDistrictsByProvinceData(values.province);
    }
  }, [values.province]);

  useEffect(() => {
    if (values.district) {
      fetchSectorsByDistrictData(values.district);
    }
  }, [values.district]);

  useEffect(() => {
    if (values.sector) {
      fetchCellsBySectorData(values.sector);
    }
  }, [values.sector]);

  useEffect(() => {
    if (values.cell) {
      fetchVillagesByCellData(values.cell);
    }
  }, [values.cell]);
  console.log(values);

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
        name="shortName"
        label={translation.short_name}
        placeholder={translation.short_name_placeholder}
        helperText={translation.short_name_description}
        required
        value={values.shortName}
        onChange={(value) => setFieldValue("shortName", value)}
        error={errors.shortName}
        maxLength={4}
      />

      <Input
        name="contactNumber"
        label={translation.contact_number}
        placeholder={translation.phone_number_placeholder}
        required
        value={values.contactNumber}
        onChange={(value) => setFieldValue("contactNumber", value)}
        error={errors.contactNumber}
      />

      <div className="row">
        <div className="col-md-6">
          <Input
            name="capacity"
            label={translation.appointment_capacity}
            placeholder={translation.appointment_capacity_placeholder}
            required
            value={values.capacity}
            onChange={(value) => setFieldValue("capacity", value)}
            error={errors.capacity}
            type="number"
            min={1}
          />
        </div>
        <div className="col-md-6">
          <Input
            name="availableSlots"
            label={translation.available_slots}
            placeholder={translation.available_slots_placeholder}
            required
            value={values.availableSlots}
            onChange={(value) => setFieldValue("availableSlots", value)}
            error={errors.availableSlots}
            type="number"
            min={1}
          />
        </div>
      </div>
      <div className="row">
        <div className="col-md-6">
          <Input
            name="latitude"
            label={translation.latitude}
            placeholder={translation.latitude_placeholder}
            required
            value={values.latitude}
            onChange={(value) => setFieldValue("latitude", value)}
            error={errors.latitude}
          />
        </div>
        <div className="col-md-6">
          <Input
            name="longitude"
            label={translation.longitude}
            placeholder={translation.longitude_placeholder}
            required
            value={values.longitude}
            onChange={(value) => setFieldValue("longitude", value)}
            error={errors.longitude}
          />
        </div>
      </div>

      <div className="row">
        <div className="col-md-12">
          <SelectDropdown
            options={countries}
            label={translation.country}
            value={values?.country?._id}
            onChange={(value) => {
              const selectedCountry = countries.find(
                (country) => value === country._id
              );
              setFieldValue("country", selectedCountry);
            }}
            error={errors.country}
            name="country"
            loading={loadingCountries}
            required
          />
        </div>
        {values.country && values.country.name === "Rwanda" && (
          <>
            <div className="col-md-6">
              <SelectDropdown
                options={provinces}
                label={translation.province}
                value={values.province}
                onChange={(province) => setFieldValue("province", province)}
                error={errors.province}
                name="province"
                loading={loadingProvinces}
              />
            </div>
            <div className="col-md-6">
              <SelectDropdown
                options={districts}
                label={translation.district}
                value={values.district}
                error={errors.district}
                onChange={(district) => setFieldValue("district", district)}
                name="district"
                loading={loadingDistricts}
              />
            </div>
            <div className="col-md-6">
              <SelectDropdown
                options={sectors}
                label={translation.sector}
                value={values.sector}
                error={errors.sector}
                onChange={(sector) => setFieldValue("sector", sector)}
                name="sector"
                loading={loadingSectors}
              />
            </div>
            <div className="col-md-6">
              <SelectDropdown
                options={cells}
                label={translation.cell}
                value={values.cell}
                error={errors.cell}
                onChange={(cell) => setFieldValue("cell", cell)}
                name="cell"
                loading={loadingCells}
              />
            </div>
            <div className="col-md-6">
              <SelectDropdown
                options={villages}
                label={translation.village}
                value={values.village}
                error={errors.village}
                onChange={(village) => setFieldValue("village", village)}
                name="village"
                loading={loadingVillages}
              />
            </div>
          </>
        )}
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
              <Radio
                name={el.label}
                label={el.label}
                value={el.value}
                key={i}
              />
            );
          })}
        </RadioGroup>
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
    </div>
  );
}
