import toastMessage from "@/utils/common/toastMessage";
import { GETParameters } from "@/types/Alert";
import api from "..";
import { customFilter } from "@/utils/common/customFilter";
import { defineAccess } from "@/utils/common/permissions";

export const fetchAlerts = async (params?: GETParameters) => {
  try {
    let { province, center } = params || {};

    //access
    const hasAccess = defineAccess({ action: "view", resource: "alerts" });

    if (!hasAccess) return;

    if (params && params?.offset && params?.offset > 0) {
      params.offset -= 1;
    }

    const options = {
      method: "GET",
      url: `/alerts`,
      params: {
        ...params,
        province: customFilter(province),
        center: customFilter(center),
      },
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
