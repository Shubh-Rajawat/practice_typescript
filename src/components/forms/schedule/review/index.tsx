import { LanguageContext } from "@/context/LanguageContext";
import { ChangeEvent, useContext, useEffect, useState } from "react";
import Input from "@/components/input";
import SelectDropdown from "@/components/select";
import moment from "moment";
import { Modal, Stack } from "rsuite";
import { useFetchCenters } from "@/hooks/useCenters";
import Button from "@/components/button";
import InfoCard from "@/components/infoCard";
import { useFetchProvinces } from "@/hooks/geography/useProvince";
import { useFetchDistrictsByProvince } from "@/hooks/geography/useDistrict";
import { useFetchSectorsByDistrict } from "@/hooks/geography/useSector";
import { useFetchCellsBySector } from "@/hooks/geography/useCell";
import { useFetchVillagesByCell } from "@/hooks/geography/useVillage";
import { Link } from "react-router-dom";
import { useFetchScheduleTimeSlots } from "@/hooks/useScheduleTimeSlots";
import { fetchCountries } from "@/api/geography/countries";
import formatSelectData from "@/utils/common/formatSelectData";

type FormTypes = {
  errors: any;
  handleSubmit: () => void;
  isSubmitting: boolean;
  values: any;
  handleChange: (e: ChangeEvent<any>) => void;
  setFieldValue: any;
  type?: string;
  appointmentInfo?: any;
  setValues?: (e: any) => void;
  handleClose: () => void;
};

