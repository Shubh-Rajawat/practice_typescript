import { ItemDataType } from "rsuite/esm/MultiCascadeTree";
import React from "react";

export type SelectType = {
  label?: React.ReactNode;
  required?: boolean;
  onChange?: (value: any, item: ItemDataType) => void;
  value: any;
  error?: any;
  placeholder?: string;
  type?: string;
  name: string;
  leftIcon?: string;
  options: any;
  searchable?: boolean;
  helperContent?: React.ReactNode;
  onSearch?: (e: string) => void;
  loading?: boolean;
  testId?: string;
  valueKey?: string;
  labelKey?: string;
  disabled?: boolean;
  onSelect?: (value: string, item: ItemDataType) => void;
  renderMenu?: (menu: React.ReactNode) => React.ReactNode;
  onOpen?: () => void;
  onClose?: () => void;
  open?: boolean;
  leftImage?: any;
};
