import { LanguageContext } from "@/context/LanguageContext";
import { ChangeEvent, useContext, useEffect } from "react";
import Button from "@/components/button";
import SelectDropdown from "@/components/select";
import Input from "@/components/input";
import Header from "@/components/header";
import RadioGroup from "@/components/radio/group";
import Radio from "@/components/radio";
import { useFetchProvinces } from "@/hooks/geography/useProvince";
import { useFetchDistrictsByProvince } from "@/hooks/geography/useDistrict";
import { useFetchSectorsByDistrict } from "@/hooks/geography/useSector";
import { useFetchCellsBySector } from "@/hooks/geography/useCell";
import { useFetchVillagesByCell } from "@/hooks/geography/useVillage";
import { CountryTypes } from "@/types/geography";
import { useFetchApplicantCategories } from "@/hooks/useApplicantCategories";
import { countries as countriesStaticList } from "@/constants/countries";
import { typeOfRwandanNationality } from "@/constants/typeOfRwandanNationality";
import { martialStatus } from "@/constants/martialStatus";
import Loading from "@/components/loader";
import { nationalities } from "@/constants/nationality";
import moment from "moment";

type FormTypes = {
  errors: any;
  handleSubmit: () => void;
  isSubmitting: boolean;
  values: any;
  handleChange: (e: ChangeEvent<any>) => void;
  setFieldValue: any;
  countries: CountryTypes[];
  loadingCountries: boolean;
  countryName: string;
  loader?: any;
  referalPhoneNumbers?: any[];
};

