import { Table as LibTable } from "rsuite";
import Button from "@/components/button";

const { Cell } = LibTable;

const ButtonCell = ({
  onClick,
  rowData,
  dataKey,
  icon,
  buttonText,
  appearance,
  selectedId,
  ...props
}: {
  onClick: (value: any, type?: string) => void;
  rowData?: any;
  dataKey: string;
  icon?: string;
  buttonText?: string;
  appearance?: "link" | "subtle" | "default" | "primary" | "danger" | "warning" | "success" | "ghost" | undefined;
  selectedId?: string;
}) => {
  return (
    <Cell {...props}>
      <Button
        styles={{ marginTop: -5 }}
        startIcon={icon}
        appearance={appearance || "subtle"}
        size="sm"
        onClick={() => onClick(rowData)}
        text={buttonText || ""}
      />
    </Cell>
  );
};

export default ButtonCell;
