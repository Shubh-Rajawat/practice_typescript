import { fetchAllSources } from "@/api/citizen/all-sources";
import { useState } from "react";

export const useFetchAllSources = () => {
  const [loadingAllSources, setLoading] = useState(false);
  const [allSourcesData, setData] = useState<any>([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchAllSourcesData = async (params: {
    requestId: string;
    fields: string[];
  }) => {
    setLoading(true);

    try {
      const data = await fetchAllSources(params);
      if (data && data.data) {
        setData(data.data);
      }
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch all sources:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loadingAllSources,
    allSourcesData,
    fetchAllSourcesData,
    setLoading,
    totalPages,
  };
};
