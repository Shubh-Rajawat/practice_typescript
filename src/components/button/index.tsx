import React, { forwardRef } from "react";
import { Button as RsuiteButton } from "rsuite";
import Icon from "../icon";
import "./styles.css";

interface ButtonProps {
  text?: string;
  startIcon?: string;
  onClick?: () => void;
  size?: "lg" | "md" | "sm" | "xs";
  appearance?: "default" | "primary" | "link" | "subtle" | "ghost";
  loading?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  text,
  startIcon,
  onClick,
  size = "md",
  appearance = "primary",
  loading = false,
  disabled = false,
  children,
  style,
  className,
  ...props
}, ref) => {
  return (
    <RsuiteButton
      ref={ref}
      onClick={onClick}
      size={size}
      appearance={appearance}
      loading={loading}
      disabled={disabled}
      style={style}
      className={className}
      {...props}
    >
      {startIcon && <Icon name={startIcon} styles={{ marginRight: "0.5rem" }} />}
      {text || children}
    </RsuiteButton>
  );
});

Button.displayName = 'Button';

export default Button;
