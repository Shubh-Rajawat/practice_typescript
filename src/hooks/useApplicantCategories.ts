import { fetchApplicantCategories } from "@/api/applicant-categories";
import { ApplicantCategoryType } from "@/types/ApplicantCategory";
import { GETParameters } from "@/types/DocumentType";
import formatSelectData from "@/utils/common/formatSelectData";
import { useState } from "react";

export const useFetchApplicantCategories = (type?: string) => {
  const [loadingCategories, setLoading] = useState(false);
  const [categories, setData] = useState<ApplicantCategoryType[]>([]);

  const fetchApplicantCategoriesData = async (params: GETParameters) => {
    setLoading(true);
    try {
      const data = await fetchApplicantCategories(params);

      if (data && data.data) {
        if (type === "dropdown") {
          const formatData = formatSelectData(data.data.data, "name", "_id");
          setData(formatData);

          setLoading(false);

          return;
        }

        setData(data.data.data);

        setData(data.data.data);

        setLoading(false);
      }
    } catch (error) {
      console.error("Failed to fetch applicant categories:", error);
    } finally {
      setLoading(false);
    }
  };

  return { loadingCategories, categories, fetchApplicantCategoriesData };
};
