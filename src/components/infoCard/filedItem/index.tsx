import Checkbox from "@/components/checkbox";
import { WithTooltip } from "@/components/withTooltip";
import { Text } from "rsuite";

export const FieldItem = ({
  title,
  value,
  fieldName,
  handleCheckbox,
  selectedInformation,
  isDefault,
  removeEmpty,
  disabled,
  redFlagsInfo,
  prevInfo,
}: {
  title: string;
  value?: string;
  fieldName: string;
  selectedInformation?: string[];
  handleCheckbox?: (name: string, value?: string) => void;
  isDefault?: boolean;
  removeEmpty?: boolean;
  disabled?: boolean;
  redFlagsInfo?: string[];
  prevInfo?: string;
}) => {
  if (removeEmpty && !value) return;
  const checked =
    (Array.isArray(selectedInformation) &&
      (selectedInformation.includes(fieldName) ||
        selectedInformation.some(
          (el: any) =>
            typeof el === "object" &&
            el.field === fieldName &&
            el.value === value
        ))) ||
    false;

  return (
    <div className="item">
      {isDefault && (
        <div style={{ opacity: disabled && isDefault ? 0.5 : 1 }}>
          <Checkbox
            name={fieldName}
            onChange={() =>
              handleCheckbox && !disabled && isDefault
                ? handleCheckbox(fieldName, value)
                : null
            }
            checked={checked}
          />
        </div>
      )}
      <div
        onClick={() =>
          handleCheckbox && isDefault && !disabled
            ? handleCheckbox(fieldName, value)
            : null
        }
        style={
          checked && !isDefault
            ? { opacity: 0.8, display: "flex", alignItems: "center" }
            : { display: "flex", alignItems: "center" }
        }
        // className="d-flex align-items-center"
      >
        <div
          style={{
            marginRight: "0.5rem",
            flex: 1,
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <Text className={`item-title`}>{title}</Text>
          <Text className="textBold">{value}</Text>
          {redFlagsInfo?.includes(fieldName) && (
            <WithTooltip>
              Prev:{prevInfo || "-"}, New: {value}
            </WithTooltip>
          )}
        </div>
      </div>
    </div>
  );
};
