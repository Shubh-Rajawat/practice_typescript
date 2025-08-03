import React, { useContext } from "react";
import { Stack } from "rsuite";
import { LanguageContext } from "@/context/LanguageContext";
import ProvinceFilter from "@/components/filters/province";
import Filters from "@/components/filters";
import DateFilter from "@/components/filters/date";
import CenterFilter from "@/components/filters/institution";
import useWindowWidth from "@/hooks/useWindowWidth";

export const AnalyticsFilters: React.FC = () => {
  const { translation } = useContext(LanguageContext);


  return (
    <>
      <Filters
        title={translation.analytics}
        sections={[
          <Stack.Item>
            <ProvinceFilter />
          </Stack.Item>,
          <Stack.Item>
            <CenterFilter />
          </Stack.Item>,
          <Stack.Item grow={1} />,
          <Stack.Item>
            <DateFilter />
          </Stack.Item>,
        ]}
      />
    </>
  );
};
