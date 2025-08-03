import Table from "@/components/table";
import { Table as LibTable } from "rsuite";
import { useContext, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { useNavigate } from "react-router-dom";
import { get } from "lodash";
import { onSort } from "@/utils/common/sort";
import { FilterContext } from "@/context/FilterContext";
import { ReportType } from "@/types/Report";
import ButtonCell from "@/components/table/button/buttonCell";
import toastMessage from "@/utils/common/toastMessage";

const { Column, HeaderCell, Cell } = LibTable;

interface ListProps {
  data: ReportType[];
  totalPages: number;
  loading: boolean;
}

const CompactCell: React.FC<any> = (props) => {
  const value = get(props.rowData, props.dataKey, "-");
  return (
    <Cell {...props} style={{ padding: 16 }}>
      {value}
    </Cell>
  );
};

function List({ data, loading, totalPages }: ListProps) {
  const { translation } = useContext(LanguageContext);
  const [sortColumn, setSortColumn] = useState<keyof ReportType>();
  const [sortType, setSortType] = useState<string | undefined>(undefined);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const navigate = useNavigate();
  const { setFilters } = useContext(FilterContext);

  const handleChangeLimit = (dataKey: number) => {
    setPage(page);
    setLimit(dataKey);

    setFilters((prev: any) => ({
      ...prev,
      reports: {
        ...prev.reports,
        offset: page,
        limit: dataKey,
      },
    }));
  };

  const handleChangePage = (dataKey: number) => {
    setPage(dataKey);
    setFilters((prev: any) => ({
      ...prev,
      reports: {
        ...prev.reports,
        offset: dataKey,
      },
    }));
  };

  return (
    <Table
      data={onSort({
        data,
        sortColumn,
        sortType,
      })}
      sortColumn={sortColumn as string}
      sortType={sortType}
      loading={loading}
      page={page}
      limit={limit}
      handleChangeLimit={handleChangeLimit}
      setPage={handleChangePage}
      totalPages={totalPages}
    >
      <Column fullText flexGrow={1} resizable minWidth={200}>
        <HeaderCell className="textBold">{translation.center}</HeaderCell>
        <CompactCell dataKey="center" />
      </Column>

      <Column fullText flexGrow={1} resizable minWidth={200}>
        <HeaderCell className="textBold">{translation.province}</HeaderCell>
        <CompactCell dataKey="province" />
      </Column>

      <Column flexGrow={1} fullText minWidth={80}>
        <HeaderCell className="textBold">
          {translation.total_pending_requests}
        </HeaderCell>
        <CompactCell dataKey="pending" />
      </Column>

      <Column flexGrow={1} fullText resizable minWidth={80}>
        <HeaderCell className="textBold">
          {translation.total_approved_requests}
        </HeaderCell>
        <CompactCell dataKey="approved" />
      </Column>

      <Column flexGrow={1} fullText resizable minWidth={80}>
        <HeaderCell className="textBold">
          {translation.total_rejected_requests}
        </HeaderCell>
        <CompactCell dataKey="rejected" />
      </Column>

      <Column flexGrow={1} minWidth={80}>
        <HeaderCell className="textBold">{translation.action}</HeaderCell>
        <ButtonCell
          dataKey="_id"
          icon="visibility"
          onClick={(rowData) =>
            rowData?.centerId
              ? navigate(`/dashboard/reports/${rowData?.centerId}`)
              : toastMessage("error", "Missing center information")
          }
        />
      </Column>
    </Table>
  );
}

export default List;
