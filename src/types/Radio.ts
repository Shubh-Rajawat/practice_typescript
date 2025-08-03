import { ReactNode } from "react";

export type RadioType = {
  label?: string;
  required?: boolean;
  onChange?: (value: any) => void;
  checked?: boolean | undefined;
  error?: string;
  name?: string;
  value: any;
  disabled?: boolean;
  checkboxPosition?: string;
  content?: ReactNode;
};
