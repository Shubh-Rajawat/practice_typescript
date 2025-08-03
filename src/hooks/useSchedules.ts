import {
  fetchSchedules,
  fetchScheduleDaily,
  fetchAllSchedules,
  fetchByAppointmentNo,
} from "@/api/schedules";
import { AppointmentType } from "@/types/Appointment";
import { CenterType } from "@/types/Center";
import { RequestType } from "@/types/Request";
import { GETParameters, ScheduleType, TimeSlotType } from "@/types/Schedule";
import formatSelectData from "@/utils/common/formatSelectData";
import { useState } from "react";

export const useFetchSchedulesDaily = (type?: string) => {
  const [loadingDailySchedules, setLoading] = useState(false);
  const [dailySchedules, setData] = useState<ScheduleType[]>([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchScheduleDailyData = async (params?: GETParameters) => {
    setLoading(true);

    try {
      const data = await fetchScheduleDaily(params);

      if (data && data.data) {
        if (type === "dropdown") {
          const formateData = await formatSelectData(data.data, "date", "date");

          setData(formateData);
          setTotalPages(data.total);
          return;
        }
        setData(data.data);

        setTotalPages(data.total);
      }
    } catch (error) {
      console.error("Failed to fetch schedules:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loadingDailySchedules,
    totalPages,
    dailySchedules,
    fetchScheduleDailyData,
    setLoading,
  };
};

export const useFetchSchedules = () => {
  const [loadingSchedules, setLoading] = useState(false);
  const [schedules, setData] = useState<AppointmentType[]>([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchScheduleData = async (params?: GETParameters) => {
    setLoading(true);

    try {
      const data = await fetchSchedules(params);

      if (data && data.data) {
        setData(data.data.data);

        setTotalPages(data.data.total);
      }
    } catch (error) {
      console.error("Failed to fetch schedules:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loadingSchedules,
    totalPages,
    schedules,
    fetchScheduleData,
  };
};

type ScheduleInfo = {
  center: CenterType;
  date: string;
  request: RequestType;
  timeSlot: any;
  _id: string;
  appointmentNo: string;
};

export const useFetchSingleSchedule = () => {
  const [loadingSchedules, setLoading] = useState(false);
  const [schedules, setData] = useState<AppointmentType>();

  const fetchSingleScheduleData = async (params?: GETParameters) => {
    setLoading(true);

    try {
      const data = await fetchSchedules(params);

      if (!data) return {};

      setData(data.data);
    } catch (error) {
      console.error("Failed to fetch single schedule:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loadingSchedules,
    schedules,
    fetchSingleScheduleData,
  };
};

export const useFetchAllSchedules = () => {
  const [loadingSchedules, setLoading] = useState(false);
  const [schedules, setData] = useState<ScheduleInfo[]>();

  const fetchAllScheduleData = async (params?: GETParameters) => {
    setLoading(true);

    try {
      const data = await fetchAllSchedules(params);

      if (!data) return {};

      setData(data.data);
    } catch (error) {
      console.error("Failed to fetch all schedule:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loadingSchedules,
    schedules,
    fetchAllScheduleData,
  };
};

export const useFetchScheduleByAppointmentNumber = () => {
  const [loadingSchedules, setLoading] = useState(false);
  const [schedules, setData] = useState<{
    _id: string;
    timeSlot: TimeSlotType;
    center: CenterType;
    request: RequestType;
    appointmentNo: string;
    date: string;
  }>();

  const fetchScheduleByAppointmentNumber = async (params?: GETParameters) => {
    setLoading(true);

    try {
      const data: any = await fetchByAppointmentNo(params);

      if (!data) return {};

      setData(data.data);
    } catch (error) {
      console.error("Failed to fetch schedule by appointment number:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loadingSchedules,
    schedules,
    fetchScheduleByAppointmentNumber,
  };
};