export default function ReviewScheduleForm({
  errors,
  values,
  setFieldValue,
  setValues,
  appointmentInfo,
  handleClose,
  handleSubmit,
  isSubmitting,
}: FormTypes) {
  const { translation } = useContext(LanguageContext);
  const [action, setAction] = useState("");

  const { loadingCenters, centers, fetchCentersData } =
    useFetchCenters("dropdown");

  const { provinces, fetchProvincesData, loadingProvinces } =
    useFetchProvinces("dropdown");
  const { districts, fetchDistrictsByProvinceData, loadingDistricts } =
    useFetchDistrictsByProvince("dropdown");
  const { sectors, fetchSectorsByDistrictData, loadingSectors } =
    useFetchSectorsByDistrict("dropdown");
  const { cells, fetchCellsBySectorData, loadingCells } =
    useFetchCellsBySector("dropdown");
  const { villages, fetchVillagesByCellData, loadingVillages } =
    useFetchVillagesByCell("dropdown");
  const { timeSlots, fetchScheduleTimeSlotsData, loadingTimeSlots } =
    useFetchScheduleTimeSlots("dropdown");

  const [countries, setCountries] = useState([]);
  const [loadingCountries, setLoadingCountries] = useState(false);

  useEffect(() => {
    if (
      values.country?.toUpperCase() === "RWANDA" &&
      action === "searchCenter"
    ) {
      fetchProvincesData();
    }
  }, [values.country, action]);

  useEffect(() => {
    const fetchCountriesData = async () => {
      setLoadingCountries(true);

      const data = await fetchCountries({
        offset: 0,
        limit: 50,
        status: "active",
      });

      if (data && data.data) {
        const formatData = formatSelectData(data.data.data, "name", "name");

        setCountries(formatData);
      }

      setLoadingCountries(false);
    };

    fetchCountriesData();
  }, []);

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

  useEffect(() => {
    fetchCenters();
  }, [
    values.country,
    values.province,
    values.district,
    values.sector,
    values.cell,
    values.village,
  ]);

  const fetchCenters = (search?: string) => {
    fetchCentersData({
      offset: 0,
      limit: 10,
      country: values.country,
      province: values.province,
      district: values.district,
      sector: values.sector,
      cell: values.cell,
      village: values.village,
      search: search ? search : undefined,
    });
  };

  useEffect(() => {
    values.centerId && fetchTimeSlots();
  }, [values.centerId]);

  const fetchTimeSlots = (search?: string) => {
    fetchScheduleTimeSlotsData({
      offset: 0,
      limit: 10,
      center: values.centerId,
      search: search ? search : undefined,
    });
  };

  const renderForeignForm = () => {
    return (
      <Input
        name="address"
        label={translation.address}
        placeholder={translation.address_placeholder}
        type="address"
        required
        value={values.address}
        onChange={(value) => setFieldValue("address", value)}
        error={errors.address}
        leftIcon="location_on"
      />
    );
  };

  const renderInRwanda = () => {
    return (
      <>
        <div className="row">
          <div className="col-md-6">
            <SelectDropdown
              options={provinces}
              label={translation.province}
              value={values.province}
              onChange={(province) => setFieldValue("province", province)}
              error={errors.province}
              name="province"
              searchable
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
              searchable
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
              searchable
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
              searchable
              loading={loadingCells}
            />
          </div>
          <div className="col-md-12">
            <SelectDropdown
              options={villages}
              label={translation.village}
              value={values.village}
              error={errors.village}
              onChange={(village) => setFieldValue("village", village)}
              name="village"
              searchable
              loading={loadingVillages}
            />
          </div>
        </div>
      </>
    );
  };

  const resetCenterFilters = () => {
    setAction("");

    setValues &&
      setValues({
        province: null,
        district: null,
        sector: null,
        cell: null,
        village: null,
      });
  };

  return (
    <>
      <div className="formBody">
        {appointmentInfo?.request && (
          <>
            <Stack style={{ marginBottom: "1rem" }} wrap spacing={8}>
              <Stack.Item>
                <Button
                  appearance={
                    action === "requestDetails" ? "primary" : "default"
                  }
                  text={translation.request_details}
                  onClick={() =>
                    setAction(
                      action !== "requestDetails" ? "requestDetails" : ""
                    )
                  }
                  startIcon={
                    action === "requestDetails"
                      ? "keyboard_arrow_up"
                      : "keyboard_arrow_down"
                  }
                />
              </Stack.Item>
            </Stack>

            {action === "requestDetails" && (
              <div style={{ height: "40vh", overflowY: "auto" }}>
                <InfoCard {...appointmentInfo.request} />
                <hr />
              </div>
            )}
          </>
        )}

        <Input
          name="appointmentDate"
          label={translation.appointment_date}
          type="date"
          required
          value={values.appointmentDate}
          onChange={(value) => setFieldValue("appointmentDate", value)}
          error={errors.appointmentDate}
          min={moment().format("YYYY-MM-DD")}
          leftIcon="calendar_month"
        />
        {action === "searchCenter" && (
          <>
            <SelectDropdown
              options={countries}
              name="country"
              label={translation.country}
              required
              value={values.country}
              onChange={(e) => setFieldValue("country", e)}
              error={errors.country}
              leftIcon="flag"
              loading={loadingCountries}
            />
            {values.country &&
              values.country.toUpperCase() === "RWANDA" &&
              renderInRwanda()}
            {values.country &&
              values.country.toUpperCase() !== "RWANDA" &&
              renderForeignForm()}
          </>
        )}
        <SelectDropdown
          options={centers}
          name="centerId"
          label={translation.center}
          required
          value={values.centerId}
          onChange={(e) => setFieldValue("centerId", e)}
          error={errors.center}
          leftIcon="meeting_room"
          loading={loadingCenters}
          searchable
          onSearch={fetchCenters}
          helperContent={
            <div style={{ marginTop: "0.5rem" }}>
              {}
              <Link
                to="#"
                onClick={() =>
                  action === "searchCenter"
                    ? resetCenterFilters()
                    : setAction("searchCenter")
                }
              >
                {action === "searchCenter"
                  ? translation.reset_search_filters
                  : translation.custom_search_center}
              </Link>
            </div>
          }
        />
        <SelectDropdown
          options={timeSlots}
          name="timeSlotId"
          label={translation.available_time}
          required
          value={values.timeSlotId}
          onChange={(e) => setFieldValue("timeSlotId", e)}
          error={errors.timeSlotId}
          leftIcon="schedule"
          loading={loadingTimeSlots}
          searchable
          onSearch={fetchTimeSlots}
        />
        <Modal.Footer>
          <Button
            appearance="default"
            text={translation.close}
            onClick={handleClose}
          />
          <Button
            text={translation.submit}
            onClick={handleSubmit}
            loading={isSubmitting}
          />
        </Modal.Footer>
      </div>
    </>
  );
}
