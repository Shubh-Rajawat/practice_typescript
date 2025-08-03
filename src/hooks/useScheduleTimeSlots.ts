import { fetchScheduleTimeSlots } from "@/api/schedules/schedule-timeslots";
import { GETTimeSlotsParameters } from "@/types/Schedule";
import formatSelectData from "@/utils/common/formatSelectData";
import { useState } from "react";

export const useFetchScheduleTimeSlots = (type?: string) => {
  const [loadingTimeSlots, setLoading] = useState(false);
  const [timeSlots, setData] = useState([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchScheduleTimeSlotsData = async (params: GETTimeSlotsParameters) => {
    setLoading(true);

    try {
      const data = await fetchScheduleTimeSlots(params);

      if (data && data.data) {
        setTotalPages(data.total);
        if (type === "dropdown") {
          const formateData = formatSelectData(data.data, "name", "_id");
          setData(formateData);
          return;
        }

        setData(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch times slots:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loadingTimeSlots,
    fetchScheduleTimeSlotsData,
    timeSlots,
    setLoading,
    totalPages,
  } as const;
};
