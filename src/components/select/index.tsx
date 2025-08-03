import "@/common/styles/input.css";
import Icon from "../icon";
import { useContext } from "react";
import { SelectType } from "@/types/Select";
import Select from "react-select";
import { LanguageContext } from "@/context/LanguageContext";

function SelectDropdown({
  label,
  required,
  value,
  onChange,
  placeholder,
  error,
  name,
  leftIcon,
  options,
  helperContent,
  testId,
  leftImage,
  disabled
}: SelectType) {
  const { translation } = useContext(LanguageContext);

  return (
    <div className="input-container">
      {label && (
        <label className="inputLabel textBold">
          {label} {required && <span className="textDanger">*</span>}
        </label>
      )}
      <div
        className="input"
        style={{
          borderBottomColor: error ? "var(--danger)" : "var(--border-color)",
        }}
      >
        {leftIcon && (
          <div className="inputLeftContainer">
            <Icon name={leftIcon} />
          </div>
        )}
        {leftImage && (
          <div className="inputLeftContainer">
            <div>
              <img src={leftImage} />
            </div>
          </div>
        )}
        <div style={{ flex: 1, paddingLeft: leftIcon ? "0.6rem" : 0 }}>
          <Select
            options={options}
            name={name}
            placeholder={placeholder || translation.select}
            value={options?.find((option: any) => option.value === value) || null}
            onChange={(selectedOption: any) => {
              console.log('🔽 SelectDropdown onChange:', { name, selectedOption });
              const valueToPass = selectedOption ? selectedOption.value : '';
              console.log('🔽 Passing value:', valueToPass);
              if (onChange) {
                onChange(valueToPass, selectedOption || {});
              }
            }}
            data-testid={testId}
            isDisabled={disabled}
            isClearable={true}
          />
        </div>
      </div>
      {helperContent && <>{helperContent}</>}
      {error && (
        <div className="errorContainer">
          <span className="textDanger">{error}</span>
        </div>
      )}
    </div>
  );
}

export default SelectDropdown;
