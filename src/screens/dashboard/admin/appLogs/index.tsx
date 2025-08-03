import List from "./list";
import { useContext, useEffect } from "react";
import { FilterContext } from "@/context/FilterContext";
import { useFetchAppLogs } from "@/hooks/useFetchAppLogs";
import moment from "moment";
import Filter from "./filters";

function AppLogs() {
  const { filters } = useContext(FilterContext);
  const { logs, fetchAppLogsData, loadingLogs } = useFetchAppLogs();

  const fetchData = () => {
    fetchAppLogsData({
      offset: filters?.logs?.offset || 0,
      limit: filters?.logs?.offset || 10,
      day: filters?.logs?.startDate || moment().format("YYYY-MM-DD"),
    });
  };

  useEffect(() => {
    fetchData();
  }, [filters.logs]);
  return (
    <div>
      <Filter />
      <List data={logs} loading={loadingLogs} totalPages={0} />
    </div>
  );
}

export default AppLogs;
