import {
  fetchRandomSecurityQuestions,
  fetchSecurityQuestions,
} from "@/api/security-questions";
import { GETParameters } from "@/types/SecurityQuestion";
import formatSelectData from "@/utils/common/formatSelectData";
import { useState } from "react";

export const useFetchSecurityQuestion = (type?: string) => {
  const [loadingQuestions, setLoading] = useState(false);
  const [securityQuestions, setData] = useState([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchSecurityQuestionsData = async (params: GETParameters) => {
    setLoading(true);
    try {
      const data = await fetchSecurityQuestions(params);

      setLoading(false);

      if (data && data.data) {
        if (type === "") {
          let formatRes: any = formatSelectData(data.data, "name", "_id");

          setData(formatRes);
          return;
        }

        setData(data.data);

        setTotalPages(data.total);
      }
    } catch (error) {
      console.error("Failed to fetch security questions:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loadingQuestions,
    securityQuestions,
    fetchSecurityQuestionsData,
    totalPages,
  };
};

export const useFetchRandomSecurityQuestion = (type?: string) => {
  const [loadingQuestions, setLoading] = useState(false);
  const [securityQuestions, setData] = useState<any>([]);

  const fetchSecurityQuestionsData = async (tmpId: string) => {
    setLoading(true);
    try {
      const data = await fetchRandomSecurityQuestions(tmpId);

      setLoading(false);

      if (data) {
        const formatData = formatSelectData(data, "name", "_id");
        setData(formatData);
      }
    } catch (error) {
      console.error("Failed to fetch security questions:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loadingQuestions,
    securityQuestions,
    fetchSecurityQuestionsData,
  };
};
