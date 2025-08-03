import { fetchNotifications } from "@/api/notifications";
import { GETParameters } from "@/types/Notification";
import { useState } from "react";

export const useFetchNotifications = () => {
  const [loadingNotifications, setLoading] = useState(false);
  const [notificationData, setData] = useState([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchNotificationsData = async (params: GETParameters) => {
    setLoading(true);
    try {
      const data = await fetchNotifications(params);

      if (data && data.data) {
        setData(data.data.data);
        setTotalPages(data.total);
        setLoading(false);
      }
    } catch (error) {
      console.error("Failed to fetch notifications:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loadingNotifications,
    notificationData,
    fetchNotificationsData,
    totalPages,
  };
};
