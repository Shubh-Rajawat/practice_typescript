import { DocumentType } from "./DocumentType";

export type AdultType = {
  category: any;
  documentIdentificationNumber: string;
  type: string;
};

export type Child = {
  parentDocumentIdNumber: string;
  certificateNumber: string;
};
