import toastMessage from "@/utils/common/toastMessage";
import { GETParameters } from "@/types/Notification";
import api from "..";

export const fetchNotifications = async (params?: GETParameters) => {
  try {
    if (params && params?.offset && params?.offset > 0) {
      params.offset -= 1;
    }

    const options = {
      method: "GET",
      url: `/notifications`,
      params,
    };

    const { data } = await api(options);

    return {
      data,
      total: data.total,
    };
  } catch (error) {
    toastMessage("error", error);
  }
};
