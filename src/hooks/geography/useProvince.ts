import { fetchProvinces } from "@/api/geography/province";
import { ProvinceGETParameters, ProvinceTypes } from "@/types/geography";
import formatSelectData from "@/utils/common/formatSelectData";
import { useState } from "react";

export const useFetchProvinces = (type?: string, valueName = "_id") => {
  const [loadingProvinces, setLoading] = useState(false);
  const [provinces = [], setData] = useState<ProvinceTypes[]>([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchProvincesData = async (params?: ProvinceGETParameters) => {
    setLoading(true);

    try {
      const data = await fetchProvinces(params);

      if (data && data.data) {
        if (type === "dropdown") {
          const formatData = formatSelectData(
            data.data.data,
            "name",
            valueName
          );

          setData(formatData);
          setLoading(false);

          return;
        }

        setData(data.data.data);

        setTotalPages(data.data.total);
      }
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch provinces:", error);

      setLoading(false);
    }
  };

  return {
    provinces,
    loadingProvinces,
    fetchProvincesData,
    setLoading,
    totalPages,
  };
};