export default function WithoutIdentifierForm({
  errors,
  handleSubmit,
  isSubmitting,
  values,
  setFieldValue,
  countries,
  loadingCountries,
  countryName,
  loader,
  referalPhoneNumbers,
}: FormTypes) {
  const { translation } = useContext(LanguageContext);
  const { loadingCategories, categories, fetchApplicantCategoriesData } =
    useFetchApplicantCategories("dropdown");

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

  const gender = [
    {
      label: translation.male,
      value: "MALE",
    },
    {
      label: translation.female,
      value: "FEMALE",
    },
  ];

  useEffect(() => {
    fetchApplicantCategoriesData({ offset: 0, limit: 10 });
    fetchProvincesData({ status: "active" });
  }, []);

  useEffect(() => {
    if (values.province) {
      fetchDistrictsByProvinceData(values.province, "active");
    }
  }, [values.province]);

  useEffect(() => {
    if (values.district) {
      fetchSectorsByDistrictData(values.district, "active");
    }
  }, [values.district]);

  useEffect(() => {
    if (values.sector) {
      fetchCellsBySectorData(values.sector, "active");
    }
  }, [values.sector]);

  useEffect(() => {
    if (values.cell) {
      fetchVillagesByCellData(values.cell, "active");
    }
  }, [values.cell]);

  return (
    <>
      <div className="row">
        <div className="col-md-4">
          <Input
            name="firstName"
            label={translation.first_name}
            placeholder={translation.first_name_placeholder}
            required
            value={values.firstName}
            onChange={(value) => setFieldValue("firstName", value)}
            error={errors.firstName}
            testId="firstName"
            leftIcon="person"
          />
        </div>
        <div className="col-md-4">
          <Input
            name="middleName"
            label={translation.middle_name}
            placeholder={translation.middle_name_placeholder}
            value={values.middleName}
            onChange={(value) => setFieldValue("middleName", value)}
            error={errors.middleName}
            testId="middleName"
            leftIcon="person"
          />
        </div>
        <div className="col-md-4">
          <Input
            name="lastName"
            label={translation.last_name}
            placeholder={translation.last_name_placeholder}
            required
            value={values.lastName}
            onChange={(value) => setFieldValue("lastName", value)}
            error={errors.lastName}
            testId="lastName"
            leftIcon="person"
          />
        </div>
      </div>
      <div className="row">
        <div className="col-md-4">
          <SelectDropdown
            options={countries}
            label={translation.country}
            value={values?.country}
            onChange={(value) => {
              setFieldValue("country", value);
            }}
            error={errors.country}
            name="country"
            loading={loadingCountries}
            required
            // leftIcon="flag"
            leftImage={values.countryFlag}
          />
        </div>
        <div className="col-md-4">
          <Input
            name="phoneNumber"
            label={translation.phone_number}
            placeholder={translation.phone_number_placeholder}
            value={values.phoneNumber}
            onChange={(value) => setFieldValue("phoneNumber", value)}
            error={errors.phoneNumber}
            testId="phoneNumber"
            leftIcon="call"
            maxLength={9}
            type="number"
            leftText={values.dialCode}
          />
        </div>
        <div className="col-md-4">
          <Input
            name="email"
            label={translation.email_address}
            placeholder={translation.email_address_placeholder}
            value={values.email}
            onChange={(value) => setFieldValue("email", value)}
            error={errors.email}
            testId="email"
            leftIcon="mail"
          />
        </div>
        <div className="row">
          <div className="col-md-4">
            <Input
              name="dob"
              label={translation.dateOfBirth}
              required
              value={values.dob}
              onChange={(value) => setFieldValue("dob", value)}
              error={errors.dob}
              type="date"
              testId="dob"
              leftIcon="event"
              max={moment().format("YYYY-MM-DD")}
            />
          </div>
          <div className="col-md-4">
            <Input
              name="placeOfBirth"
              label={translation.placeOfBirth}
              placeholder={translation.place_of_birth_placeholder}
              required
              value={values.placeOfBirth}
              onChange={(value) => setFieldValue("placeOfBirth", value)}
              error={errors.placeOfBirth}
              testId="placeOfBirth"
              leftIcon="home_pin"
            />
          </div>
        </div>

        <div className="row">
          <RadioGroup
            error={errors.gender}
            name={translation.gender}
            onChange={(name: string) => {
              setFieldValue("gender", name);
            }}
            value={values.gender}
            data-testid="gender"
            inline
            required
          >
            {gender.map((el: any, i) => {
              return (
                <Radio
                  name={el.label}
                  value={el.value}
                  key={i}
                  label={el.label}
                />
              );
            })}
          </RadioGroup>
        </div>
        <div className="row">
          <RadioGroup
            label={translation.martial_status}
            name="maritalStatus"
            onChange={(name: string) => {
              setFieldValue("maritalStatus", name);
            }}
            value={values.maritalStatus}
            error={errors.maritalStatus}
            data-testid="maritalStatus"
            required
          >
            {martialStatus(translation).map((el: any, i) => {
              return (
                <Radio
                  name={el.label}
                  value={el.value}
                  key={i}
                  label={el.label}
                />
              );
            })}
          </RadioGroup>
        </div>
        {values.maritalStatus === "MARRIED" && (
          <div className="col-md-4">
            <Input
              name="spouse"
              label={translation.spouse}
              placeholder={translation.spouse_name_placeholder}
              value={values.spouse}
              onChange={(value) => setFieldValue("spouse", value)}
              error={errors.spouse}
              testId="spouse"
              leftIcon="supervised_user_circle"
            />
          </div>
        )}

        <div className="row">
          <div style={{ marginBottom: "1rem" }}>
            <Header title={translation.parent_information} />
          </div>
          <div className="col-md-4">
            <Input
              name="motherIDNumber"
              label={translation.motherIDNumber}
              placeholder={translation.enter_id_number}
              value={values.motherIDNumber}
              onChange={(value) => setFieldValue("motherIDNumber", value)}
              error={errors.motherIDNumber}
              testId="motherIDNumber"
              maxLength={16}
              min={1}
              type="number"
              rightContent={
                <>{loader.isFetchingMotherIdNumber && <Loading />}</>
              }
              leftIcon="badge"
            />
          </div>
          <div className="col-md-4">
            <Input
              name="motherNames"
              label={translation.mother_name}
              placeholder={translation.name_placeholder}
              value={values.motherNames}
              onChange={(value) => setFieldValue("motherNames", value)}
              error={errors.motherNames}
              testId="motherNames"
              disabled
              leftIcon="person"
            />
          </div>
        </div>
        <div className="row">
          <div className="col-md-4">
            <Input
              name="fatherIdNumber"
              label={translation.fatherIdNumber}
              placeholder={translation.enter_id_number}
              value={values.fatherIdNumber}
              onChange={(value) => setFieldValue("fatherIDNumber", value)}
              error={errors.fatherIdNumber}
              testId="fatherIDNumber"
              maxLength={16}
              min={1}
              type="number"
              rightContent={
                <>{loader.isFetchingFatherIdNumber && <Loading />}</>
              }
              leftIcon="badge"
            />
          </div>
          <div className="col-md-4">
            <Input
              name="fatherNames"
              label={translation.father_name}
              placeholder={translation.name_placeholder}
              value={values.fatherNames}
              onChange={(value) => setFieldValue("fatherNames", value)}
              error={errors.fatherNames}
              testId="fatherNames"
              disabled
              leftIcon="person"
            />
          </div>
        </div>
        <div className="row">
          <div style={{ marginBottom: "1rem" }}>
            <Header title={translation.nationality_information} />
          </div>

          <div className="col-md-4">
            <SelectDropdown
              options={nationalities}
              name="nationality"
              label={translation.nationality}
              placeholder={translation.select}
              required
              value={values.nationality}
              onChange={(value) => setFieldValue("nationality", value)}
              error={errors.nationality}
              testId="nationality"
              leftIcon="flag"
            />
          </div>
          <div className="col-md-4">
            <SelectDropdown
              options={countriesStaticList}
              name="otherNationality"
              label={translation.otherNationality}
              placeholder={translation.select}
              required
              value={values.otherNationality}
              onChange={(value) => setFieldValue("otherNationality", value)}
              error={errors.otherNationality}
              testId="otherNationality"
              leftIcon="flag_circle"
            />
          </div>
          <div className="col-md-4">
            <SelectDropdown
              options={typeOfRwandanNationality(translation)}
              name="typeOfRwandanNationality"
              label={translation.typeOfRwandanNationality}
              placeholder={translation.select}
              required
              value={values.typeOfRwandanNationality}
              onChange={(value) =>
                setFieldValue("typeOfRwandanNationality", value)
              }
              error={errors.typeOfRwandanNationality}
              testId="typeOfRwandanNationality"
              leftIcon="flag_circle"
            />
          </div>
        </div>
      </div>
      <div className="row">
        <div style={{ marginBottom: "1rem" }}>
          <Header title={translation.referral_information} />
        </div>
        <div className="col-md-4">
          <Input
            name="referalNid"
            label={translation.referral_id_number}
            placeholder={translation.referral_id_number_placeholder}
            required
            value={values.referalNid}
            onChange={(value) => setFieldValue("referalNid", value)}
            error={errors.referalNid}
            testId="referalNid"
            maxLength={16}
            min={1}
            type="number"
            rightContent={<>{loader.isFetchingReferalNID && <Loading />}</>}
            leftIcon="badge"
          />
        </div>
        <div className="col-md-4">
          <Input
            name="referalName"
            label={translation.referral_name}
            placeholder={translation.referral_name_placeholder}
            required
            value={values.referalName}
            onChange={(value) => setFieldValue("referalName", value)}
            error={errors.referalName}
            testId="referalName"
            disabled
            leftIcon="person"
          />
        </div>
        {referalPhoneNumbers && referalPhoneNumbers.length > 0 ? (
          <div className="col-md-4">
            <SelectDropdown
              options={referalPhoneNumbers}
              name="referalPhoneNumber"
              label={translation.referral_phone_number}
              placeholder={translation.referral_phone_number_placeholder}
              required
              value={values.referalPhoneNumber}
              onChange={(value) => setFieldValue("referalPhoneNumber", value)}
              error={errors.referalPhoneNumber}
              testId="referalPhoneNumber"
              leftIcon="badge"
            />
          </div>
        ) : (
          <div className="col-md-4">
            <Input
              name="referalPhoneNumber"
              label={translation.referral_phone_number}
              placeholder={translation.referral_phone_number_placeholder}
              required
              value={values.referalPhoneNumber}
              onChange={(value) => setFieldValue("referalPhoneNumber", value)}
              error={errors.referalPhoneNumber}
              testId="referalPhoneNumber"
              leftIcon="call"
              leftText="+250"
              maxLength={9}
            />
          </div>
        )}
      </div>

      <div className="row">
        <div style={{ marginBottom: "1rem" }}>
          <Header title={translation.current_address} />
        </div>

        <div className="row">
          {countryName?.toUpperCase() === "RWANDA" ? (
            <>
              <div className="col-md-4">
                <SelectDropdown
                  options={provinces}
                  label={translation.province}
                  value={values.province}
                  onChange={(province) => setFieldValue("province", province)}
                  error={errors.province}
                  name="province"
                  searchable
                  testId="province"
                  loading={loadingProvinces}
                  leftIcon="location_on"
                />
              </div>
              <div className="col-md-4">
                <SelectDropdown
                  options={districts}
                  label={translation.district}
                  value={values.district}
                  error={errors.district}
                  onChange={(district) => setFieldValue("district", district)}
                  name="district"
                  searchable
                  testId="district"
                  loading={loadingDistricts}
                  leftIcon="location_on"
                />
              </div>
              <div className="col-md-4">
                <SelectDropdown
                  options={sectors}
                  label={translation.sector}
                  value={values.sector}
                  error={errors.sector}
                  onChange={(sector) => setFieldValue("sector", sector)}
                  name="sector"
                  searchable
                  testId="sector"
                  loading={loadingSectors}
                  leftIcon="location_on"
                />
              </div>
              <div className="col-md-4">
                <SelectDropdown
                  options={cells}
                  label={translation.cell}
                  value={values.cell}
                  error={errors.cell}
                  onChange={(cell) => setFieldValue("cell", cell)}
                  name="cell"
                  searchable
                  testId="cell"
                  loading={loadingCells}
                  leftIcon="location_on"
                />
              </div>
              <div className="col-md-4">
                <SelectDropdown
                  options={villages}
                  label={translation.village}
                  value={values.village}
                  error={errors.village}
                  onChange={(village) => setFieldValue("village", village)}
                  name="village"
                  testId="village"
                  loading={loadingVillages}
                  leftIcon="location_on"
                />
              </div>
            </>
          ) : (
            <div className="col-md-4">
              <Input
                name="address"
                label={translation.address}
                placeholder={translation.address_placeholder}
                required
                value={values.address}
                onChange={(value) => setFieldValue("address", value)}
                error={errors.address}
                testId="address"
                leftIcon="location_on"
              />
            </div>
          )}
        </div>
      </div>

      <div>
        <div style={{ marginBottom: "3rem", marginTop: "2rem" }}>
          <Button
            text={translation.submit}
            onClick={handleSubmit}
            loading={isSubmitting}
            testId="submit-button"
          />
        </div>
      </div>
    </>
  );
}
