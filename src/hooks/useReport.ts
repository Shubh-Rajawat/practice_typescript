import { fetchReports } from "@/api/reports";
import { GETParameters } from "@/types/Report";
import formatSelectData from "@/utils/common/formatSelectData";
import { useState } from "react";

export const useFetchReports = (type?: string) => {
  const [loadingReport, setLoading] = useState(false);
  const [reports, setData] = useState([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchReportsData = async (params?: GETParameters) => {
    setLoading(true);

    try {
      const resData = await fetchReports(params);
      if (resData && resData.data) {
        if (type === "dropdown") {
          const formateData = formatSelectData(
            resData.data.data,
            "center",
            "_id"
          );
          setData(formateData);

          setTotalPages(resData.data.total);
          return;
        }
        setData(resData.data.data);

        setTotalPages(resData.data.total);
      }
    } catch (error) {
      console.error("Failed to fetch reports:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    reports,
    loadingReport,
    fetchReportsData,
    setLoading,
    totalPages,
  };
};
