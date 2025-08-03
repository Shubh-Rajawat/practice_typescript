import { Table as LibTable, Pagination } from "rsuite";
import React from "react";
import { TableType } from "@/types/Table";
import "./styles.css";
import useScreenSize from "@/hooks/useScreenSize";

export { ActionCell } from "./actions";
export { ImageCell } from "./image";
export { SignatureImageCell } from "./signatureImage";
export { StatusCell } from "./status";
export { DateCell } from "./date";

const Table: React.FC<TableType> = ({
  data,
  children,
  bordered,
  cellBordered,
  handleRowClick,
  handleSortClick,
  loading,
  sortType,
  sortColumn,
  limit,
  page,
  setPage,
  handleChangeLimit,
  totalPages,
  paginationLayout,
  rowKey,
  expandedRowKeys,
  shouldUpdateScroll,
  renderRowExpanded,
  rowExpandedHeight = 100,
}) => {
  const { isPhone, isTablet } = useScreenSize();
  return (
    <div style={{ width: "100%" }}>
      <LibTable
        virtualized
        shouldUpdateScroll={shouldUpdateScroll}
        autoHeight
        data={data}
        onRowClick={(rowData) =>
          handleRowClick ? handleRowClick(rowData) : null
        }
        bordered={bordered}
        cellBordered={cellBordered}
        rowHeight={50}
        onSortColumn={(sortColumn, sortType) =>
          handleSortClick ? handleSortClick({ sortColumn, sortType }) : null
        }
        affixHorizontalScrollbar
        sortColumn={sortColumn}
        sortType={sortType}
        loading={loading}
        className="full-width"
        rowKey={rowKey}
        expandedRowKeys={expandedRowKeys}
        renderRowExpanded={renderRowExpanded}
        rowExpandedHeight={rowExpandedHeight || 200}
      >
        {children}
      </LibTable>
      {totalPages !== undefined && totalPages > 0 && (
        <div style={{ padding: "20px 0" }}>
          <Pagination
            prev
            next
            first
            last
            ellipsis
            boundaryLinks
            maxButtons={5}
            size="xs"
            layout={
              paginationLayout || isPhone || isTablet
                ? ["total", "-", "pager"]
                : ["total", "-", "limit", "|", "pager"]
            }
            total={totalPages || 0}
            limitOptions={[10, 50, 100]}
            limit={limit}
            activePage={page}
            onChangePage={setPage}
            onChangeLimit={handleChangeLimit}
          />
        </div>
      )}
    </div>
  );
};

export default Table;
