import toastMessage from "@/utils/common/toastMessage";
import { GETParameters } from "@/types/Pre-enrollment";
import api from "..";

export const fetchPreEnrollment = async (params?: GETParameters) => {
  try {
    const options = {
      method: "GET",
      url: `/requestS`,
      params: {
        ...params,
        status: "APPROVED",
      },
    };

    const { data } = await api(options);

    return {
      data,
      total: data.total,
    };
  } catch (error) {
    toastMessage("error", error);

    throw error;
  }
};
