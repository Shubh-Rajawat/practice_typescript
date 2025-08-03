export type EmailTypes = {
  email: string;
};

export type GETParameters = {
  email?: string;
  offset: number;
  limit: number;
};

export type EmailTemplateTypes = {
  _id?: string;
  emailSub: string;
  emailText: string;
  effectiveDate: string;
  flowId: string;
  sno?: string;
};

export type EmailTemplateGETParameters = {
  offset: number;
  limit: number;
};
