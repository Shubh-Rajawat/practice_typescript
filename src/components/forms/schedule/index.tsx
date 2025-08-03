import { LanguageContext } from "@/context/LanguageContext";
import { ChangeEvent, useContext, useEffect, useState } from "react";
import Input from "@/components/input";
import SelectDropdown from "@/components/select";
import moment from "moment";
import { useFetchCenters } from "@/hooks/useCenters";
import { useFetchCountries } from "@/hooks/geography/useCountries";
import { CountryTypes } from "@/types/geography";
import { useFetchProvinces } from "@/hooks/geography/useProvince";
import { useFetchDistrictsByProvince } from "@/hooks/geography/useDistrict";
import { useFetchSectorsByDistrict } from "@/hooks/geography/useSector";
import { useFetchCellsBySector } from "@/hooks/geography/useCell";
import { useFetchVillagesByCell } from "@/hooks/geography/useVillage";
import { countries as staticCountriesList } from "@/constants/countries";
import { getStorage } from "@/utils/storage";

type FormTypes = {
  errors: any;
  handleSubmit: () => void;
  isSubmitting: boolean;
  values: any;
  handleChange: (e: ChangeEvent<any>) => void;
  setFieldValue: any;
  type?: string;
  setValues?: (params: any) => void;
};

export default function ScheduleForm({
  errors,
  values,
  setFieldValue,
  type,
  setValues,
}: FormTypes) {
  const { translation } = useContext(LanguageContext);
  const [selectedCountry, setSelectedCountry] = useState<CountryTypes>();

  const { loadingCenters, centers, fetchCentersData } =
    useFetchCenters("dropdown");

  const { countries, loadingCountries, fetchCountriesData } =
    useFetchCountries("dropdown");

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

  const [verificationType, setVerificationType] = useState("");

  useEffect(() => {
    const getVerificationType = async () => {
      const type = await getStorage("verificationType");
      setVerificationType(type);
    };
    getVerificationType();
    fetchCountries();
  }, []);

  useEffect(() => {
    countries.forEach((country) => {
      if (country?.name?.toUpperCase() === "RWANDA") {
        // setValues &&
        //   setValues({
        //     country: country._id,
        //   });

        setValues &&
          setValues((prev: any) => ({
            ...prev,
            country: country._id,
          }));

        console.log(country);
        setSelectedCountry(country);

        getDialCode(country);
      }
    });
  }, [countries]);

  const fetchCountries = (search?: string) => {
    fetchCountriesData({
      offset: 0,
      limit: 10,
      search: search || undefined,
    });
  };

  useEffect(() => {
    if (selectedCountry?.name?.toUpperCase() === "RWANDA") {
      fetchProvincesData();
    }
    if (selectedCountry) {
      getDialCode(selectedCountry);
    }
  }, [values.country]);

  const getDialCode = (selectedCountry: CountryTypes) => {
    staticCountriesList.forEach((el) => {
      if (el.label.toUpperCase() === selectedCountry?.name?.toUpperCase()) {
        setValues &&
          setValues((prev: any) => ({
            ...prev,
            country: selectedCountry._id,
            ["dialCode"]: el.dialCode,
          }));
      }
    });
  };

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
    if (type !== "map") {
      fetchCenters();
    }
  }, [
    values.country,
    values.province,
    values.district,
    values.sector,
    values.cell,
    values.village,
  ]);

  const fetchCenters = (search?: string) => {
    let districtName;
    let provinceName;
    let sectorName;
    let villageName;
    let cellName;
    let address;

    const provinceInfo: any = provinces.find(
      (province: any) => province._id === values.province
    );

    if (provinceInfo) {
      provinceName = provinceInfo.name;
    }

    const districtInfo: any = districts.find(
      (district: any) => district._id === values.district
    );

    if (districtInfo) {
      districtName = districtInfo.name;
    }

    const sectorInfo: any = sectors.find(
      (sector: any) => sector._id === values.sector
    );

    if (sectorInfo) {
      sectorName = sectorInfo.name;
    }

    const cellInfo: any = cells.find((cell: any) => cell._id === values.cell);

    if (cellInfo) {
      cellName = cellInfo.name;
    }

    const villageInfo: any = villages.find(
      (village: any) => village._id === values.village
    );
    if (villageInfo) {
      villageName = villageInfo.name;
    }

    fetchCentersData({
      offset: 0,
      limit: 50,
      country: selectedCountry?.name,
      province: provinceName,
      district: districtName,
      sector: sectorName,
      cell: cellName,
      village: villageName,
      address,
      search: search || undefined,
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
        testId="address"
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
              value={values?.province?.value}
              onChange={(province) => setFieldValue("province", province)}
              error={errors.province}
              name="province"
              searchable
              loading={loadingProvinces}
              onSelect={(v, item) => setFieldValue("province", item)}
              testId="province"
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
              testId="district"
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
              testId="sector"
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
              testId="cell"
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
              searchable
              testId="village"
            />
          </div>
        </div>
      </>
    );
  };

  return (
    <>
      <div className="formBody ">
        <div className="row">
          <div className="col-md-12">
            <SelectDropdown
              options={countries}
              name="country"
              label={translation.country}
              required
              value={values.country}
              onChange={(e) => setFieldValue("country", e)}
              error={errors.country}
              leftIcon="flag"
              searchable
              onSearch={fetchCountries}
              loading={loadingCountries}
              onSelect={(value: string, item: any) => setSelectedCountry(item)}
              testId="country"
            />
          </div>
          {selectedCountry?.name?.toUpperCase() === "RWANDA"
            ? renderInRwanda()
            : renderForeignForm()}
          <div className="col-md-12">
            <Input
              name="appointmentDate"
              label={translation.appointment_date}
              type="date"
              required
              value={values.date}
              onChange={(value) => setFieldValue("appointmentDate", value)}
              error={errors.appointmentDate}
              min={moment().format("YYYY-MM-DD")}
              leftIcon="calendar_month"
              testId="appointmentDate"
            />
          </div>
          <div className="col-md-12">
            {type !== "map" && (
              <SelectDropdown
                options={centers}
                name="center"
                label={translation.center}
                required
                value={values.center}
                onChange={(e) => setFieldValue("center", e)}
                error={errors.center}
                leftIcon="meeting_room"
                loading={loadingCenters}
                testId="centers"
              />
            )}
          </div>
          {/* {verificationType !== "phone" && ( */}
          <div className="col-md-6">
            <Input
              name="phoneNumber"
              label={translation.phone_number}
              placeholder={translation.phone_number_placeholder}
              value={values.phoneNumber}
              onChange={(value) => setFieldValue("phoneNumber", value)}
              error={errors.phoneNumber}
              // leftIcon="phone"
              leftText={values.dialCode}
              testId="phoneNumber"
              maxLength={9}
            />
          </div>
          {/* )} */}
          <div className="col-md-6">
            <Input
              name="email"
              label={translation.email}
              placeholder={translation.email_address_placeholder}
              value={values.email}
              onChange={(value) => setFieldValue("email", value)}
              error={errors.email}
              leftIcon="email"
              testId="email"
            />
          </div>
        </div>
      </div>
    </>
  );
}
