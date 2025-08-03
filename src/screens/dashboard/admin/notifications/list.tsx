import Table from "@/components/table";
import { Table as LibTable } from "rsuite";
import { useContext, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { ActionCell } from "@/components/table/actions";
import { ActionType } from "@/types/Table";
import { onSort } from "@/utils/common/sort";
import { useNavigate } from "react-router-dom";
import { NotificationType } from "@/types/Notification";
import { FilterContext } from "@/context/FilterContext";
import { get } from "lodash";

const { Column, HeaderCell, Cell } = LibTable;

const CompactCell: React.FC<any> = (props) => {
  const value = get(props.rowData, props.dataKey, "-");
  return (
    <Cell {...props} style={{ padding: 16 }}>
      {value}
    </Cell>
  );
};

function List({
  data,
  loading,
  totalPages,
}: {
  data: NotificationType[];
  loading: boolean;
  totalPages: number;
}) {
  const { translation } = useContext(LanguageContext);
  const { setFilters } = useContext(FilterContext);
  const [sortColumn, setSortColumn] = useState<keyof NotificationType>();
  const [sortType, setSortType] = useState<string | undefined>(undefined);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const navigate = useNavigate();

  const handleChangeLimit = (dataKey: number) => {
    setPage(page);
    setLimit(dataKey);

    setFilters((prev: any) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        offset: page,
        limit: dataKey,
      },
    }));
  };

  const handleChangePage = (dataKey: number) => {
    setPage(dataKey);
    setFilters((prev: any) => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        offset: dataKey,
      },
    }));
  };

  const handleSortClick = ({
    sortColumn,
    sortType,
  }: {
    sortColumn: keyof NotificationType;
    sortType: string;
  }) => {
    setTimeout(() => {
      setSortColumn(sortColumn);
      setSortType(sortType);
    }, 500);
  };

  const actions: ActionType[] = [
    {
      name: translation.view,
      icon: "visibility",
      onClick: (rowData) => navigate(rowData.url),
    },
  ];

  return (
    <>
      <Table
        data={onSort({
          data,
          sortColumn,
          sortType,
        })}
        handleSortClick={({ sortColumn, sortType }) =>
          handleSortClick({
            sortColumn: sortColumn as keyof NotificationType,
            sortType,
          })
        }
        sortColumn={sortColumn as string}
        sortType={sortType}
        loading={loading}
        page={page}
        limit={limit}
        handleChangeLimit={handleChangeLimit}
        setPage={handleChangePage}
        totalPages={totalPages}
      >
        <Column fullText sortable flexGrow={1} resizable>
          <HeaderCell className="textBold">{translation.message}</HeaderCell>
          <CompactCell dataKey="message" />
        </Column>

        <Column flexGrow={1} fullText sortable resizable>
          <HeaderCell className="textBold">{translation.status}</HeaderCell>
          <CompactCell dataKey="status" />
        </Column>

        <Column flexGrow={1} fullText sortable resizable>
          <HeaderCell className="textBold">{translation.date}</HeaderCell>
          <CompactCell dataKey="date" />
        </Column>

        <Column flexGrow={1}>
          <HeaderCell className="textBold">{translation.action}</HeaderCell>
          <ActionCell actions={actions} />
        </Column>
      </Table>
    </>
  );
}

export default List;
