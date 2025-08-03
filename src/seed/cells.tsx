import { fetchSectorsByDistrict } from "@/api/geography/sector";
import { useEffect } from "react";
import { listCells } from "../utils/rwanda";
import { useFetchProvinces } from "@/hooks/geography/useProvince";
import { fetchDistrictsByProvince } from "@/api/geography/district";

function CellSeed() {
  const { provinces, fetchProvincesData } = useFetchProvinces("dropdown");

  useEffect(() => {
    fetchProvincesData();
  }, []);

  useEffect(() => {
    let data: any = [];

    async function fetchAllCell(provinces: any) {
      for (const pro of provinces) {
        try {
          const districts = await fetchDistrictsByProvince(pro._id);

          for (const dist of districts.data.data) {
            try {
              const sectors = await fetchSectorsByDistrict(dist._id);

              for (const sector of sectors.data.data) {
                try {
                  const cellsList = listCells(pro.name, dist.name, sector.name);

                  cellsList.forEach((el: any) => {
                    data.push({
                      name: el.label,
                      provinceId: pro._id,
                      districtId: dist._id,
                      sectorId: sector._id,
                      status: "active",
                    });
                  });
                } catch (error) {
                  console.error("Error fetching cells:", error);
                }
              }
            } catch (error) {}
          }
        } catch (error) {
          console.error("Error fetching districts:", error);
        }
      }

      console.log("cellsData", data);
    }

    fetchAllCell(provinces);
  }, [provinces]);
  return <></>;
}

export default CellSeed;
