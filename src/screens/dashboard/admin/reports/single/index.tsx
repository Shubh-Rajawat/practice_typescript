import { LanguageContext } from "@/context/LanguageContext";
import { useContext, useEffect, useState } from "react";
import { Tabs } from "rsuite";
import { useParams } from "react-router-dom";
import Requests from "../../requests";
import { AnalyticsFilters } from "../../analytics/filters";
import Counts from "../../analytics/counts";
import AnalyticsTabs from "../../analytics/tabs";
import CenterInfo from "./center";
import { useFetchCenters, useFetchSingleCenter } from "@/hooks/useCenters";
import { FilterContext } from "@/context/FilterContext";
import { useFetchGeneralAnalytics } from "@/hooks/useAnalytics";

function SingleReport() {
  const { id } = useParams<{ id: string }>();
  const { translation } = useContext(LanguageContext);
  const { filters } = useContext(FilterContext);
  const [activeTab, setTab] = useState("all");

  const { loadingCenter, center, fetchCenterData } = useFetchSingleCenter();
  const { analyticsData, loadingAnalytics, fetchGeneralAnalyticsData } =
    useFetchGeneralAnalytics();

  useEffect(() => {
    if (id) {
      fetchGeneralAnalyticsData({
        startDate: filters.startDate,
        endDate: filters.endDate,
        province: filters?.province?.map((el: any) => el.value),
        center: [id],
        status:
          (!activeTab || activeTab !== "") && activeTab !== "all"
            ? activeTab
            : undefined,
      });
    }
  }, [filters, id, activeTab]);

  useEffect(() => {
    if (id) {
      fetchCenterData(id);
    }
  }, [id, activeTab]);

  return (
    <div>
      <CenterInfo data={center} />
      <div style={{ height: "1rem" }} />
      <AnalyticsFilters />
      <Counts
        loading={loadingAnalytics}
        data={[
          {
            name: translation.total_requests,
            count: analyticsData?.total || 0,
            color: "#078ECE",
          },
          {
            name: translation.processed_within_7,
            count: analyticsData?.processedWithIn7days || 0,
            color: "#008000",
          },
          {
            name: translation.processed_within_15,
            count: analyticsData?.processedWithIn15days || 0,
            color: "#FF6D00",
          },
          {
            name: translation.processed_above_30,
            count: analyticsData?.processedWithIn30days || 0,
            color: "#D10000",
          },
        ]}
      />
      <AnalyticsTabs
        loading={loadingAnalytics}
        data={analyticsData ? analyticsData : {}}
        getActiveTab={(tab: string) => setTab(tab)}
      />
    </div>
  );
}

export default SingleReport;
