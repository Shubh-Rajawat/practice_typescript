import toastMessage from "@/utils/common/toastMessage";
import api from "../..";

export const fetchAllSources = async ({
  requestId,
  fields,
}: {
  requestId: string;
  fields: string[];
}) => {
  try {
    const options = {
      method: "GET",
      url: `/citizen-info/all-sources`,
      params: {
        requestId,
        fields,
      },
    };

    return await api(options);
  } catch (error) {
    toastMessage("error", error);
  }
};
