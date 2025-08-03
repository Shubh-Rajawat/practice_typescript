import CardCount from "@/components/card/count";
import React from "react";
import { Stack } from "rsuite";

type DataType = {
  name: string;
  count: number;
  color?: string;
};

type CountsType = {
  loading?: boolean;
  data: DataType[];
};

export const Counts: React.FC<CountsType> = ({ data = [], loading }) => {
  return (
    <Stack wrap spacing={12}>
      {data.map((item, i) => {
        return (
          <Stack.Item grow={1} key={i}>
            <CardCount
              name={item.name}
              count={item.count}
              color={item.color}
              loading={loading}
            />
          </Stack.Item>
        );
      })}
      {/* <Stack.Item grow={1}>
        <CardCount
          name={translation.total_requests}
          count={123}
          color="#078ECE"
          loading={loaderOptions.loadingRequests}
        />
      </Stack.Item>
      <Stack.Item grow={1}>
        <CardCount
          name={translation.processed_within_7}
          count={87}
          color="#008000"
          loading={loaderOptions.loadingRequests}
        />
      </Stack.Item>
      <Stack.Item grow={1}>
        <CardCount
          name={translation.processed_within_15}
          count={64}
          color="#FF6D00"
          loading={loaderOptions.loadingRequests}
        />
      </Stack.Item>
      <Stack.Item grow={1}>
        <CardCount
          name={translation.processed_above_30}
          count={21}
          color="#D10000"
          loading={loaderOptions.loadingRequests}
        />
      </Stack.Item> */}
    </Stack>
  );

  // return (
  //   <div className="row">
  //     <div className="col-md-3">
  //       <CardCount
  //         name={translation.total_requests}
  //         count={123}
  //         color="#078ECE"
  //         loading={loaderOptions.loadingRequests}
  //       />
  //     </div>
  //     <div className="col-md-3">
  //       <CardCount
  //         name={translation.processed_within_7}
  //         count={87}
  //         color="#008000"
  //         loading={loaderOptions.loadingRequests}
  //       />
  //     </div>
  //     <div className="col-md-3">
  //       <CardCount
  //         name={translation.processed_within_15}
  //         count={64}
  //         color="#FF6D00"
  //         loading={loaderOptions.loadingRequests}
  //       />
  //     </div>
  //     <div className="col-md-3">
  //       <CardCount
  //         name={translation.processed_above_30}
  //         count={21}
  //         color="#D10000"
  //         loading={loaderOptions.loadingRequests}
  //       />
  //     </div>
  //   </div>
  // );
};

export default Counts;
