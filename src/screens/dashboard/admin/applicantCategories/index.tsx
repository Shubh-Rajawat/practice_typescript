import { useContext, useEffect } from "react";
import { FilterContext } from "@/context/FilterContext";
import { useFetchApplicantCategories } from "@/hooks/useApplicantCategories";
import List from "./list";

function ApplicantCategories() {
  const { filters } = useContext(FilterContext);

  const { categories, loadingCategories, fetchApplicantCategoriesData } =
    useFetchApplicantCategories();

  const fetchData = () => {
    fetchApplicantCategoriesData({
      offset: filters?.category?.offset || 0,
      limit: filters?.category?.limit || 10,
    });
  };

  useEffect(() => {
    fetchData();
  }, [filters.category]);

  return <List data={categories} loading={loadingCategories} />;
}

export default ApplicantCategories;
