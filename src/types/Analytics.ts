export type AnalyticsType = {
  total: number;
  processedWithIn7days: number;
  processedWithIn15days: number;
  processedWithIn30days: number;
  totalMale: number;
  totalFemale: number;
  dailyRequests: any[];
  monthlyRequests: any[];
  centerRequests: any[];
};

export type GETParameters = {
  startDate: string;
  endDate: string;
  status?: string;
  province?: string[];
  center?: string[];
};
