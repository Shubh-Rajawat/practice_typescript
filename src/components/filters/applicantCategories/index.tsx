import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import Checkbox from "@/components/checkbox";
import DropdownButton from "@/components/button/dropdownButton";
import { Text } from "rsuite";
import { FilterContext } from "@/context/FilterContext";
import Loading from "@/components/loader";
import RadioGroup from "@/components/radio/group";
import { useFetchApplicantCategories } from "@/hooks/useApplicantCategories";
import { ApplicantCategoryType } from "@/types/ApplicantCategory";
import Radio from "@/components/radio";

const ApplicantCategoryFilter = () => {
  const { categories, loadingCategories, fetchApplicantCategoriesData } =
    useFetchApplicantCategories("dropdown");
  const { setFilters, filters } = useContext(FilterContext);

  const fetchData = async () => {
    fetchApplicantCategoriesData({ offset: 0, limit: 10 });
  };

  useEffect(() => {
    if (!filters?.documentType?.category && categories.length > 0) {
      setFilters((prev: any) => ({
        ...prev,
        documentType: {
          ...prev.documentType,
          category: categories[0]._id,
        },
      }));
    }

    fetchData();
  }, []);

  return (
    <div>
      {loadingCategories ? (
        <center>
          <Loading />
        </center>
      ) : (
        <>
          <RadioGroup
            onChange={(category) =>
              setFilters((prev: any) => ({
                ...prev,
                documentType: {
                  ...prev.documentType,
                  category,
                },
              }))
            }
            value={filters?.documentType?.category}
            loading={loadingCategories}
            testId="category"
            data-testid="category"
            inline={categories.length === 2}
          >
            {categories.map((el: ApplicantCategoryType, i) => {
              return (
                <Radio
                  name={el.name}
                  value={el.value}
                  key={i}
                  label={el.name}
                />
              );
            })}
          </RadioGroup>
        </>
      )}
    </div>
  );
};

export default ApplicantCategoryFilter;
