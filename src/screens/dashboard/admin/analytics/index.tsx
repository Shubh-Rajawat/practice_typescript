import { useContext } from "react";
import Counts from "./counts";
import { LanguageContext } from "@/context/LanguageContext";
import { AnalyticsTabs } from "./tabs";
import { AnalyticsFilters } from "./filters";
import { FilterContext } from "@/context/FilterContext";
import { FaChartBar } from "react-icons/fa";

// Dummy analytics data
const dummyAnalyticsData = {
  total: 2890,
  processedWithIn7days: 1200,
  processedWithIn15days: 900,
  processedWithIn30days: 500,
  dailyRequests: [
    { date: "2024-06-01", total: 100 },
    { date: "2024-06-02", total: 120 },
    { date: "2024-06-03", total: 140 },
    { date: "2024-06-04", total: 110 },
    { date: "2024-06-05", total: 130 },
  ],
  centerRequests: [
    { center: "Kigali", total: 800 },
    { center: "Huye", total: 400 },
    { center: "Musanze", total: 300 },
  ],
  totalMale: 1700,
  totalFemale: 1190,
};

export const Analytics = () => {
  const { translation } = useContext(LanguageContext);
  const { filters = {} } = useContext(FilterContext);
  const analyticsData = dummyAnalyticsData;
  const loadingAnalytics = false;

  return (
    <div style={{ padding: '32px 0', background: '#f6f8fa', minHeight: '100vh' }}>
      {/* Static/Dummy Info Section */}
      {/* Page Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        marginBottom: 32,
        padding: '24px 32px',
        background: 'linear-gradient(135deg, #0D47A1 0%, #0fa8e8 100%)',
        borderRadius: 18,
        color: '#fff',
        boxShadow: '0 4px 24px rgba(80,80,160,0.08)',
      }}>
        <FaChartBar size={48} style={{ opacity: 0.9 }} />
        <div>
          <h1 style={{ color:"#fff", margin: 0, fontWeight: 700, fontSize: 32, letterSpacing: 1 }}>{translation.analytics_dashboard || 'Analytics Dashboard'}</h1>
          <div style={{ fontSize: 18, opacity: 0.95 }}>{translation.analytics_dashboard_subtitle || 'See your platform performance at a glance'}</div>
        </div>
      </div>

      {/* Filters */}
      <div style={{ marginBottom: 24 }}>
        <AnalyticsFilters />
      </div>

      {/* Summary Counts as Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: 24,
        marginBottom: 40,
      }}>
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
      </div>

      {/* Section Divider */}
      <div style={{ height: 2, background: '#0D47A1', borderRadius: 2, margin: '32px 0 24px 0' }} />

      {/* Analytics Tabs (Charts) */}
      <div style={{
        background: '#fff',
        borderRadius: 18,
        boxShadow: '0 4px 24px rgba(80,80,160,0.08)',
        padding: 32,
        marginBottom: 32,
      }}>
        <AnalyticsTabs
          data={analyticsData ? analyticsData : {}}
          loading={loadingAnalytics}
        />
      </div>
    </div>
  );
};

export default Analytics;
