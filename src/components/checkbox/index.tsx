import { CheckboxType } from "@/types/Checkbox";
import { Checkbox as LibCheckbox, Text } from "rsuite";

function Checkbox({
  label,
  required,
  value,
  error,
  name,
  onChange,
  disabled,
  description,
  checked,
}: CheckboxType) {
  return (
    <div>
      <label style={{ gap: 8, display: "flex", cursor: "pointer" }}>
        <LibCheckbox
          value={value}
          checked={checked || false}
          name={name}
          onChange={onChange}
          disabled={disabled}
          style={{ fontWeight: "normal" }}
        >
          <>
            <div className="d-flex gap-1">
              {label} {required && <Text className="textDanger">*</Text>}
            </div>
            {description && <Text muted>{description}</Text>}
          </>
        </LibCheckbox>
      </label>
      {error && (
        <div className="errorContainer">
          <span className="textDanger">{error}</span>
        </div>
      )}
    </div>
  );
}

export default Checkbox;
