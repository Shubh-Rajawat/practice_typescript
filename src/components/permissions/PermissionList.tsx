// import React, { FC } from 'react';
// import { Table } from 'rsuite';
// import { Cell, HeaderCell } from 'rsuite-table';
// import Column from 'rsuite/esm/Table/TableColumn';

// interface IPermissionListProps {
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   data: any;
// }

// const PermissionList: FC<IPermissionListProps> = ({ data }) => {
//   return (
//     <div style={{ minHeight: '900px' }}>
//       <Table data={data}>
//         <Column fullText sortable flexGrow={1} resizable>
//           <HeaderCell className="textBold">Name</HeaderCell>
//           <Cell dataKey="name" />
//         </Column>

//         <Column flexGrow={1} fullText sortable resizable>
//           <HeaderCell className="textBold">Description</HeaderCell>
//           <Cell dataKey="description" />
//         </Column>

//         <Column flexGrow={1} fullText sortable resizable>
//           <HeaderCell className="textBold">Resource</HeaderCell>
//           <Cell dataKey="resource" />
//         </Column>
//       </Table>
//     </div>
//   );
// };

// export default PermissionList;

/* eslint-disable @typescript-eslint/no-explicit-any */
import Table from '@/components/table';
import { Table as LibTable } from 'rsuite';

import { useContext, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { onSort } from '@/utils/common/sort';
import { RoleType } from '@/types/ROLE';
import { FilterContext } from '@/context/FilterContext';
import { get } from 'lodash';

const { Column, HeaderCell, Cell } = LibTable;

interface ListProps {
  data: RoleType[];
  permissions?: any;
  isFromAccount?: boolean;
  fetchData?: () => void;
  paginationLayout?: any;
  loading?: boolean;
  totalPages?: number;
}

const CompactCell: React.FC<any> = (props) => {
  const value = get(props.rowData, props.dataKey, '-');
  return (
    <Cell {...props} style={{ padding: 16 }}>
      {value}
    </Cell>
  );
};

function PermissionList({
  data,
  paginationLayout,
  loading,
  totalPages,
}: ListProps) {
  const { translation } = useContext(LanguageContext);
  const [sortColumn, setSortColumn] = useState<keyof RoleType>();
  const [sortType, setSortType] = useState<string | undefined>(undefined);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const { setFilters } = useContext(FilterContext);

  const handleChangeLimit = (dataKey: number) => {
    setLimit(dataKey);

    setFilters((prev: any) => ({
      ...prev,
      role: {
        ...prev.role,
        limit: dataKey,
      },
    }));
  };

  const handleChangePage = (dataKey: number) => {
    setPage(dataKey);

    setFilters((prev: any) => ({
      ...prev,
      role: {
        ...prev.role,
        page: dataKey,
      },
    }));
  };

  const handleSortClick = ({
    sortColumn,
    sortType,
  }: {
    sortColumn: keyof RoleType;
    sortType: string;
  }) => {
    setTimeout(() => {
      setSortColumn(sortColumn);
      setSortType(sortType);
    }, 500);
  };

  return (
    <div style={{ padding: '1.5rem', width: '100%' }}>
      <h4>Permissions</h4>
      <Table
        data={onSort({
          data,
          sortColumn,
          sortType,
        })}
        handleSortClick={({ sortColumn, sortType }) =>
          handleSortClick({
            sortColumn: sortColumn as keyof RoleType,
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
        paginationLayout={paginationLayout}
      >
        <Column fullText sortable flexGrow={2} resizable width={400}>
          <HeaderCell className="textBold">{translation.name}</HeaderCell>
          <CompactCell dataKey="name" />
        </Column>

        <Column flexGrow={2} fullText sortable resizable width={300}>
          <HeaderCell className="textBold">Resource</HeaderCell>
          <CompactCell dataKey="resource" />
        </Column>

        <Column flexGrow={1} fullText sortable resizable width={200}>
          <HeaderCell className="textBold">Action</HeaderCell>
          <CompactCell dataKey="action" />
        </Column>

        <Column flexGrow={1} fullText sortable resizable width={200}>
          <HeaderCell className="textBold">Scope</HeaderCell>
          <CompactCell dataKey="scope" />
        </Column>
      </Table>
    </div>
  );
}

export default PermissionList;
