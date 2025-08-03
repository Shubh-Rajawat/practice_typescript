import { CenterType } from "./Center";

export type ReportType = {
  _id: string;
  center: CenterType;
  pending: number;
  approved: number;
  rejected: number;
};

export type GETParameters = {
  offset: number;
  limit: number;
  province?: string[];
  center?: string[];
  startDate?: string;
  endDate?: string;
  search?: string;
};
