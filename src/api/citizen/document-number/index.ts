import toastMessage from "@/utils/common/toastMessage";
import api from "../..";

//for adults
export const fetchApplicantByDocumentNumber = async (
  documentNumber: string
) => {
  try {
    const options = {
      method: "GET",
      url: `/citizen-info/nida/nid/${documentNumber}`,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    // toastMessage("error", error);

    throw error;
  }
};
