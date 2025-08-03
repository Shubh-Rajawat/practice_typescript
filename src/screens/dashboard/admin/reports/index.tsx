import { useFetchReports } from "@/hooks/useReport";
import ReportFilters from "./filters";
import List from "./list";
import { useContext, useEffect } from "react";
import { FilterContext } from "@/context/FilterContext";

function Reports() {
  const { filters } = useContext(FilterContext);
  const { reports, loadingReport, fetchReportsData, totalPages } =
    useFetchReports();

  useEffect(() => {
    fetchReportsData({
      offset: filters?.reports?.offset || 0,
      limit: filters?.reports?.limit || 10,
      startDate: filters?.reports?.startDate,
      endDate: filters?.reports?.endDate,
      center: filters?.center?.map((el: any) => el._id),
    });
  }, [filters.reports]);
  return (
    <div className="row">
      <div data-testid="reports-filters">
        <ReportFilters />
      </div>

      <div data-testid="reports-list">
        <List data={reports} loading={loadingReport} totalPages={totalPages} />
      </div>
    </div>
  );
}

export default Reports;
