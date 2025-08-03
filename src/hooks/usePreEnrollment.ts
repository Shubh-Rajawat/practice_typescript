import { fetchPreEnrollment } from "@/api/pre-enrolled";
import { GETParameters } from "@/types/Pre-enrollment";
import { useState } from "react";

export const useFetchPreEnrollment = () => {
  const [loadingApproved, setLoading] = useState(false);
  const [approvedData, setData] = useState([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchPreEnrollmentData = async (params?: GETParameters) => {
    setLoading(true);

    try {
      const data = await fetchPreEnrollment(params);

      if (data && data.data) {
        setData(data.data.data);

        setTotalPages(data.data.total);
      }
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch pre enrollment:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    approvedData,
    loadingApproved,
    fetchPreEnrollmentData,
    setLoading,
    totalPages,
  };
};
