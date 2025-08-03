import { fetchGeneralAnalytics, fetchSummaryAnalytics } from "@/api/analytics";
import { AnalyticsType, GETParameters } from "@/types/Analytics";
import { useState } from "react";

export const useFetchAnalyticsSummary = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<{
    pending_requests: any;
    verified_identities: any;
    rejected_identities: any;
    daily_requests: any;
    requests_per_region: any;
  } | null>();

  const fetchAnalyticsSummaryData = async (params?: GETParameters) => {
    setLoading(true);

    try {
      const resData = await fetchSummaryAnalytics(params);
      if (resData && resData.data) {
        setData(resData.data);
      }
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch analytics summary:", error);
    } finally {
      setLoading(false);
    }
  };

  return [data, loading, fetchAnalyticsSummaryData, setLoading] as const;
};

export const useFetchGeneralAnalytics = () => {
  const [loadingAnalytics, setLoading] = useState(false);
  const [analyticsData, setData] = useState<
    | {
        total: 0;
        processedWithIn7days: 0;
        processedWithIn15days: 0;
        processedWithIn30days: 0;
        totalMale: 0;
        totalFemale: 0;
        dailyRequests: [];
        monthlyRequests: [];
        centerRequests: [];
      }
    | AnalyticsType
  >();

  const fetchGeneralAnalyticsData = async (params?: GETParameters) => {
    setLoading(true);

    try {
      const response = await fetchGeneralAnalytics(params);
      if (response && response.data) {
        setData(response.data);
      }
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch general analytics:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    analyticsData,
    loadingAnalytics,
    fetchGeneralAnalyticsData,
    setLoading,
  };
};
