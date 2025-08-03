/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useContext, useState } from 'react';
import Table from '@/components/table';
import { Table as LibTable, Tabs } from 'rsuite';
import { LanguageContext } from '@/context/LanguageContext';
import { ActionCell } from '@/components/table/actions';
// import { ImageCell } from "@/components/table/image";
import { ActionType } from '@/types/Table';
import { onSort } from '@/utils/common/sort';
import Modal from '@/components/Modal';
import DeleteData from '@/components/Modal/DeleteModal';
import { FilterContext } from '@/context/FilterContext';
import { get } from 'lodash';
// import { defineAccess } from "@/utils/common/permissions";
import { StatusCell } from '@/components/table/status';
import { CheckboxCell } from '@/components/table/checkboxCell';
import DepartmentTab from './components/DepartmentTab';
import AddressInformationTab from './components/AddressInformationTab';
import InstitutionEditForm from './components/EditModal';

const { Column, HeaderCell, Cell } = LibTable;

interface ListProps {
  data: any[];
  totalPages: number;
  loading: boolean;
  fetchData: () => void;
}

const CompactCell: React.FC<any> = (props) => {
  const value = get(props.rowData, props.dataKey, '-');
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

  // Fixed modal state to include all modals
  const [modal, setModal] = useState({
    deleteModal: false,
    profileModal: false,
    editModel: false,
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
    console.log('Modal triggered:', modal, action, item); // Debug log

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
      name: translation.view || 'View',
      icon: 'visibility',
      onClick: (rowData: any) => handleModal('profileModal', true, rowData),
    },
    {
      name: translation.edit || 'Edit',
      icon: 'edit',
      onClick: (rowData: any) => handleModal('editModel', true, rowData),
    },
    {
      name: translation.delete || 'Delete',
      icon: 'delete',
      onClick: (rowData: any) => handleModal('deleteModal', true, rowData),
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
        // page={page}
        // limit={limit}
        // handleChangeLimit={handleChangeLimit}
        // setPage={handleChangePage}
        // totalPages={totalPages}
      >
        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">
            {translation.name || 'Name'}
          </HeaderCell>
          <CompactCell dataKey="name" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">Category</HeaderCell>
          <StatusCell dataKey="category" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">{`Legal Independance`}</HeaderCell>
          <CheckboxCell dataKey="legalPersonality" />
        </Column>

        <Column width={80}>
          <HeaderCell className="textBold">
            {translation.action || 'Action'}
          </HeaderCell>
          <ActionCell actions={actions} />
        </Column>
      </Table>

      {/* Delete Modal */}
      <Modal
        show={modal.deleteModal}
        title={translation.delete_data || 'Delete Data'}
        handleClose={() => handleModal('deleteModal', false)}
      >
        <DeleteData
          secretText={selectedData?.name || selectedData?.firstName || ''}
          handleCloseModal={() => handleModal('deleteModal', false)}
          url={`/institutions/${selectedData?.institutionId || selectedData?._id}`}
          refreshListData={fetchData}
          data={{
            id: selectedData?.institutionId || selectedData?._id,
          }}
        />
      </Modal>

      {/* Profile Modal */}
      <Modal
        show={modal.profileModal}
        title={translation.view_profile || 'Institution Details'}
        handleClose={() => handleModal('profileModal', false)}
      >
        <Tabs defaultActiveKey="1" appearance="subtle">
          <Tabs.Tab eventKey="1" title="Overview">
            <div style={{ padding: 24 }}>
              <div style={{
                background: '#f9f9f9',
                borderRadius: 8,
                padding: 20,
                boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
              }}>
                <div style={{ fontWeight: 600, fontSize: 18, marginBottom: 16 }}>Institution Details</div>
                <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', rowGap: 10, columnGap: 16 }}>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>Name:</div>
                  <div>{selectedData?.name || '-'}</div>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>Category:</div>
                  <div style={{ textTransform: 'capitalize' }}>{selectedData?.category?.replace('_', ' ') || '-'}</div>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>Legal Personality:</div>
                  <div>{selectedData?.legalPersonality ? 'Yes' : 'No'}</div>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>Focal Person:</div>
                  <div>{selectedData?.focalPerson || '-'}</div>
                </div>
              </div>
            </div>
          </Tabs.Tab>
          <Tabs.Tab eventKey="2" title="Departments">
            <DepartmentTab selectedData={selectedData} />
          </Tabs.Tab>
          <Tabs.Tab eventKey="3" title="Contacts & Address">
            <AddressInformationTab selectedData={selectedData} />
          </Tabs.Tab>
        </Tabs>
      </Modal>

      {/* Edit Modal */}
      <Modal
        show={modal.editModel}
        title={translation.edit_account || 'Edit Account'}
        handleClose={() => handleModal('editModel', false)}
      >
        <InstitutionEditForm  
          handleClose={() => handleModal('editModel', false)} 
          selectedData={selectedData}
          fetchData={fetchData}
        />
      </Modal>
    </>
  );
}

export default List;
