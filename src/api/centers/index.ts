import toastMessage from "@/utils/common/toastMessage";
import { GETParameters } from "@/types/Center";
import api from "..";
import { customFilter } from "@/utils/common/customFilter";

export const fetchCenters = async (params?: GETParameters) => {
  try {
    let url = `/configuration/centers`;
    if (params && params.id) {
      url = `/configuration/centers/${params.id}`;
    }

    if (params && params?.offset && params?.offset > 0) {
      params.offset -= 1;
    }

    const { province, country } = params || {};

    const options = {
      method: "GET",
      url,
      params: {
        ...params,
        province: customFilter(province),
        country: customFilter(country),
      },
    };

    const { data } = await api(options);

    return data._id ? [data] : data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

export const fetchSingleCenter = async (id: string) => {
  try {
    let url = `/configuration/centers/${id}`;
    const options = {
      method: "GET",
      url,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};
