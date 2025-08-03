import { fetchApplicantByDocumentNumber } from "@/api/citizen/document-number";
import { publicUserUpdateRequest } from "@/api/requests";
import { LanguageContext } from "@/context/LanguageContext";
import { InfoCardType } from "@/types/InfoCard";
import toastMessage from "@/utils/common/toastMessage";
import { getStorage, setStorage } from "@/utils/storage";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

export const useEditRequest = () => {
  const { translation } = useContext(LanguageContext);
  const [isSubmitting, setSubmitting] = useState<any>(false);
  const navigate = useNavigate();

  const handleSubmitRequest = async ({
    selectedDocuments,
    requestId,
    modifiedData,
    status,
    contact = {},
  }: {
    selectedDocuments: any;
    requestId?: string;
    modifiedData: InfoCardType;
    status?: string;
    contact?: {
      phoneNumber?: string;
      email?: string;
    };
  }) => {
    try {
      if (selectedDocuments.length === 0)
        return toastMessage("error", translation.supporting_document_required);

      if (!requestId) return toastMessage("error", "Request id is missing");

      const editedData: { [key: string]: any } = {};
      const otherData: { [key: string]: any } = {};

      Object.keys(modifiedData || {}).forEach((key) => {
        if (key.includes("_edited")) {
          const originalKey = key.replace("_edited", "");
          editedData[originalKey] = modifiedData?.[key];
        } else {
          otherData[key] = modifiedData?.[key];
        }
      });

      let combine: any = {
        ...otherData,
        ...editedData,
        supportingDocuments: selectedDocuments,
        ...contact,
      };

      if (
        combine.parent &&
        Array.isArray(combine.parent) &&
        combine.fatherNames
      ) {
        combine.parent?.map((el: any) => {
          if (el.type === "FATHER") {
            el.name = combine.fatherNames;
            el.idNumber = combine.fatherIDNumber;
          }
          return el;
        });
      }

      if (
        combine.parent &&
        Array.isArray(combine.parent) &&
        combine.motherNames
      ) {
        combine.parent?.map((el: any) => {
          if (el?.type?.toUpperCase() === "MOTHER") {
            el.name = combine.motherNames;
            el.idNumber = combine.motherIDNumber;
          }
          return el;
        });
      }

      delete combine._id;

      if (status) {
        combine.status = status;
      }

      if (
        combine.maritalStatus?.toUpperCase() === "SINGLE" &&
        combine.spouse !== ""
      ) {
        toastMessage(
          "error",
          "No spouse for a person with a single marital status"
        );

        return;
      }
      console.log(combine);

      if (
        combine.fatherIDNumber &&
        combine.fatherIDNumber !== "" &&
        combine.fatherIDNumber === combine.motherIDNumber
      ) {
        toastMessage(
          "error",
          "Father ID number must be different from mother ID number"
        );

        return;
      } else if (combine.fatherIDNumber && combine.fatherIDNumber !== "") {
        const data = await fetchApplicantByDocumentNumber(
          combine.fatherIDNumber
        );

        if (!data.firstName)
          return toastMessage(
            "error",
            "Father ID number is invalid, make sure you have provided a valid national D number"
          );
      }

      if (
        combine.motherIDNumber &&
        combine.motherIDNumber !== "" &&
        combine.fatherIDNumber === combine.motherIDNumber
      ) {
        toastMessage(
          "error",
          "Mother ID number must be different from father ID number"
        );

        return;
      } else if (combine.motherIDNumber && combine.motherIDNumber !== "") {
        const data = await fetchApplicantByDocumentNumber(
          combine.motherIDNumber
        );

        if (!data.firstName)
          return toastMessage(
            "error",
            "Mother ID number is invalid, make sure you have provided a valid national D number"
          );
      }

      const fromLocalStorageApplicantInfo = await getStorage(
        "applicantInformation"
      );

      if (
        fromLocalStorageApplicantInfo &&
        fromLocalStorageApplicantInfo.membershipType === "CHILD"
      ) {
        combine.maritalStatus === "SINGLE";
        combine.spouse === "";
      }

      setSubmitting(true);

      const data = await publicUserUpdateRequest(requestId, {
        ...combine,
      });

      setSubmitting(false);

      if (!data?.data?._id)
        return toastMessage("error", `${translation.data_missing} REQUEST=_id`);

      await setStorage(data.data._id, "requestId");

      navigate(`/pre-enrollment/action/terms/edit/${data.data._id}`);
    } catch (error) {
      console.log("Error on information request modifications", error);
      setSubmitting(false);

      toastMessage("error", error);
    }
  };

  return {
    isSubmitting,
    handleSubmitRequest,
  };
};

const validateIDNumber = async (idNumber: string, type: string) => {
  const data = await fetchApplicantByDocumentNumber(idNumber);

  if (!data.firstName) {
  }
};
