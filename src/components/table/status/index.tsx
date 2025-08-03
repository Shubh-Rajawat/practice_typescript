import capitalizeText from "@/utils/common/capitalizeText";
import React, { useEffect, useState } from "react";
import { Table as LibTable, Tag, TagGroup } from "rsuite";

const { Cell } = LibTable;

interface StatusCellProps {
  rowData?: any;
  dataKey: string;
}

export const StatusCell: React.FC<StatusCellProps> = ({
  rowData,
  dataKey,
  ...props
}) => {
  const [data, setData] = useState("");

  useEffect(() => {
    setData(capitalizeText(rowData[dataKey]));
  }, [rowData]);

  let color: any;
  if (
    data.toLowerCase() === "active" ||
    data.toLowerCase() === "approved" ||
    data.toLowerCase() === "paid"
  ) {
    color = "green";
  }

  if (
    data.toLowerCase() === "inactive" ||
    data.toLowerCase() === "inactive" ||
    data.toLowerCase() === "failed" ||
    data.toLowerCase() === "rejected"
  ) {
    color = "red";
  }

  if (data.toUpperCase() === "REVIEW_IN_PROGRESS" ||
    data.toUpperCase() === "REQUEST_FOR_ACTION" ||
    data.toUpperCase() === "PENDING_APPROVAL"){
    color = "orange";
  }

  if (data.toUpperCase() === "PENDING_REVIEW"){
    color = "yellow";
  }

  return (
    <Cell {...props} style={{ padding: 8 }}>
      <div style={{ marginTop: 5 }}>
        <TagGroup>
          <Tag color={color}>
            {data ? capitalizeText(data?.replace(/_/g, " ")) : ""}
          </Tag>
        </TagGroup>
      </div>
    </Cell>
  );
};
