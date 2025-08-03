import Card from "@/components/card";
import Chart from "@/components/card/chart";
import Header from "@/components/header";
import React from "react";
import { Col } from "rsuite";

type ChartContainer = {
  type: string;
  name?: string;
  title?: string;
  labels: string[];
  data: number[];
  backgroundColor?: string;
  borderColor?: string;
  colOptions?: {
    xs: number;
    sm: number;
    md: number;
  };
};

const ChartContainer: React.FC<ChartContainer> = ({
  title,
  name,
  labels,
  data,
  backgroundColor,
  borderColor,
  colOptions,
  type,
}) => {
  return (
    <Col
      xs={colOptions?.xs || 24}
      sm={colOptions?.xs || 24}
      md={colOptions?.md || 24}
    >
      <Card
        styles={{
          marginBottom: 16,
          backgroundColor: "var(--rs-primary-5)",
          boxShadow: "var(--card-shadow)",
        }}
        header={
          <Header
            title={title || ""}
            titleStyles={{
              fontSize: 16,
            }}
          />
        }
      >
        <Chart
          type={type || "line"}
          name={name || ""}
          labels={labels}
          chartData={data}
          backgroundColor={backgroundColor || "rgba(7, 142, 206, 0.1)"}
          borderColor={borderColor || "#078ECE"}
          height={300}
        />
      </Card>
    </Col>
  );
};

export default ChartContainer;
