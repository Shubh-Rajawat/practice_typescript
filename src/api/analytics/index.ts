import toastMessage from "@/utils/common/toastMessage";
import { GETParameters } from "@/types/Analytics";
import api from "..";
import { customFilter } from "@/utils/common/customFilter";
import { getStorage } from "@/utils/storage";
import { analyticsData } from "@/constants/dummy/dashboard";

export const fetchSummaryAnalytics = async (params?: GETParameters) => {
  try {
    let { center } = params || {};
    const { account } = await getStorage();

    //filter out the request by only assigned center
    if (account && account.center && account.center._id) {
      center = account.center._id;
    }

    const options = {
      method: "GET",
      url: `/analytics/summary`,
      params: {
        ...params,
        center: customFilter(center),
      },
    };

    console.log(options);

    return await api(options);
  } catch (error) {
    toastMessage("error", error);
  }
};

export const fetchGeneralAnalytics = async (params?: GETParameters) => {
  try {
    // let { center, province } = params || {};

    // const { account } = await getStorage();

    // //filter out the request by only assigned center
    // if (account && account.center && account.center._id) {
    //   center = account.center._id;
    // }

    // const options = {
    //   method: "GET",
    //   url: `/reports/dashboard`,
    //   params: {
    //     ...params,
    //     center: customFilter(center),
    //     province: customFilter(province),
    //   },
    // };

    // const data = await api(options);

    return {
      data: analyticsData,
    };
  } catch (error) {
    toastMessage("error", error);
  }
};
