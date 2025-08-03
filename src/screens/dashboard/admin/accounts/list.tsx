/* eslint-disable @typescript-eslint/no-explicit-any */
import Table from '@/components/table';
import { Table as LibTable } from 'rsuite';
import { useContext, useEffect, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { ActionCell } from '@/components/table/actions';
import { ImageCell } from '@/components/table/image';
import { ActionType } from '@/types/Table';
import { onSort } from '@/utils/common/sort';
import AddAccount from './add';
import Modal from '@/components/Modal';
import DeleteData from '@/components/Modal/DeleteModal';
import { AccountType } from '@/types/Account';
import ListAccessRoles from '../accessRoles/roles/list';
import { FilterContext } from '@/context/FilterContext';
import Profile from '@/components/profile';
import { get } from 'lodash';
import { defineAccess } from '@/utils/common/permissions';
import { useUsers } from '@/hooks/useUsers';
import { suspendUser, reinstateUser, terminateUser, fetchSingleUser } from '@/api/users';
import toastMessage from '@/utils/common/toastMessage';

const { Column, HeaderCell, Cell } = LibTable;

interface ListProps {
  data: any[];
  totalPages: number;
  loading: boolean;
  fetchAccountData: () => void;
}

const CompactCell: React.FC<any> = (props) => {
  const value = get(props.rowData, props.dataKey, '-');
  return (
    <Cell {...props} style={{ padding: 16 }}>
      {value}
    </Cell>
  );
};

function List({ data, totalPages, loading, fetchAccountData }: ListProps) {
  const { translation } = useContext(LanguageContext);
  const [sortColumn, setSortColumn] = useState<keyof AccountType>();
  const [sortType, setSortType] = useState<string | undefined>(undefined);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const { setFilters } = useContext(FilterContext);
  const [selectedData, setSelectedData] = useState<AccountType>();
  const { fetchUsersData } = useUsers();
  const [modal, setModal] = useState({
    accountModal: false,
    deleteModal: false,
    accessRolesModal: false,
    profileModal: false,
    suspendModal: false,
    reinstateModal: false,
    terminateModal: false,
  });
  const [profileData, setProfileData] = useState<any>(null);
  const [profileLoading, setProfileLoading] = useState(false);

  useEffect(() => {
    fetchAccountData(page);
  }, [page]);

  const handleChangeLimit = (dataKey: number) => {
    setPage(page);
    setLimit(dataKey);

    setFilters((prev: any) => ({
      ...prev,
      accounts: {
        ...prev.accounts,
        offset: page,
        limit: dataKey,
      },
    }));
  };

  const handleChangePage = (dataKey: number) => {
    setPage(dataKey);
    setFilters((prev: any) => ({
      ...prev,
      accounts: {
        ...prev.accounts,
        offset: dataKey,
      },
    }));
  };

  const handleSortClick = ({
    sortColumn,
    sortType,
  }: {
    sortColumn: keyof AccountType;
    sortType: string;
  }) => {
    setTimeout(() => {
      setSortColumn(sortColumn);
      setSortType(sortType);
    }, 500);
  };

  const handleModal = async (modal: string, action: boolean, item?: AccountType) => {
    setModal((prev) => ({
      ...prev,
      [modal]: action,
    }));

    if (item) {
      setSelectedData(item);
      if (modal === 'profileModal' && action && item.userId) {
        setProfileLoading(true);
        try {
          const data = await fetchSingleUser(item.userId);
          setProfileData({
            ...data,
            institution: data.employeeProfile?.institution || {},
            role: data.role || {},
          });
        } catch (error) {
          toastMessage('error', 'Failed to fetch user profile');
          setProfileData(null);
        } finally {
          setProfileLoading(false);
        }
      }
    }
  };

  const handleUserAction = async (action: 'suspend' | 'reinstate' | 'terminate', userId: string) => {
    try {
      switch (action) {
        case 'suspend':
          await suspendUser(userId);
          toastMessage('success', 'User suspended successfully');
          break;
        case 'reinstate':
          await reinstateUser(userId);
          toastMessage('success', 'User reinstated successfully');
          break;
        case 'terminate':
          await terminateUser(userId);
          toastMessage('success', 'User terminated successfully');
          break;
      }
      fetchAccountData();
    } catch (error: any) {
      toastMessage('error', `Failed to ${action} user: ${error.message || error}`);
    }
  };

  const actions: ActionType[] = [];

  if (defineAccess({ action: 'view', resource: 'users' })) {
    actions.push({
      name: translation.view,
      icon: 'visibility',
      onClick: (rowData: any) => handleModal('profileModal', true, rowData),
    });
  }

  if (defineAccess({ action: 'update', resource: 'users' })) {
    actions.push({
      name: translation.edit,
      icon: 'edit',
      onClick: (rowData: any) => handleModal('accountModal', true, rowData),
    });
  }

  if (defineAccess({ action: 'view', resource: 'roles' })) {
    actions.push({
      name: translation.access_role,
      icon: 'settings',
      onClick: (rowData: any) => handleModal('accessRolesModal', true, rowData),
    });
  }

  // User status actions
  if (defineAccess({ action: 'update', resource: 'users' })) {
    actions.push({
      name: 'Suspend User',
      icon: 'pause_circle',
      onClick: (rowData: any) => handleUserAction('suspend', rowData.userId),
    });

    actions.push({
      name: 'Reinstate User',
      icon: 'play_circle',
      onClick: (rowData: any) => handleUserAction('reinstate', rowData.userId),
    });

    actions.push({
      name: 'Terminate User',
      icon: 'cancel',
      onClick: (rowData: any) => handleUserAction('terminate', rowData.userId),
    });
  }

  if (defineAccess({ action: 'delete', resource: 'users' })) {
    actions.push({
      name: translation.delete,
      icon: 'delete',
      onClick: (rowData: any) => handleModal('deleteModal', true, rowData),
    });
  }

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
            sortColumn: sortColumn as keyof AccountType,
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
        <Column width={60} align="center">
          <HeaderCell className="textBold">{translation.photo}</HeaderCell>
          <ImageCell dataKey="photo" name={['firstName', 'lastName']} />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">{translation.first_name}</HeaderCell>
          <CompactCell dataKey="firstName" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">{translation.last_name}</HeaderCell>
          <CompactCell dataKey="lastName" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">
            {translation.email_address}
          </HeaderCell>
          <CompactCell dataKey="email" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">
            {translation.phone_number}
          </HeaderCell>
          <CompactCell dataKey="phoneNumber" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">
            {translation.institution}
          </HeaderCell>
          <CompactCell dataKey="institution.name" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={150}>
          <HeaderCell className="textBold">{translation.role}</HeaderCell>
          <CompactCell dataKey="role.name" />
        </Column>

        <Column fullText sortable resizable flexGrow={1} minWidth={100}>
          <HeaderCell className="textBold">Status</HeaderCell>
          <CompactCell dataKey="status" />
        </Column>

        <Column width={80}>
          <HeaderCell className="textBold">{translation.action}</HeaderCell>
          <ActionCell actions={actions} />
        </Column>
      </Table>
      <Modal
        show={modal.accountModal}
        title={translation.account}
        handleClose={() => handleModal('accountModal', false)}
        size="lg"
      >
        <AddAccount
          handleClose={() => handleModal('accountModal', false)}
          getData={fetchAccountData}
          selectedData={selectedData}
        />
      </Modal>

      <Modal
        show={modal.profileModal}
        title={translation.account}
        handleClose={() => handleModal('profileModal', false)}
        size="lg"
      >
        {profileLoading ? (
          <div>Loading...</div>
        ) : (
          <Profile {...profileData} />
        )}
      </Modal>

      <Modal
        show={modal.deleteModal}
        title={translation.delete_data}
        handleClose={() => handleModal('deleteModal', false)}
      >
        <DeleteData
          secretText={selectedData?.firstName || ''}
          handleCloseModal={() => handleModal('deleteModal', false)}
          url={`/users/${selectedData?.userId}`}
          refreshListData={() => fetchUsersData({ offset: 0, limit: 10 })}
          data={{
            accountId: selectedData?.userId,
          }}
        />
      </Modal>

      <Modal
        show={modal.accessRolesModal}
        title={translation.access_role}
        handleClose={() => handleModal('accessRolesModal', false)}
        size="lg"
      >
        {selectedData && (
          <ListAccessRoles
            data={[selectedData.role]}
            permissions={selectedData.role.permissions}
            isFromAccount={true}
            totalPages={1}
            loading={false}
            fetchData={fetchAccountData}
            paginationLayout={['pager']}
          />
        )}
      </Modal>
    </>
  );
}

export default List;
