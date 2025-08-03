import Table from "@/components/table";
import { Table as LibTable } from "rsuite";
import { useContext, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { onSort } from "@/utils/common/sort";
import { ApplicantCategoryType } from "@/types/ApplicantCategory";

const { Column, HeaderCell, Cell } = LibTable;

interface ListProps {
  data: ApplicantCategoryType[];
  loading?: boolean;
}

const CompactCell: React.FC<any> = (props) => (
  <Cell {...props} style={{ padding: 16 }}>
    {props.rowData[props.dataKey] ? props.rowData[props.dataKey] : "-"}
  </Cell>
);

function List({ data, loading }: ListProps) {
  const { translation } = useContext(LanguageContext);
  const [sortColumn, setSortColumn] = useState<keyof ApplicantCategoryType>();
  const [sortType, setSortType] = useState<string | undefined>(undefined);

  const handleSortClick = ({
    sortColumn,
    sortType,
  }: {
    sortColumn: keyof ApplicantCategoryType;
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
            sortColumn: sortColumn as keyof ApplicantCategoryType,
            sortType,
          })
        }
        sortColumn={sortColumn as string}
        sortType={sortType}
        loading={loading}
      >
        <Column fullText sortable flexGrow={1} resizable>
          <HeaderCell className="textBold">{translation.name}</HeaderCell>
          <CompactCell dataKey="name" />
        </Column>

        <Column fullText sortable flexGrow={1} resizable>
          <HeaderCell className="textBold">{translation.value}</HeaderCell>
          <CompactCell dataKey="value" />
        </Column>
      </Table>
    </>
  );
}

export default List;
