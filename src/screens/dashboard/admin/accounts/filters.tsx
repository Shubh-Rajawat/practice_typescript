import React, { useContext, useEffect, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { AccountType } from '@/types/Account';
import { useFetchAccounts } from '@/hooks/useAccounts';
import useExportData from '@/hooks/useExport';
import Button from '@/components/button';
import Modal from '@/components/Modal';
import AddAccount from './add';
import Profile from '@/components/profile';
import SearchFilter from '@/components/filters/search';
import InstitutionFilter from '@/components/filters/institution';
import { 
  Panel, 
  FlexboxGrid, 
  Text, 
  Avatar, 
  Badge,
  Tooltip,
  Whisper,
  IconButton
} from 'rsuite';
import { FileDownload, UserInfo } from '@rsuite/icons';

interface FilterProps {
  data: AccountType[];
  loading: boolean;
  fetchData: () => void;
}

function AccountFilters({ fetchData }: FilterProps) {
  const { translation } = useContext(LanguageContext);
  const [selectedData, setSelectedData] = useState<AccountType>();
  const [searchValue, setSearchValue] = useState('');
  const [modal, setModal] = useState({
    accountModal: false,
    profileModal: false,
  });
  const { accountsData, fetchAccountData, loadingAccounts } = useFetchAccounts("dropdown");
  const { exporting, exportData } = useExportData();

  // Fetch accounts with optional search functionality
  const fetchAccounts = (searchTerm?: string) => {
    const params = {
      offset: 0,
      limit: 100,
      ...(searchTerm && { search: searchTerm }),
    };
    fetchAccountData(params);
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  const handleModal = (modal: string, action: boolean) => {
    setModal((prev) => ({
      ...prev,
      [modal]: action,
    }));
  };

  const formateAccountsData = () => {
    return accountsData?.map((el: AccountType) => {
      return {
        firstName: el.firstName,
        lastName: el.lastName,
        phoneNumber: el.phoneNumber,
        email: el.email,
        center: (el as unknown as { center?: { name: string } })?.center?.name,
        accessRole: (el as unknown as { accessRole?: { name: string } })?.accessRole?.name,
      };
    });
  };

  const getTotalStats = () => {
    const activeUsers = accountsData.filter((user: AccountType) => user.status === 'active').length;
    const inactiveUsers = accountsData.filter((user: AccountType) => user.status === 'inactive').length;
    return { total: accountsData.length, active: activeUsers, inactive: inactiveUsers };
  };

  const stats = getTotalStats();

  console.log("accountsData", accountsData);
  
  return (
    <>
      {/* Header */}
      <Panel 
        style={{ 
          marginBottom: '1.5rem', 
          background: 'linear-gradient(135deg, #0D47A1 0%, #0fa8e8 100%)',
          border: 'none',
          borderRadius: '12px'
        }}
      >
        <FlexboxGrid justify="space-between" align="middle">
          <FlexboxGrid.Item>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Avatar 
                circle 
                size="lg"
                style={{ 
                  background: 'rgba(255,255,255,0.2)', 
                  color: 'white'
                }}
              >
                <UserInfo style={{ fontSize: '28px' }} />
              </Avatar>
              <div>
                <Text style={{ 
                  fontSize: '24px', 
                  fontWeight: 'bold', 
                  color: 'white',
                  display: 'block'
                }}>
                  {translation.accounts || 'User Management'}
                </Text>
                <Text style={{ 
                  fontSize: '14px', 
                  color: 'rgba(255,255,255,0.9)',
                  display: 'block'
                }}>
                  Manage user accounts, roles, and permissions
                </Text>
              </div>
            </div>
          </FlexboxGrid.Item>
          <FlexboxGrid.Item>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              {/* Stats Badges */}
              <Badge content={stats.total}>
                <div style={{
                  padding: '8px 16px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  border: '1px solid rgba(255,255,255,0.3)'
                }}>
                  <Text style={{ color: 'white', fontSize: '12px' }}>
                    Total Users
                  </Text>
                </div>
              </Badge>
              <Badge content={stats.active} color="green">
                <div style={{
                  padding: '8px 16px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  border: '1px solid rgba(255,255,255,0.3)'
                }}>
                  <Text style={{ color: 'white', fontSize: '12px' }}>
                    Active
                  </Text>
                </div>
              </Badge>
              <Badge content={stats.inactive} color="orange">
                <div style={{
                  padding: '8px 16px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  border: '1px solid rgba(255,255,255,0.3)'
                }}>
                  <Text style={{ color: 'white', fontSize: '12px' }}>
                    Inactive
                  </Text>
                </div>
              </Badge>
            </div>
          </FlexboxGrid.Item>
        </FlexboxGrid>
      </Panel>

      {/* Controls Panel */}
      <Panel 
        bordered 
        style={{ 
          marginBottom: '1.5rem', 
          background: 'white',
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}
      >
        <FlexboxGrid justify="space-between" align="middle">
          <FlexboxGrid.Item colspan={10} style={{ display: 'flex', gap: '10px' }}>
            <InstitutionFilter />
            <SearchFilter
              handleSearchChange={(searchTerm: string) => {
                setSearchValue(searchTerm);
              }}
              searchValue={searchValue}
              loading={loadingAccounts}
              data={accountsData}
              onSearch={fetchAccounts}
              placeholder={translation.search_account || 'Search users...'}
              onSelect={(value: string, item: AccountType) => {
                setSelectedData(item);
                setModal((prev) => ({
                  ...prev,
                  profileModal: true,
                }));
              }}
            />
          </FlexboxGrid.Item>
          <FlexboxGrid.Item>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Whisper
                trigger="hover"
                speaker={<Tooltip>Export user data</Tooltip>}
              >
                <IconButton
                  icon={<FileDownload />}
                  onClick={() =>
                    exportData({
                      data: formateAccountsData(),
                      format: 'csv',
                      filename: 'Accounts',
                    })
                  }
                  appearance="subtle"
                  loading={exporting}
                  size="md"
                />
              </Whisper>
              <Whisper
                trigger="hover"
                speaker={<Tooltip>Add new user</Tooltip>}
              >
                <Button
                  text="Add User"
                  startIcon="add"
                  onClick={() => handleModal('accountModal', true)}
                  size="md"
                  appearance="primary"
                />
              </Whisper>
            </div>
          </FlexboxGrid.Item>
        </FlexboxGrid>
      </Panel>

      {/* Modals */}
      <Modal
        show={modal.accountModal}
        title={translation.account || 'Account Management'}
        handleClose={() => handleModal('accountModal', false)}
        size='lg'
      >
        <AddAccount
          handleClose={() => handleModal('accountModal', false)}
          getData={fetchData}
        />
      </Modal>

      <Modal
        show={modal.profileModal}
        title={translation.user_profile || 'User Profile'}
        handleClose={() => handleModal('profileModal', false)}
        size='lg'
      >
        <div style={{ 
          padding: '1.5rem',
          background: 'white',
          borderRadius: '8px'
        }}>
          <Profile {...selectedData} />
        </div>
      </Modal>
    </>
  );
}

export default AccountFilters;
