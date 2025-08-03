import Empty from "@/components/empty";
import Loading from "@/components/loader";
import { LanguageContext } from "@/context/LanguageContext";
import { ChartType } from "@/types/Chart";
import React, { useContext, useEffect, useState } from "react";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import type { ChartData, ChartOptions } from "chart.js";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend
);

const Chart: React.FC<ChartType> = ({
  labels = [],
  loading,
  backgroundColor,
  borderColor,
  chartData = [],
  type,
  height,
}) => {
  // Type-safe ChartData
  const [data, setData] = useState<ChartData<any>>({
    labels: [],
    datasets: [],
  });
  const { translation } = useContext(LanguageContext);

  // Type-safe options for Bar/Line
  const options: ChartOptions<any> = {
    maintainAspectRatio: false,
    animation: false,
    scales: {
      y: {
        beginAtZero: true,
        min: 0,
      },
    },
  };

  // Type-safe options for Doughnut
  const doughnutOptions: ChartOptions<"doughnut"> = {
    plugins: {
      legend: {
        position: "bottom",
        display: true,
        labels: {
          usePointStyle: true,
          boxWidth: 6,
        },
      },
    },
    maintainAspectRatio: true,
    responsive: true,
  };

  useEffect(() => {
    setData({
      labels,
      datasets: [
        {
          label: "",
          data: chartData,
          borderRadius: 15,
          backgroundColor,
          borderColor,
          barPercentage: 0.2,
        },
      ],
    });
  }, []);

  return (
    <div>
      {loading ? (
        <Loading />
      ) : labels?.length > 0 ? (
        type === "doughnut" ? (
          <Doughnut data={data} options={doughnutOptions} />
        ) : type === "bar" ? (
          <Bar data={data} options={options} height={height} />
        ) : (
          <Line data={data} options={options} height={height} />
        )
      ) : (
        <Empty title={translation.no_data} />
      )}
    </div>
  );
};

export default Chart;
