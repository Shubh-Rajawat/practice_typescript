import { ApplicantCategoryType } from "./ApplicantCategory";

export type DocumentType = {
  _id?: string;
  name: string;
  maxLength: number | undefined;
  value: string;
  category: ApplicantCategoryType[];
  status: string;
};

export type GETParameters = {
  offset: number;
  limit: number;
  id?: string;
  name?: string | undefined;
  search?: string;
  category?: string;
};
