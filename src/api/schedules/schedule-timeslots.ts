import toastMessage from "@/utils/common/toastMessage";
import api from "..";
import { customFilter } from "@/utils/common/customFilter";

export const fetchScheduleTimeSlots = async (params: {
  center?: string[] | undefined;
  limit: number;
  offset: number;
}) => {
  try {
    const { center } = params || {};

    const options = {
      method: "GET",
      url: `/configuration/schedule-timeslots`,
      params: {
        ...params,
        province: customFilter(center),
      },
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

export const createScheduleTimeSlots = async (params: {
  centerId: string;
  time: string;
  name: string;
}) => {
  try {
    const options = {
      method: "POST",
      url: `/configuration/schedule-timeslots`,
      params,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};
