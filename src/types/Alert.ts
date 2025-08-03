import React from "react";

export type AlertType = {
  title?: string;
  type?: "success" | "warning" | "error" | "info";
  message: string;
  centered?: boolean;
  children?: any;
  closable?: boolean;
};

export type GETParameters = {
  offset?: number;
  limit?: number;
  center?: string[];
  province?: string[];
  startDate?: string;
  endDate?: string;
  search?: string;
  order?: string;
};
