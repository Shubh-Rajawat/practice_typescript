import { Provinces, Districts, Sectors, Cells, Villages } from "rwanda";
import formatSelectData from "../common/formatSelectData";

export const listProvinces = () => formatSelectData(Provinces());
export const listDistricts = (province: string) => {
  return formatSelectData(Districts(province));
};

export const listSectors = (province: string, district: string) => {
  return formatSelectData(Sectors(province, district));
};

export const listCells = (
  province: string,
  district: string,
  sector: string
) => {
  return formatSelectData(Cells(province, district, sector));
};

export const listVillages = (
  province: string,
  district: string,
  sector: string,
  cell: string
) => {
  return formatSelectData(Villages(province, district, sector, cell));
};
