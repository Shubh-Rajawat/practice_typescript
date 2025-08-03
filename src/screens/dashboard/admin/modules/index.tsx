import { useFetchModules } from "@/hooks/useModules";
import Filters from "./filters";
import List from "./list";
import { useContext, useEffect } from "react";
import { FilterContext } from "@/context/FilterContext";

function Modules() {
  const { filters } = useContext(FilterContext);
  const { modules, loadingModules, fetchModulesData, totalPages } =
    useFetchModules();

  const fetchData = () => [
    fetchModulesData({
      offset: filters?.module?.offset || 0,
      limit: filters?.module?.limit || 10,
      search: filters?.module?.search,
    }),
  ];

  useEffect(() => {
    fetchData();
  }, [filters.module]);

  return (
    <div className="row">
      <div>
        <Filters fetchData={fetchData} />
        <List
          data={modules}
          fetchData={fetchData}
          loading={loadingModules}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
}

export default Modules;
