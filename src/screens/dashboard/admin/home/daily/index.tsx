import Card from "@/components/card";
import Chart from "@/components/card/chart";
import Header from "@/components/header";
import { LanguageContext } from "@/context/LanguageContext";
import { useContext } from "react";

function DailyRequest({ data }: { data: any }) {
  const { translation } = useContext(LanguageContext);

  const chartFormat = (data: any) => {
    let labels: any = [],
      chartData: any = [];
    data.forEach((item: any) => {
      labels.push(item.date);
      chartData.push(item.total);
    });

    return {
      labels,
      data: chartData,
    };
  };

  return (
    <div data-testid="dailyRequests">
      <Card
        styles={{
          boxShadow: "var(--card-shadow)",
          height: 450,
        }}
        header={
          <Header
            containerStyles={{
              backgroundColor: "transparent",
            }}
            title={translation.daily_requests}
            titleStyles={{
              fontSize: 16,
            }}
          />
        }
      >
        <Chart
          type="bar"
          name={translation.total_daily_request}
          labels={chartFormat(data)?.labels || []}
          chartData={chartFormat(data)?.data || []}
          backgroundColor={"#078ECE"}
          borderColor={"#078ECE"}
          height={360}
        />
      </Card>
    </div>
  );
}

export default DailyRequest;
