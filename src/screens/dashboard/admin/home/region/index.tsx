import Card from "@/components/card";
import Chart from "@/components/card/chart";
import Header from "@/components/header";
import { LanguageContext } from "@/context/LanguageContext";
import { useContext } from "react";

function Region({ data }: { data: any }) {
  const { translation } = useContext(LanguageContext);
  const chartFormat = (data: any) => {
    let labels: any = [],
      chartData: any = [];
    data.forEach((item: any) => {
      labels.push(item.center);
      chartData.push(item.total);
    });

    return {
      labels,
      data: chartData,
    };
  };

  return (
    <Card
      styles={{
        boxShadow: "var(--card-shadow)",
        height: 400,
      }}
      header={
        <Header
          containerStyles={{
            backgroundColor: "transparent",
          }}
          title={translation.request_per_region}
          titleStyles={{
            fontSize: 16,
          }}
        />
      }
    >
      <Chart
        type="line"
        name={translation.region}
        labels={chartFormat(data)?.labels || []}
        chartData={chartFormat(data)?.data || []}
        backgroundColor="rgba(7, 142, 206, 0.1)"
        borderColor="#078ECE"
        height={300}
      />
    </Card>
  );
}

export default Region;
