export type InstitutionTypes = {
  value: string;
  label: string;
}[];

export type InstitutionType = {
  label: string;
  value: string;
};

export type GETParameters = {
  offset: number;
  limit: number;
  id?: string;
  center?: string;
  country?: string;
  province?: string;
  district?: string;
  sector?: string;
  cell?: string;
  search?: string;
  independant?: boolean;
  overseeing_entity?: string;
};