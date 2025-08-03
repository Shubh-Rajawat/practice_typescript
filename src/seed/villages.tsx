import { fetchSectorsByDistrict } from "@/api/geography/sector";
import { useEffect } from "react";
import { listVillages } from "../utils/rwanda";
import { useFetchProvinces } from "@/hooks/geography/useProvince";
import { fetchDistrictsByProvince } from "@/api/geography/district";
import { fetchCellsBySector } from "@/api/geography/cell";

function VillageSeed() {
  const { provinces, fetchProvincesData } = useFetchProvinces("dropdown");

  useEffect(() => {
    fetchProvincesData();
  }, []);

  useEffect(() => {
    let data: any = [];

    async function fetchAllVillage(provinces: any) {
      for (const pro of provinces) {
        try {
          const districts = await fetchDistrictsByProvince(pro._id);

          for (const dist of districts.data.data) {
            try {
              const sectors = await fetchSectorsByDistrict(dist._id);

              for (const sector of sectors.data.data) {
                try {
                  const cells = await fetchCellsBySector(sector._id);

                  for (const cell of cells.data.data) {
                    try {
                      const villageList = listVillages(
                        pro.name,
                        dist.name,
                        sector.name,
                        cell.name
                      );

                      villageList.forEach((el: any) => {
                        data.push({
                          name: el.label,
                          provinceId: pro._id,
                          districtId: dist._id,
                          sectorId: sector._id,
                          cellId: cell._id,
                          status: "active",
                        });
                      });
                    } catch (error) {
                      console.error("Error fetching village:", error);
                    }
                  }
                } catch (error) {}
              }
            } catch (error) {}
          }
        } catch (error) {
          console.error("Error fetching districts:", error);
        }
      }

      console.log("cellsData", data);
    }

    fetchAllVillage(provinces);
  }, [provinces]);
  return <></>;
}

export default VillageSeed;
