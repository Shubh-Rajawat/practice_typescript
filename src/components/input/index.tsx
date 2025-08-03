import { InputType } from "@/types/Input";
import "@/common/styles/input.css";
import Icon from "../icon";
import { Text, Input as LibInput } from "rsuite";

function Input({
  label,
  required,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
  name,
  leftIcon,
  rightIcon,
  handleShowPassword,
  helperText,
  rightContent,
  maxLength,
  min,
  styleType,
  containerStyles,
  inputStyles,
  autoFocus,
  autoComplete,
  helperContent,
  labelRightContent,
  max,
  disabled,
  isMulti,
  testId,
  step,
  as,
  rows,
  leftText,
  inputType,
}: InputType) {
  const props = {
    name,
    type,
    className: "form-control",
    placeholder,
    value,
    onChange,
    style: !leftIcon ? { paddingLeft: 0 } : {},
    maxLength,
    min,
    autoFocus,
    autoComplete,
    max,
    disabled,
    onInput: (e: any) => {
      const inputElement = e.target as HTMLInputElement;
      if (maxLength && inputElement.value.length > maxLength) {
        inputElement.value = inputElement.value.slice(0, maxLength);
      }
      if (isMulti) {
        inputElement.style.height = "auto";
        inputElement.style.height = `${inputElement.scrollHeight}px`;
      }
    },
    "data-testid": testId,
    step,
    as,
    rows,
    ...(type === 'date' ? { onKeyDown: (e: any) => e.preventDefault() } : {}),
  };

  return (
    <div className="input-container mt-2" style={containerStyles}>
      {label && (
        <label className="inputLabel">
          <span style={{ flex: 1 }}>
            {label} {required && <span className="textDanger">*</span>}
          </span>
          {labelRightContent && <>{labelRightContent}</>}
        </label>
      )}
      <div
        className={`input ${styleType}`}
        style={{
          borderBottomColor: error ? "var(--danger)" : "var(--border-color)",
          ...inputStyles,
        }}
      >
        {leftIcon && (
          <div className="inputLeftContainer">
            <Icon name={leftIcon} />
          </div>
        )}
        {leftText && (
          <div className="inputLeftContainer" style={{ marginRight: "0.5rem" }}>
            <Text weight="bold">{leftText}</Text>
          </div>
        )}
        {inputType === "normal" ? (
          <input {...props} className="form-control" />
        ) : (
          <LibInput {...props} />
        )}

        <div className="inputRightContainer" onClick={handleShowPassword}>
          {rightIcon && <Icon name={rightIcon} />}
          {rightContent && <div>{rightContent}</div>}
        </div>
      </div>
      {helperText && (
        <div className="inputHelperText">
          <Text muted>{helperText}</Text>
        </div>
      )}
      {helperContent && <>{helperContent}</>}
      {error && (
        <div className="errorContainer">
          <Text className="textDanger">{error}</Text>
        </div>
      )}
    </div>
  );
}

export default Input;
