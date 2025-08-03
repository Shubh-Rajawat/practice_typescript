import { InfoCardType } from "@/types/InfoCard";
import "./styles.css";
import { useContext, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import userPhotoPlaceholder from "@/assets/userPhotoPlaceholder.png";
import Header from "./header";
import Parent from "./parent";
import { Avatar, Panel, Stack } from "rsuite";
import useScreenSize from "@/hooks/useScreenSize";
import { FieldItem } from "./filedItem";
import capitalizeText from "@/utils/common/capitalizeText";
import moment from "moment";
import StackItem from "rsuite/esm/Stack/StackItem";
import userImage from "@/assets/userPhotoPlaceholder.png";

function InfoCard({
  isDefault,
  active,
  institution,
  firstName,
  lastName,
  dob,
  gender,
  address,
  parent,
  idNumber,
  photo,
  hideFields = [],
  photoPlacement,
  selectedInformation,
  handleCheckbox,
  province,
  cell,
  district,
  sector,
  village,
  handleCheckAll,
  isCheckedAll,
  handleNext,
  showRightContent,
  referalName,
  referalPhoneNumber,
  referalNID,
  showAllInformation,
  requestType,
  selfie,
  countryOfDomicile,
  otherNationality,
  nationality,
  placeOfBirth,
  motherNames,
  fatherNames,
  preHistoricalInfo,
  photoComparison,
  typeOfRwandanNationality,
  spouse,
  redFlags,
  maritalStatus,
  historicalData,
  requestNo,
}: InfoCardType) {
  const { translation } = useContext(LanguageContext);
  const [show, setShow] = useState(true);
  const [modifiedHideFields, setHideFields] = useState(hideFields);
  const { isPhone, isTablet } = useScreenSize();
  const handleShowInfo = (type?: string) => {
    if (type) {
      if (modifiedHideFields.includes(type)) {
        modifiedHideFields.splice(modifiedHideFields.indexOf(type), 1);
      } else {
        modifiedHideFields.push(type);
      }

      return setHideFields([...modifiedHideFields]);
    }
    setShow(!show);
  };

  const renderPhotoReview = () => {
    if (preHistoricalInfo?.nida?.photo) {
      const photo = preHistoricalInfo?.nida?.photo;
      return (
        <Stack wrap spacing={8}>
          <StackItem style={{ marginBottom: "1rem" }}>
            <Panel bordered header="Selfie">
              <img src={selfie || userImage} height={180} />
            </Panel>
          </StackItem>
          {photo && (
            <StackItem style={{ marginBottom: "1rem" }}>
              <Panel bordered header="NIDA">
                <img src={photo} height={180} />
              </Panel>
            </StackItem>
          )}
        </Stack>
      );
    }
  };

  return (
    <div className={`infoCard ${active ? "active" : ""}`}>
      {institution && (
        <div>
          <Header
            show={show}
            title={(!isPhone || !isTablet) && translation.information_from}
            institution={institution && capitalizeText(institution)}
            handleShowInfo={() =>
              handleShowInfo
                ? handleShowInfo()
                : console.log(`handleShowInfo(id) not responding`)
            }
            handleCheckAll={handleCheckAll}
            isCheckedAll={isCheckedAll}
            handleNext={handleNext}
            showRightContent={showRightContent}
          />
        </div>
      )}

      {show && (
        <div
          style={{
            paddingLeft: institution ? 32 : 0,
            paddingTop: institution ? "1rem" : 0,
          }}
          className="infoCardContent"
        >
          {photoPlacement === "top" && photoComparison
            ? renderPhotoReview()
            : photoPlacement === "top" && (
                <Avatar
                  src={photo || selfie || userPhotoPlaceholder}
                  size="xxl"
                />
              )}

          <div style={{ display: "flex", gap: "1rem" }}>
            <div style={{ flex: 1 }}>
              {requestNo && requestNo !== "" && (
                <FieldItem
                  title={`${translation.request_number}:`}
                  value={requestNo}
                  fieldName="requestNo"
                  disabled
                />
              )}
              {idNumber && idNumber !== "" && (
                <FieldItem
                  title={`${translation.id_number}:`}
                  value={idNumber}
                  fieldName="idNumber"
                  isDefault={isDefault}
                  handleCheckbox={handleCheckbox}
                  selectedInformation={selectedInformation}
                  disabled
                  prevInfo={historicalData && historicalData["idNumber"]}
                />
              )}

              <FieldItem
                title={`${translation.surname}:`}
                value={firstName}
                fieldName="firstName"
                isDefault={isDefault}
                handleCheckbox={handleCheckbox}
                selectedInformation={selectedInformation}
                redFlagsInfo={redFlags}
                prevInfo={historicalData && historicalData["firstName"]}
              />
              <FieldItem
                title={`${translation.post_name}:`}
                value={lastName}
                fieldName="lastName"
                isDefault={isDefault}
                handleCheckbox={handleCheckbox}
                selectedInformation={selectedInformation}
                redFlagsInfo={redFlags}
                prevInfo={historicalData && historicalData["lastName"]}
              />
              <FieldItem
                title={`${translation.gender}:`}
                value={gender}
                fieldName="gender"
                isDefault={isDefault}
                handleCheckbox={handleCheckbox}
                selectedInformation={selectedInformation}
                redFlagsInfo={redFlags}
                prevInfo={historicalData && historicalData["gender"]}
              />

              <FieldItem
                title={`${translation.dob}:`}
                value={
                  dob && dob !== ""
                    ? moment(dob).format("YYYY-MM-DD") !== "Invalid date"
                      ? moment(dob).format("YYYY-MM-DD")
                      : dob
                    : ""
                }
                fieldName="dob"
                isDefault={isDefault}
                handleCheckbox={handleCheckbox}
                selectedInformation={selectedInformation}
                redFlagsInfo={redFlags}
                prevInfo={historicalData && historicalData["dob"]}
              />

              <FieldItem
                title={`${translation.martial_status}:`}
                value={maritalStatus}
                fieldName="maritalStatus"
                isDefault={isDefault}
                handleCheckbox={handleCheckbox}
                selectedInformation={selectedInformation}
                prevInfo={historicalData && historicalData["maritalStatus"]}
              />

              <FieldItem
                title={`${translation.placeOfBirth}:`}
                value={placeOfBirth}
                fieldName="placeOfBirth"
                isDefault={isDefault}
                handleCheckbox={handleCheckbox}
                selectedInformation={selectedInformation}
                redFlagsInfo={redFlags}
                prevInfo={historicalData && historicalData["placeOfBirth"]}
              />

              <FieldItem
                title={`${translation.province}:`}
                value={province}
                fieldName="province"
                isDefault={isDefault}
                handleCheckbox={handleCheckbox}
                selectedInformation={selectedInformation}
                redFlagsInfo={redFlags}
                prevInfo={historicalData && historicalData["province"]}
              />
              <FieldItem
                title={`${translation.district}:`}
                value={district}
                fieldName="district"
                isDefault={isDefault}
                handleCheckbox={handleCheckbox}
                selectedInformation={selectedInformation}
                redFlagsInfo={redFlags}
                prevInfo={historicalData && historicalData["district"]}
              />
              <FieldItem
                title={`${translation.sector}:`}
                value={sector}
                fieldName="sector"
                isDefault={isDefault}
                handleCheckbox={handleCheckbox}
                selectedInformation={selectedInformation}
                redFlagsInfo={redFlags}
                prevInfo={historicalData && historicalData["sector"]}
              />
              <FieldItem
                title={`${translation.cell}:`}
                value={cell}
                fieldName="cell"
                isDefault={isDefault}
                handleCheckbox={handleCheckbox}
                selectedInformation={selectedInformation}
                redFlagsInfo={redFlags}
                prevInfo={historicalData && historicalData["cell"]}
              />
              <FieldItem
                title={`${translation.village}:`}
                value={village}
                fieldName="village"
                isDefault={isDefault}
                handleCheckbox={handleCheckbox}
                selectedInformation={selectedInformation}
                redFlagsInfo={redFlags}
                prevInfo={historicalData && historicalData["village"]}
              />

              <FieldItem
                title={`${translation.countryOfDomicile}:`}
                value={countryOfDomicile}
                fieldName="countryOfDomicile"
                isDefault={isDefault}
                handleCheckbox={handleCheckbox}
                selectedInformation={selectedInformation}
                redFlagsInfo={redFlags}
                prevInfo={historicalData && historicalData["countryOfDomicile"]}
              />

              <FieldItem
                title={`${translation.nationality}:`}
                value={nationality}
                fieldName="nationality"
                isDefault={isDefault}
                handleCheckbox={handleCheckbox}
                selectedInformation={selectedInformation}
                redFlagsInfo={redFlags}
                prevInfo={historicalData && historicalData["nationality"]}
              />

              <FieldItem
                title={`${translation.otherNationality}:`}
                value={otherNationality}
                fieldName="otherNationality"
                isDefault={isDefault}
                handleCheckbox={handleCheckbox}
                selectedInformation={selectedInformation}
                redFlagsInfo={redFlags}
                prevInfo={historicalData && historicalData["otherNationality"]}
              />

              <FieldItem
                title={`${translation.typeOfRwandanNationality}:`}
                value={typeOfRwandanNationality}
                fieldName="typeOfRwandanNationality"
                isDefault={isDefault}
                handleCheckbox={handleCheckbox}
                selectedInformation={selectedInformation}
                redFlagsInfo={redFlags}
                prevInfo={
                  historicalData && historicalData["typeOfRwandanNationality"]
                }
              />

              <FieldItem
                title={`${translation.spouse}:`}
                value={spouse}
                fieldName="spouse"
                isDefault={isDefault}
                handleCheckbox={handleCheckbox}
                selectedInformation={selectedInformation}
                redFlagsInfo={redFlags}
                prevInfo={historicalData && historicalData["spouse"]}
              />

              {showAllInformation && requestType === "WITHOUT_IDENTIFIER" && (
                <div>
                  <hr />
                  <FieldItem
                    title={`${translation.referral_name}:`}
                    value={referalName}
                    fieldName="referalName"
                    redFlagsInfo={redFlags}
                    prevInfo={historicalData && historicalData["referalName"]}
                  />

                  <FieldItem
                    title={`${translation.referral_phone_number}:`}
                    value={referalPhoneNumber}
                    fieldName="referalPhoneNumber"
                    redFlagsInfo={redFlags}
                  />

                  <FieldItem
                    title={`${translation.referral_id_number}:`}
                    value={referalNID}
                    fieldName="referalNID"
                    redFlagsInfo={redFlags}
                    prevInfo={historicalData && historicalData["referalNID"]}
                  />
                </div>
              )}

              {!modifiedHideFields.includes("parent") &&
              parent &&
              parent?.length > 0 ? (
                <>
                  <Header
                    show={show}
                    title={translation.parents}
                    handleShowInfo={() =>
                      handleShowInfo ? handleShowInfo("parent") : null
                    }
                  />
                  {parent?.map((el, i) => {
                    return (
                      <div key={i} style={{ paddingLeft: 32 }}>
                        <Parent
                          {...el}
                          handleCheckbox={handleCheckbox}
                          selectedInformation={selectedInformation}
                          isDefault={isDefault}
                        />
                      </div>
                    );
                  })}
                </>
              ) : (
                <>
                  <Header
                    show={show}
                    title={translation.parents}
                    handleShowInfo={() =>
                      handleShowInfo ? handleShowInfo("parent") : null
                    }
                  />

                  <div style={{ marginLeft: "1.7rem" }}>
                    <FieldItem
                      title={`${translation.father_name}:`}
                      value={fatherNames}
                      fieldName="fatherNames"
                      isDefault={isDefault}
                      handleCheckbox={handleCheckbox}
                      selectedInformation={selectedInformation}
                      redFlagsInfo={redFlags}
                    />

                    <FieldItem
                      title={`${translation.mother_name}:`}
                      value={motherNames}
                      fieldName="motherNames"
                      isDefault={isDefault}
                      handleCheckbox={handleCheckbox}
                      selectedInformation={selectedInformation}
                      redFlagsInfo={redFlags}
                    />
                  </div>
                </>
              )}
            </div>
            {photoPlacement === "right" && photoComparison
              ? renderPhotoReview()
              : photoPlacement === "right" && (
                  <Avatar
                    src={photo || selfie || userPhotoPlaceholder}
                    size="xxl"
                  />
                )}
          </div>
        </div>
      )}
    </div>
  );
}

export default InfoCard;
