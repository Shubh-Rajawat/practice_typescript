import toastMessage from "@/utils/common/toastMessage";
import {
  GETParameters,
  VerificationSecurityQuestionType,
} from "@/types/SecurityQuestion";
import api from "..";

export const fetchSecurityQuestions = async (params?: GETParameters) => {
  try {
    if (params && params?.offset && params?.offset > 0) {
      params.offset -= 1;
    }

    const options = {
      method: "GET",
      url: `/configuration/security-questions`,
      params,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

export const verificationSecurityQuestion = async (
  params?: VerificationSecurityQuestionType
) => {
  try {
    if (!params)
      return toastMessage(
        "error",
        `Missing one of this field or malformated:
      preEnrollmentTempId: string;
      answers: {
        questionId: string;
        answer: string;
      }[];
      `
      );

    if (!params.preEnrollmentTempId)
      return toastMessage("error", "Missing field: preEnrollmentTempId");

    if (!params.answers) return toastMessage("error", "Missing field: answers");
    if (!Array.isArray(params.answers))
      return toastMessage("error", "Answer must be an array");

    const options = {
      method: "POST",
      url: `/requests/answer-security-questions`,
      data: params,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

export const fetchRandomSecurityQuestions = async (tempId?: string) => {
  try {
    const options = {
      method: "GET",
      url: `/requests/${tempId}/security-questions`,
    };

    const { data } = await api(options);

    return typeof data === "object" && Object.keys(data).length > 0
      ? [data]
      : data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};
