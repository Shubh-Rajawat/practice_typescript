import Filters from "./filters";
import List from "./list";
import { useContext, useEffect } from "react";
import { FilterContext } from "@/context/FilterContext";
import { useFetchAccessRights } from "@/hooks/useAccessRights";

function AccessRights() {
  const { filters } = useContext(FilterContext);
  const {
    accessRights,
    loadingAccessRights,
    fetchAccessRightsData,
    totalPages,
  } = useFetchAccessRights();

  const fetchData = () => [
    fetchAccessRightsData({
      offset: filters?.accessRight?.offset || 0,
      limit: filters?.accessRight?.limit || 10,
      search: filters?.accessRight?.search,
    }),
  ];

  useEffect(() => {
    fetchData();
  }, [filters.accessRight]);

  return (
    <div className="row">
      <div>
        <Filters fetchData={fetchData} />
        <List
          data={accessRights}
          fetchData={fetchData}
          loading={loadingAccessRights}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
}

export default AccessRights;
