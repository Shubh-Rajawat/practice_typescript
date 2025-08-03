import Table from "@/components/table";
import { Table as LibTable } from "rsuite";
import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { ActionCell } from "@/components/table/actions";
import { ActionType } from "@/types/Table";
import { onSort } from "@/utils/common/sort";
import Modal from "@/components/Modal";
import DeleteData from "@/components/Modal/DeleteModal";
import { FilterContext } from "@/context/FilterContext";
import { defineAccess } from "@/utils/common/permissions";
import { StatusCell } from "@/components/table/status";
import { useNavigate } from "react-router-dom";
import { reviewNotaryApplication } from "@/api/notaries";
import { getStorage } from "@/utils/storage";

const { Column, HeaderCell, Cell } = LibTable;

interface ListProps {
  data: any[];
  totalPages: number;
  loading: boolean;
  fetchData: () => void;
}

const CompactCell: React.FC<any> = (props) => {
  const value = props.rowData[props.dataKey] || "-";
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
    deleteModal: false,
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchData({ page, limit });
  }, [page, limit]);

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

  const handleSortClick = ({ sortColumn, sortType }: { sortColumn: keyof ListProps; sortType: string; }) => {
    setTimeout(() => {
      setSortColumn(sortColumn);
      setSortType(sortType);
    }, 500);
  };

  const handleModal = async (modal: string, action: boolean, item?: any) => {
   try{ 
      const storage = await getStorage(); 
      const { user } = storage || {};
      if (!user?.userId) {
        console.error("User ID not found in storage");
        return;
      }
      await reviewNotaryApplication(item?.applicationId,user?.userId, action) 
      setModal((prev) => ({
        ...prev,
        [modal]: action,
      }));
      if (item) {
        setSelectedData(item);
      } 
    }catch (error) {
      console.error("Error handling modal action:", error);
    }
  };

  const actions: ActionType[] = [];

  // Always push "View" first if allowed
  if (defineAccess({ action: "view", resource: "certificates" })) {
    actions.push({
      name: translation.view,
      icon: "visibility",
      onClick: (rowData: any) => {
        const idToUse = rowData?.userId || rowData?.applicationId || rowData?._id;
        if (idToUse) {
          navigate(`/dashboard/admin/notaries/${idToUse}`);
        } else {
          handleModal("profileModal", true, rowData);
        }
      },
    });
  }
  
  // Push "Approve" if allowed
  if (defineAccess({ action: "approve", resource: "certificates" })) {
    actions.push({
      name: translation.approve,
      icon: "check_circle",
      onClick: (rowData: any) => {
        // Your approve logic here
        handleModal("approveModal", true, rowData);
      },
      availabilityWhen: ["pending"], // Only show for pending status, if needed
    });
  }
  
  // Push "Reject" if allowed
  if (defineAccess({ action: "reject", resource: "certificates" })) {
    actions.push({
      name: translation.reject,
      icon: "cancel",
      onClick: (rowData: any) => {
        console.log("Rejecting rowData:", rowData);
        handleModal("rejectModal", true, rowData);
      },
      availabilityWhen: ["pending"], // Only show for pending status, if needed
    });
  }

  


  return (
    <>
      <Table
        data={onSort({ data, sortColumn, sortType })}
        handleSortClick={({ sortColumn, sortType }) =>
          handleSortClick({ sortColumn: sortColumn as keyof ListProps, sortType })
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
          <HeaderCell className="textBold">First Name</HeaderCell>
          <CompactCell dataKey="firstName" />
        </Column>
        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">Last Name</HeaderCell>
          <CompactCell dataKey="lastName" />
        </Column>
        <Column fullText sortable resizable flexGrow={1} minWidth={200}>
          <HeaderCell className="textBold">Email</HeaderCell>
          <CompactCell dataKey="email" />
        </Column>
        <Column fullText sortable resizable flexGrow={1} minWidth={180}>
          <HeaderCell className="textBold">Phone Number</HeaderCell>
          <CompactCell dataKey="phoneNumber" />
        </Column>
        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">Status</HeaderCell>
          <StatusCell dataKey="status" />
        </Column>
        <Column width={80}>
          <HeaderCell className="textBold">Action</HeaderCell>
          <ActionCell actions={actions} />
        </Column>
      </Table>

      <Modal
        show={modal.deleteModal}
        title={translation.delete_data}
        handleClose={() => handleModal("deleteModal", false)}
      >
        <DeleteData
          secretText={selectedData?.firstName || ""}
          handleCloseModal={() => handleModal("deleteModal", false)}
          url={`/accounts/${selectedData?._id}`}
          refreshListData={fetchData}
          data={{
            _id: selectedData?._id,
          }}
        />
      </Modal>
    </>
  );
}

export default List;
