import { fetchLogs } from "@/api/appLogs";
import { GETParameters } from "@/types/LogsType";
import formatSelectData from "@/utils/common/formatSelectData";
import { useState } from "react";

export const useFetchAppLogs = (type?: string) => {
  const [loadingLogs, setLoading] = useState(false);
  const [totalPages, setTotal] = useState("");
  const [logs, setData] = useState<any[]>([]);

  const fetchAppLogsData = async (params: GETParameters) => {
    setLoading(true);
    try {
      const data = await fetchLogs(params);

      if (data && data.data) {
        if (type === "dropdown") {
          const formatData = formatSelectData(data.data.data, "name", "_id");
          setData(formatData);

          setLoading(false);

          return;
        }

        setData(data.data.data);

        setTotal(data.data.total);

        setLoading(false);
      }
    } catch (error) {
      console.error("Failed to fetch logs:", error);
    } finally {
      setLoading(false);
    }
  };

  return { loadingLogs, logs, fetchAppLogsData, totalPages };
};
