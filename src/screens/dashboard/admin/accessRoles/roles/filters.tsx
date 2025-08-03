import React, { useContext, useEffect, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { RoleType } from '@/types/ROLE';
import { useFetchRole } from '@/hooks/useRole';
import Button from '@/components/button';
import Modal from '@/components/Modal';
import AddRole from '../add/role';
import SearchFilter from '@/components/filters/search';
import { 
  Panel, 
  FlexboxGrid, 
  Text, 
  Avatar, 
  Badge,
  Tooltip,
  Whisper
} from 'rsuite';
import { UserInfo } from '@rsuite/icons';
import { FilterContext } from '@/context/FilterContext';

interface FilterProps {
  fetchData: () => void;
}

function AccessRoleFilters({ fetchData }: FilterProps) {
  const { translation } = useContext(LanguageContext);
  const [selectedData, setSelectedData] = useState<RoleType>();
  const [searchValue, setSearchValue] = useState('');
  const [modal, setModal] = useState({
    addModal: false,
    detailModal: false,
  });
  const { roles, loadingRoles, fetchRolesData } = useFetchRole("dropdown");
  const { filters } = useContext(FilterContext);

  // Fetch roles with optional search functionality
  const fetchRoles = (searchTerm?: string) => {
    const params = {
      offset: filters?.role?.offset || 0,
      limit: filters?.role?.limit || 100,
      ...(searchTerm && { search: searchTerm }),
    };
    fetchRolesData(params);
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const handleModal = (modal: string, action: boolean) => {
    setModal((prev) => ({
      ...prev,
      [modal]: action,
    }));
  };

  const getTotalStats = () => {
    const systemRoles = roles.filter((role: RoleType) => role.isSystem).length;
    const customRoles = roles.filter((role: RoleType) => !role.isSystem).length;
    return { total: roles.length, system: systemRoles, custom: customRoles };
  };

  const stats = getTotalStats();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 576;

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
  <FlexboxGrid
  justify="space-between"
  align="middle"
  className={isMobile ? 'flex-column gap-3' : 'flex-row'}
>
  {/* Left Section */}
  <FlexboxGrid.Item className={isMobile ? 'w-100 text-center' : ''}>
    <div
      style={{
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        alignItems: 'center',
        gap: isMobile ? '8px' : '16px',
      }}
    >
      <Avatar
        circle
        size="lg"
        style={{
          background: 'rgba(255,255,255,0.2)',
          color: 'white',
          width: isMobile ? '40px' : '48px',
          height: isMobile ? '40px' : '48px',
        }}
      >
        <UserInfo style={{ fontSize: isMobile ? '20px' : '28px' }} />
      </Avatar>
      <div>
        <Text
          style={{
            fontSize: isMobile ? '18px' : '24px',
            fontWeight: 'bold',
            color: 'white',
            display: 'block',
          }}
        >
          {translation.roles_and_permissions || 'Roles & Permissions'}
        </Text>
        <Text
          style={{
            fontSize: isMobile ? '12px' : '14px',
            color: 'rgba(255,255,255,0.9)',
            display: 'block',
          }}
        >
          Manage user roles and access permissions
        </Text>
      </div>
    </div>
  </FlexboxGrid.Item>

  {/* Right Section */}
  <FlexboxGrid.Item className={isMobile ? 'w-100 text-center mt-2' : ''}>
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
        justifyContent: isMobile ? 'center' : 'flex-end',
      }}
    >
      {[
        { label: 'Total Roles', count: stats.total },
        { label: 'System', count: stats.system, color: 'blue' },
        { label: 'Custom', count: stats.custom, color: 'green' },
      ].map((item, idx) => (
        <Badge content={item.count} color={item.color} key={idx}>
          <div
            style={{
              padding: '6px 12px',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '20px',
              border: '1px solid rgba(255,255,255,0.3)',
            }}
          >
            <Text
              style={{
                color: 'white',
                fontSize: isMobile ? '11px' : '12px',
              }}
            >
              {item.label}
            </Text>
          </div>
        </Badge>
      ))}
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
            <SearchFilter
              handleSearchChange={(searchTerm: string) => {
                setSearchValue(searchTerm);
              }}
              searchValue={searchValue}
              loading={loadingRoles}
              data={roles}
              onSearch={fetchRoles}
              placeholder={translation.search + '...' || 'Search roles...'}
              onSelect={(value: string, item: RoleType) => {
                setSelectedData(item);
                setModal((prev) => ({
                  ...prev,
                  detailModal: true,
                }));
              }}
            />
          </FlexboxGrid.Item>
          <FlexboxGrid.Item>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Whisper
                trigger="hover"
                speaker={<Tooltip>Add new role</Tooltip>}
              >
                <Button
                  text={translation.add || "Add Role"}
                  startIcon="add"
                  onClick={() => handleModal('addModal', true)}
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
        show={modal.addModal}
        title={translation.add_role || 'Add Role'}
        handleClose={() => handleModal('addModal', false)}
        size='lg'
      >
        <AddRole
          handleClose={() => handleModal('addModal', false)}
          fetchData={fetchData}
        />
      </Modal>

      <Modal
        show={modal.detailModal}
        title={translation.role_details || 'Role Details'}
        handleClose={() => handleModal('detailModal', false)}
        size='lg'
      >
        <div style={{ 
          padding: '1.5rem',
          background: 'white',
          borderRadius: '8px'
        }}>
          {selectedData && (
            <div>
              <Text size="lg" weight="bold" style={{ display: 'block', marginBottom: '1rem' }}>
                {selectedData.name}
              </Text>
              <Text style={{ display: 'block', marginBottom: '0.5rem', color: '#666' }}>
                {selectedData.description || 'No description available'}
              </Text>
              <Text size="sm" style={{ display: 'block', color: '#888' }}>
                Type: {selectedData.isSystem ? 'System Role' : 'Custom Role'}
              </Text>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}

export default AccessRoleFilters;
