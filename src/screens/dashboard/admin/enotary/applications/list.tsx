import Table from "@/components/table";
import { Table as LibTable } from "rsuite";
import { useContext, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { ActionCell } from "@/components/table/actions";
import { ImageCell } from "@/components/table/image";
import { ActionType } from "@/types/Table";
import { onSort } from "@/utils/common/sort";
import Modal from "@/components/Modal";
import DeleteData from "@/components/Modal/DeleteModal";
import { FilterContext } from "@/context/FilterContext";
import { get } from "lodash";
import { defineAccess } from "@/utils/common/permissions";
import { StatusCell } from "@/components/table/status";
import { DateCell } from "@/components/table/date";
import ApproveRejectApplication from "../model/ApproveRejectModel";

const { Column, HeaderCell, Cell } = LibTable;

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
  const [sortColumn, setSortColumn] = useState<keyof ListProps>();
  const [sortType, setSortType] = useState<string | undefined>(undefined);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const { setFilters } = useContext(FilterContext);
  const [selectedData, setSelectedData] = useState<any>();
  const [modal, setModal] = useState({
    approveRejectModal: false,
  });

  const handleChangeLimit = (dataKey: number) => {
    setPage(page);
    setLimit(dataKey);

    setFilters((prev: any) => ({
      ...prev,
      digitalCertificate: {
        ...prev.digitalCertificate,
        offset: page,
        limit: dataKey,
      },
    }));
  };

  const handleChangePage = (dataKey: number) => {
    setPage(dataKey);
    setFilters((prev: any) => ({
      ...prev,
      digitalCertificate: {
        ...prev.digitalCertificate,
        offset: dataKey,
      },
    }));
  };

  const handleSortClick = ({
    sortColumn,
    sortType,
  }: {
    sortColumn: keyof ListProps;
    sortType: string;
  }) => {
    setTimeout(() => {
      setSortColumn(sortColumn);
      setSortType(sortType);
    }, 500);
  };

  const handleModal = (modal: string, action: boolean, item?: any) => {
    console.log("Modal action:", modal, action, item);
    setModal((prev) => ({
      ...prev,
      [modal]: action,
    }));

    if (item) {
      setSelectedData(item);
    }
  };

  const actions: ActionType[] = [];


  actions.push(
    {
      name: "Approve",
      icon: "visibility",
      onClick: (rowData: any) => handleModal("approveRejectModal", true, rowData),
    },
    {
      name: "Reject",
      icon: "edit",
      onClick: (rowData: any) => handleModal("approveRejectModal", true, rowData),
    }
  );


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
            sortColumn: sortColumn as keyof ListProps,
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
        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">{translation.name}</HeaderCell>
          <CompactCell dataKey="firstName" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">{translation.lastName}</HeaderCell>
          <CompactCell dataKey="lastName" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">{translation.contact}</HeaderCell>
          <CompactCell dataKey="phoneNumber" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">Identity</HeaderCell>
          <CompactCell dataKey="nationalId" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">Service</HeaderCell>
          <CompactCell dataKey="currentStep.description" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">Document</HeaderCell>
          <StatusCell dataKey="document" />
        </Column>
        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">Date</HeaderCell>
          <Cell>
            {(rowData) => new Date(rowData.createdAt).toLocaleDateString()}
          </Cell>
        </Column>
        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">Start time</HeaderCell>
          <CompactCell dataKey="start_time" />
        </Column>
        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">End time</HeaderCell>
          <CompactCell dataKey="end_time" />
        </Column>

        <Column width={80}>
          <HeaderCell className="textBold">{translation.action}</HeaderCell>
          <ActionCell actions={actions} />
        </Column>
      </Table>
        

      <Modal
        show={modal.approveRejectModal}
        title={translation.delete_data}
        handleClose={() => handleModal("approveRejectModal", false)}
      >
        <ApproveRejectApplication 
          handleClose={() => handleModal("approveRejectModal", false)}
          getData={fetchData}
          applicationId={selectedData?.applicationId}
        />
      </Modal>
    </>
  );
}

export default List;
