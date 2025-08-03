import toastMessage from "@/utils/common/toastMessage";
import { BookSchedule, GETParameters } from "@/types/Schedule";
import api from "..";
import moment from "moment";
import { customFilter } from "@/utils/common/customFilter";
import { defineAccess } from "@/utils/common/permissions";
import { getStorage } from "@/utils/storage";

export const fetchScheduleDaily = async (params?: GETParameters) => {
  try {
    //access
    const hasAccess = defineAccess({ action: "view", resource: "appointments" });

    if (!hasAccess) return;

    //filter out the request by only assigned center
    const { account } = await getStorage();

    let { center } = params || {};

    if (account && account.center && account.center._id) {
      center = account.center._id;
    }

    const options = {
      method: "GET",
      url: `/schedules/daily`,
      params: {
        ...params,
        center: customFilter(center),
      },
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

export const fetchSchedules = async (params?: GETParameters) => {
  try {
    let url = `/schedules`;

    if (params && params.id) {
      url += `/${params?.id}`;

      delete params.id;
    }

    const { center } = params || {};

    if (params && params?.offset && params?.offset > 0) {
      params.offset -= 1;
    }

    const options = {
      method: "GET",
      url,
      params: {
        ...params,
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

export const fetchAllSchedules = async (params?: GETParameters) => {
  try {
    let url = `/schedules/all`;

    if (params && params.id) {
      url += `/${params?.id}`;

      delete params.id;
    }
    const options = {
      method: "GET",
      url,
      params,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage("error", error);
  }
};

export const bookAppointment = async (params?: BookSchedule) => {
  try {
    const options = {
      method: "POST",
      url: `/schedules`,
      data: params,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

export const updateAppointment = async (params?: BookSchedule) => {
  try {
    if (!params) return;
    const options = {
      method: "PATCH",
      url: `/schedules/${params.scheduleId}`,
      data: params,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

export const searchAppointment = async (params?: BookSchedule) => {
  try {
    const options = {
      method: "POST",
      url: `/schedules`,
      params,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

export const fetchByAppointmentNo = async (params?: GETParameters) => {
  try {
    let url = `/schedules/appointment/${params?.appointmentNo}`;
    const options = {
      method: "GET",
      url,
    };

    const { data } = await api(options);

    return data ? [data] : [];
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};
