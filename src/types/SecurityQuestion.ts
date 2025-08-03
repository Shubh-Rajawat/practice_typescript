export type SecurityQuestionTypes = {
  _id?: string;
  name?: string;
  value?: string;
  answerType?: string;
  documentType?: string[];
};

export type VerificationSecurityQuestionType = {
  preEnrollmentTempId: string;
  answers?: {
    questionId?: string;
    answer?: string;
  }[];
};

export type GETParameters = {
  search?: string;
  offset: number;
  limit: number;
  documentTypeId?: string;
};
