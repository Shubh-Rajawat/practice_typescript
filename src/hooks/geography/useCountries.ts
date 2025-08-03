import { fetchCountries } from "@/api/geography/countries";
import { GETParameters } from "@/types/Account";
import { CountryTypes } from "@/types/geography";
import formatSelectData from "@/utils/common/formatSelectData";
import { useState } from "react";

export const useFetchCountries = (type?: string) => {
  const [loadingCountries, setLoading] = useState(false);
  const [countries = [], setData] = useState<CountryTypes[]>([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchCountriesData = async (params?: GETParameters) => {
    setLoading(true);

    try {
      const data = await fetchCountries(params);

      if (data && data.data) {
        if (type === "dropdown") {
          const formatData = formatSelectData(data.data.data, "name", "_id");

          setData(formatData);
          setLoading(false);

          return;
        }

        setData(data.data.data);

        setTotalPages(data.data.total);
      }
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch countries:", error);

      setLoading(false);
    }
  };

  return {
    countries,
    loadingCountries,
    fetchCountriesData,
    setLoading,
    totalPages,
  };
};
