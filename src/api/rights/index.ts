import toastMessage from "@/utils/common/toastMessage";
import { GETParameters } from "@/types/AccessRight";
import api from "..";

export const fetchAccessRights = async (params?: GETParameters) => {
  try {
    let url = `/permissions`;

    if (params && params?.offset && params?.offset > 0) {
      params.offset -= 1;
    }

    if (params && params.id) {
      url = `/permissions/${params.id}`;
    }
    const options = {
      method: "GET",
      url,
      params,
    };

    const data = await api(options);

    return data.data;
  } catch (error) {
    toastMessage("error", error);
  }
};
