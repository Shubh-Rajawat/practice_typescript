import Table from "@/components/table";
import { Table as LibTable } from "rsuite";
import { useContext, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { ActionCell } from "@/components/table/actions";
import { onSort } from "@/utils/common/sort";
import { FilterContext } from "@/context/FilterContext";
import { get } from "lodash";
import Button from "@/components/button";
import { useNavigate } from "react-router-dom";
import { DateCell } from "@/components/table/date";
import ButtonCell from "@/components/table/button/buttonCell";

const { Column, HeaderCell, Cell } = LibTable;

interface PropsType {
  _id: string;
  [key: string]: any;
}

interface ListProps {
  data: any[];
  totalPages: number;
  loading: boolean;
  fetchData: () => void;
}

const CompactCell: React.FC<any> = (props) => {
  const value = get(props.rowData, props.dataKey, "-");
  return (
    <Cell {...props} style={{ padding: 16 }}>
      {value}
    </Cell>
  );
};

function List({ data, totalPages, loading, fetchData }: ListProps) {
  const { translation } = useContext(LanguageContext);
  const [sortColumn, setSortColumn] = useState<keyof PropsType>();
  const [sortType, setSortType] = useState<string | undefined>(undefined);
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const { setFilters } = useContext(FilterContext);
  const navigate = useNavigate();

  const handleChangeLimit = (dataKey: number) => {
    setPage(page);
    setLimit(dataKey);

    setFilters((prev: any) => ({
      ...prev,
      centers: {
        ...prev.centers,
        offset: page,
        limit: dataKey,
      },
    }));
  };

  const handleChangePage = (dataKey: number) => {
    setPage(dataKey);
    setFilters((prev: any) => ({
      ...prev,
      centers: {
        ...prev.centers,
        offset: dataKey,
        limit,
      },
    }));
  };

  const handleSortClick = ({
    sortColumn,
    sortType,
  }: {
    sortColumn: keyof PropsType;
    sortType: string;
  }) => {
    setTimeout(() => {
      setSortColumn(sortColumn);
      setSortType(sortType);
    }, 500);
  };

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
            sortColumn: sortColumn as keyof PropsType,
            sortType,
          })
        }
        sortColumn={sortColumn as string}
        sortType={sortType}
        loading={loading}
        page={page}
        limit={limit}
        totalPages={totalPages}
        handleChangeLimit={handleChangeLimit}
        setPage={handleChangePage}
      >
        <Column fullText flexGrow={1} resizable minWidth={200}>
          <HeaderCell className="textBold">{translation.service}</HeaderCell>
          <CompactCell dataKey="service" />
        </Column>

        <Column fullText flexGrow={1} resizable minWidth={150}>
          <HeaderCell className="textBold">{translation.first_name}</HeaderCell>
          <CompactCell dataKey="firstName" />
        </Column>

        <Column fullText flexGrow={1} resizable minWidth={150}>
          <HeaderCell className="textBold">{translation.last_name}</HeaderCell>
          <CompactCell dataKey="lastName" />
        </Column>

        <Column fullText flexGrow={1} resizable minWidth={150}>
          <HeaderCell className="textBold">
            {translation.uploaded_document}
          </HeaderCell>
          <CompactCell dataKey="uploadedDocument.name" />
        </Column>

        <Column fullText flexGrow={1} resizable minWidth={150}>
          <HeaderCell className="textBold">{translation.size}</HeaderCell>
          <CompactCell dataKey="uploadedDocument.size" />
        </Column>

        <Column fullText sortable flexGrow={1} resizable minWidth={150}>
          <HeaderCell className="textBold">{translation.date}</HeaderCell>
          <DateCell dataKey="date" />
        </Column>

        <Column resizable minWidth={80}>
          <HeaderCell className="textBold">{translation.action}</HeaderCell>
          <ButtonCell
            dataKey="_id"
            appearance="primary"
            buttonText={translation.start}
            onClick={(rowData) =>
              navigate(`/dashboard/start-review/${rowData._id}`)
            }
          />
        </Column>
      </Table>
    </>
  );
}

export default List;
