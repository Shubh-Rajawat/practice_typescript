export type NotificationType = {
  _id?: string;
  message: string;
  status: string;
  date: string;
  [key: string]: any;
};

export type GETParameters = {
  offset: number;
  limit: number;
  center?: string[];
  startDate?: string;
  endDate?: string;
  search?: string;
};
