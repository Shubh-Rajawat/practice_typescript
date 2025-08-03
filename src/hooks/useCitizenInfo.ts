import {
  fetchCitizenAllInfo,
  fetchCitizenInfo,
} from "@/api/citizen/citizen-info";
import { InfoCardType } from "@/types/InfoCard";
import { useState } from "react";

export const useFetchCitizenAllData = (documentNumber?: string) => {
  const [loadingCitizenInfo, setLoading] = useState(false);
  const [citizenData, setData] = useState<any[]>([]);

  const fetchCitizen = async () => {
    setLoading(true);
    try {
      if (!documentNumber) return;
      const data = await fetchCitizenAllInfo(documentNumber);

      if (data && data.data) {
        setData(data.data || []);
      }

      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch citizen info:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loadingCitizenInfo,
    fetchCitizen,
    citizenData,
    setData,
  };
};

export const useFetchCitizenInfo = () => {
  const [loadingCitizenInfo, setLoading] = useState(false);
  const [citizenData, setData] = useState<InfoCardType>();

  const fetchCitizen = async (params: {
    documentType: string;
    identifier: string;
  }) => {
    setLoading(true);
    try {
      const data = await fetchCitizenInfo(params);

      setData(data);

      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch citizen info:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loadingCitizenInfo,
    fetchCitizen,
    citizenData,
    setData,
  };
};
