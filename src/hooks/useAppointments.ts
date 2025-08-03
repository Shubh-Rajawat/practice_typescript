import { fetchAppointments, fetchAppointmentsByNotaryId, fetchSingleAppointment } from "@/api/appointments";
import { GETParameters } from "@/types/Appointment";
import formatSelectData from "@/utils/common/formatSelectData";
import { useState } from "react";

export const useFetchAppointments = (type?: string) => {
  const [loadingAppointments, setLoading] = useState(false);
  const [appointments = [], setAppointments] = useState([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchAppointmentsData = async (params?: GETParameters) => {
    setLoading(true);
    try {
      const data = await fetchAppointments(params);

      if (data && data.data) {
        if (type === "dropdown") {
          const formatData = formatSelectData(data.data, "name", "_id");

          setAppointments(formatData);
          setLoading(false);

          return;
        }
        setAppointments(data.data);
        setTotalPages(data.total);
        setLoading(false);

        return;
      }

      setAppointments(data);
    } catch (error) {
      console.error("Failed to fetch appointments:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    appointments,
    loadingAppointments,
    fetchAppointmentsData,
    setLoading,
    totalPages,
  };
};

export const useFetchSingleAppointment = (type?: string) => {
  const [loadingAppointment, setLoading] = useState(false);
  const [appointment = {}, setAppointment] = useState({});

  const fetchAppointmentData = async (id: string) => {
    setLoading(true);
    try {
      const data = await fetchSingleAppointment(id);

      if (data) {
        if (type === "dropdown") {
          const formatData = formatSelectData([data], "name", "_id");

          setAppointment(formatData);
          setLoading(false);

          return;
        }
        setAppointment(data);
        setLoading(false);
      }
    } catch (error) {
      console.error("Failed to fetch single appointment:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    appointment,
    loadingAppointment,
    fetchAppointmentData,
    setLoading,
  };
};


export const useFetchNotaryAppointments = (type?: string) => {
  const [loadingAppointments, setLoading] = useState(false);
  const [appointments, setAppointments] = useState([]);

  const getAppointmentsData = async(notaryId?: string) => {
    setLoading(true);
    try {
      const data = await fetchAppointmentsByNotaryId(notaryId);

      if (data) {
        if (type === "dropdown") {
          const formatData = formatSelectData([data], "name", "_id");

          setAppointments(formatData);
          setLoading(false);

          return;
        }

        setAppointments(data);
        setLoading(false);
      }
    } catch (error) {
      console.log("Failed to get notary appointments: ", error);
    } finally {
      setLoading(false);
    }
  }
    return {
      appointments,
      loadingAppointments,
      getAppointmentsData
    }
}