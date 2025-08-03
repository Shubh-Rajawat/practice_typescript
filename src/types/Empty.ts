import React from "react";

export type EmptyType = {
  title: string;
  icon?: string;
  description?: string;
  styles?: any;
  isFullScreen?: boolean;
  button?: React.ReactNode;
  onClick?: (event: any) => void;
};
