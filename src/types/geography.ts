export type CountryTypes = {
  _id?: string;
  countryName: string;
  status: string;
  name?: string;
};

export type CountryGETParameters = {
  offset: number;
  limit: number;
  countryName?: string;
  name?: string;
  status?: string;
  search?: string;
};

export type ProvinceTypes = {
  _id?: string;
  provinceName?: string;
  name?: string;
  status: string;
};

export type ProvinceGETParameters = {
  offset?: number;
  limit?: number;
  countryName?: string;
  name?: string;
  status?: string;
  search?: string;
  provinceId?: string;
  country?: string;
};

export type DistrictTypes = {
  _id?: string;
  districtName?: string;
  name?: string;
  status: string;
  provinceId: string;
};

export type DistrictGETParameters = {
  offset?: number;
  limit?: number;
  districtName?: string;
  name?: string;
  status?: string;
  search?: string;
  country?: string;
  provinceId?: string;
};

export type SectorTypes = {
  _id?: string;
  name: string;
  provinceId?: string;
  districtId?: string;
  status: string;
};

export type SectorGETParameters = {
  offset?: number;
  limit?: number;
  sectorName?: string;
  name?: string;
  status?: string;
  search?: string;
  country?: string;
  province?: string;
  districtId?: string;
};

export type CellTypes = {
  _id?: string;
  name: string;
  status: string;
  provinceId: string;
  districtId: string;
  sectorId: string;
};

export type CellGETParameters = {
  offset: number;
  limit: number;
  cellName?: string;
  status?: string;
  search?: string;
  country?: string;
  province?: string;
  district?: string;
  sector?: string;
};

export type VillageTypes = {
  _id?: string;
  name: string;
  provinceId?: string;
  districtId?: string;
  sectorId?: string;
  cellId?: string;
  status: string;
};

export type VillageGETParameters = {
  offset: number;
  limit: number;
  villageName?: string;
  status?: string;
  search?: string;
  country?: string;
  province?: string;
  district?: string;
  sector?: string;
  cell?: string;
};
