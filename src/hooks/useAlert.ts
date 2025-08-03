import { fetchAlerts } from "@/api/alerts";
import { GETParameters } from "@/types/Alert";
import { useState } from "react";

export const useFetchAlert = () => {
  const [loadingAlerts, setLoading] = useState(false);
  const [alertsData = [], setData] = useState([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchAlertsData = async (params?: GETParameters) => {
    setLoading(true);

    try {
      const data = await fetchAlerts(params);

      if (data && data.data) {
        setData(data.data.data);

        setTotalPages(data.data.total);
      }
    } catch (error) {
      console.error("Failed to fetch alerts:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    alertsData,
    loadingAlerts,
    fetchAlertsData,
    setLoading,
    totalPages,
  };
};
