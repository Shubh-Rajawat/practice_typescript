import toastMessage from "@/utils/common/toastMessage";
import { GETParameters } from "@/types/Appointment";
import api from "..";

const APPOINTMENTS_BASE_URL = "/appointments";

export const fetchAppointments = async (params?: GETParameters) => {
  try {
    let url = APPOINTMENTS_BASE_URL;
    if (params && params.notaryId){
      url = `${APPOINTMENTS_BASE_URL}/${params.notaryId}`;
    }
    const options = {
      method: "GET",
      url,
      params: {
        ...params,
      },
    };
    const { data } = await api(options);
    return data._id ? [data] : data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

export const fetchSingleAppointment = async (id: string) => {
  try {
    const url = `${APPOINTMENTS_BASE_URL.replace(/\/appointments$/, '')}/appointment/${id}`;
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

export const fetchAppointmentsByNotaryId = async (notaryId?: string) => {
  try {
    const url = APPOINTMENTS_BASE_URL+`/q/notary/${notaryId}`;
    const options = {
      method: "GET",
      url,
    };
    console.log("Options", options)
    const { data } = await api(options);
    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
}
