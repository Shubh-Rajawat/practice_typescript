export type CenterType = {
  _id?: string;
  name: string;
  province?: object | null | string;
  district?: object | null | string;
  sector?: object | null | string;
  cell?: object | null | string;
  capacity: string | number;
  village?: string;
  latitude: number | null;
  longitude: number | null;
  availableSlots: number | null;
  shortName?: string;
  status?: string;
  country?: any;
  contactNumber?: string;
  provinceDetail?: any;
  countryDetail?: any;
  cellDetail?: any;
  villageDetail?: any;
  sectorDetail?: any;
  [key: string]: any;
};

export type GETParameters = {
  offset: number;
  limit: number;
  id?: string;
  center?: string;
  country?: string;
  province?: string;
  sector?: string;
  cell?: string;
  district?: string;
  capacity?: string;
  village?: string;
  search?: string;
  address?: string;
};
