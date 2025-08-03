export type SMSTypes = {
  email: string;
  serviceId: string;
  mobileServiceId: string;
  apiKey: string;
};

export type GETParameters = {
  email?: string;
  offset: number;
  limit: number;
};

export type SMSTemplateTypes = {
  _id?: string;
  flowId: string;
  smsSub: string;
  smsText: string;
  effectiveDate: string;
};

export type SMSTemplateGETParameters = {
  offset: number;
  limit: number;
};
