import { fetchSectorsByDistrict } from "@/api/geography/sector";
import { useEffect } from "react";
import { listSectors } from "../utils/rwanda";
import { useFetchProvinces } from "@/hooks/geography/useProvince";
import { fetchDistrictsByProvince } from "@/api/geography/district";

function SectorSeed() {
  const { provinces, fetchProvincesData } = useFetchProvinces("dropdown");

  useEffect(() => {
    fetchProvincesData();
  }, []);

  useEffect(() => {
    let sectorsData: any = [];

    async function fetchAllSectors(provinces: any) {
      for (const pro of provinces) {
        try {
          const districts = await fetchDistrictsByProvince(pro._id);
          console.log(districts.data.data);

          for (const dist of districts.data.data) {
            try {
              const sectorsList = listSectors(pro.name, dist.name);

              sectorsList.forEach((el: any) => {
                sectorsData.push({
                  name: el.label,
                  provinceId: pro._id,
                  districtId: dist._id,
                  status: "active",
                });
              });
            } catch (error) {
              console.error("Error fetching sectors:", error);
            }
          }
        } catch (error) {
          console.error("Error fetching districts:", error);
        }
      }

      console.log("sectorsData", sectorsData);
    }

    fetchAllSectors(provinces);
  }, [provinces]);
  return <></>;
}

export default SectorSeed;
