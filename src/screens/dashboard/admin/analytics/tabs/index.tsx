import { useContext, useEffect, useState } from "react";
import { Grid, Row } from "rsuite";
import { LanguageContext } from "@/context/LanguageContext";
import ChartContainer from "../charts";
import Loading from "@/components/loader";
import CustomTabs from "@/components/tabs";
import { FilterContext } from "@/context/FilterContext";

const ChartContent = ({ loading, data }: { loading: boolean; data: any }) => {
  const chartFormat = ({
    name,
    data,
    backgroundColor,
    borderColor,
    colOptions,
    type,
  }: {
    name: string;
    data: any;
    backgroundColor: string;
    borderColor: string;
    colOptions: any;
    type: string;
  }) => {
    let labels: any = [],
      chartData: any = [];
    data.forEach((item: any) => {
      labels.push(
        name === "center"
          ? item.center
          : name == "gender"
          ? item.name
          : item.date
      );
      chartData.push(item.total);
    });

    return {
      name,
      labels,
      data: chartData,
      backgroundColor,
      borderColor,
      colOptions,
      type,
    };
  };

  return (
    <Grid fluid>
      <Row style={{ marginBottom: 16 }}>
        {loading ? (
          <div
            style={{
              position: "relative",
              minHeight: "3rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Loading isFullScreen />
          </div>
        ) : (
          <>
            {Array.isArray(data) &&
              data.map((el: any, i: number) => {
                return (
                  <ChartContainer
                    key={i}
                    {...chartFormat(el)}
                    title={el.title}
                  />
                );
              })}
          </>
        )}
      </Row>
    </Grid>
  );
};

export const AnalyticsTabs = ({
  loading,
  data,
  getActiveTab,
}: {
  loading: boolean;
  data: any;
  getActiveTab?: (e: any) => void;
}) => {
  const { translation } = useContext(LanguageContext);
  const { setFilters } = useContext(FilterContext);

  const tabs = [
    {
      id: undefined,
      name: translation.all,
    },
    {
      id: "PENDING_REVIEW",
      name: translation.pending,
    },
    {
      id: "APPROVED",
      name: translation.approved,
    },
    {
      id: "REJECTED",
      name: translation.rejected,
    },
  ];

  const [selectedTab, setSelectedTab] = useState(tabs[0]);

  const getTab = (tab: any) => {
    let sTab: any = {};

    tabs.forEach((el) => {
      if (el?.name && el?.name?.toLowerCase() === tab) {
        sTab = el;
      }
    });
    setSelectedTab(sTab);

    getActiveTab && getActiveTab(sTab.id);
  };

  useEffect(() => {
    console.log("selectedTab", selectedTab);
    setFilters((prev: any) => ({
      ...prev,
      status: selectedTab?.id,
    }));
  }, [selectedTab]);

  return (
    <>
      <div style={{ marginBottom: 16, marginTop: 16 }}>
        <CustomTabs
          getTab={getTab}
          options={[
            {
              title: translation.all,
              data: (
                <ChartContent
                  loading={loading}
                  data={[
                    {
                      title: translation.daily_requests,
                      data: data?.dailyRequests || [],
                      type: "line",
                      name: "daily",
                      backgroundColor: "rgba(7, 142, 206, 0.1)",
                      borderColor: "#078ECE",
                      colOptions: {
                        xs: 24,
                        sm: 24,
                        md: 12,
                      },
                    },
                    {
                      title: translation.monthly_requests,
                      data: data?.dailyRequests || [],
                      type: "line",
                      name: "monthly",
                      backgroundColor: "rgba(7, 142, 206, 0.1)",
                      borderColor: "#078ECE",
                      colOptions: {
                        xs: 24,
                        sm: 24,
                        md: 12,
                      },
                    },
                    {
                      title: translation.requests_per_Gender,
                      data: [
                        { name: translation.male, total: data.totalMale },
                        { name: translation.female, total: data.totalFemale },
                      ],
                      type: "doughnut",
                      name: "gender",
                      backgroundColor: ["#078ECE", "#FF6D00"],
                      borderColor: ["#078ECE", "#FF6D00"],
                      colOptions: {
                        xs: 24,
                        sm: 24,
                        md: 8,
                      },
                    },
                    {
                      title: translation.request_per_region,
                      data: data?.centerRequests || [],
                      type: "line",
                      name: "center",
                      backgroundColor: "rgba(7, 142, 206, 0.1)",
                      borderColor: "#078ECE",
                      colOptions: {
                        xs: 24,
                        sm: 24,
                        md: 12,
                      },
                    },
                  ]}
                />
              ),
            },
            {
              title: translation.pending,
              data: (
                <ChartContent
                  loading={loading}
                  data={[
                    {
                      title: translation.daily_requests,
                      data: data?.dailyRequests || [],
                      type: "line",
                      name: "daily",
                      backgroundColor: "rgba(7, 142, 206, 0.1)",
                      borderColor: "#078ECE",
                      colOptions: {
                        xs: 24,
                        sm: 24,
                        md: 12,
                      },
                    },
                    {
                      title: translation.monthly_requests,
                      data: data?.dailyRequests || [],
                      type: "line",
                      name: "monthly",
                      backgroundColor: "rgba(7, 142, 206, 0.1)",
                      borderColor: "#078ECE",
                      colOptions: {
                        xs: 24,
                        sm: 24,
                        md: 12,
                      },
                    },
                    {
                      title: translation.requests_per_Gender,
                      data: [
                        { name: translation.male, total: data.totalMale },
                        { name: translation.female, total: data.totalFemale },
                      ],
                      type: "doughnut",
                      name: "gender",
                      backgroundColor: ["#078ECE", "#FF6D00"],
                      borderColor: ["#078ECE", "#FF6D00"],
                      colOptions: {
                        xs: 24,
                        sm: 24,
                        md: 8,
                      },
                    },
                    {
                      title: translation.request_per_region,
                      data: data?.centerRequests || [],
                      type: "line",
                      name: "center",
                      backgroundColor: "rgba(7, 142, 206, 0.1)",
                      borderColor: "#078ECE",
                      colOptions: {
                        xs: 24,
                        sm: 24,
                        md: 12,
                      },
                    },
                  ]}
                />
              ),
            },
            {
              title: translation.approved,
              data: (
                <ChartContent
                  loading={loading}
                  data={[
                    {
                      title: translation.daily_requests,
                      data: data?.dailyRequests || [],
                      type: "line",
                      name: "daily",
                      backgroundColor: "rgba(7, 142, 206, 0.1)",
                      borderColor: "#078ECE",
                      colOptions: {
                        xs: 24,
                        sm: 24,
                        md: 12,
                      },
                    },
                    {
                      title: translation.monthly_requests,
                      data: data?.dailyRequests || [],
                      type: "line",
                      name: "monthly",
                      backgroundColor: "rgba(7, 142, 206, 0.1)",
                      borderColor: "#078ECE",
                      colOptions: {
                        xs: 24,
                        sm: 24,
                        md: 12,
                      },
                    },
                    {
                      title: translation.requests_per_Gender,
                      data: [
                        { name: translation.male, total: data.totalMale },
                        { name: translation.female, total: data.totalFemale },
                      ],
                      type: "doughnut",
                      name: "gender",
                      backgroundColor: ["#078ECE", "#FF6D00"],
                      borderColor: ["#078ECE", "#FF6D00"],
                      colOptions: {
                        xs: 24,
                        sm: 24,
                        md: 8,
                      },
                    },
                    {
                      title: translation.request_per_region,
                      data: data?.centerRequests || [],
                      type: "line",
                      name: "center",
                      backgroundColor: "rgba(7, 142, 206, 0.1)",
                      borderColor: "#078ECE",
                      colOptions: {
                        xs: 24,
                        sm: 24,
                        md: 12,
                      },
                    },
                  ]}
                />
              ),
            },
          ]}
        />
      </div>
    </>
  );
};

export default AnalyticsTabs;
