import React, { useContext, useEffect, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { useFetchRole } from '@/hooks/useRole';
import Button from '@/components/button';
import Modal from '@/components/Modal';
import AddAccessRight from '../add/accessRight';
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

function AccessRightFilters({ fetchData }: FilterProps) {
  const { translation } = useContext(LanguageContext);
  const [selectedData, setSelectedData] = useState<any>();
  const [searchValue, setSearchValue] = useState('');
  const [modal, setModal] = useState({
    addModal: false,
    detailModal: false,
  });
  const { permissions, loadingRoles, fetchPermissionsData } = useFetchRole();
  const { filters } = useContext(FilterContext);

  // Fetch permissions with optional search functionality
  const fetchPermissions = (searchTerm?: string) => {
    const params = {
      offset: filters?.permission?.offset || 0,
      limit: filters?.permission?.limit || 100,
      ...(searchTerm && { search: searchTerm }),
    };
    fetchPermissionsData(params);
  };

  useEffect(() => {
    fetchPermissions();
  }, []);

  const handleModal = (modal: string, action: boolean) => {
    setModal((prev) => ({
      ...prev,
      [modal]: action,
    }));
  };

  const getTotalStats = () => {
    const viewPermissions = permissions.filter((perm: any) => perm.action === 'view').length;
    const createPermissions = permissions.filter((perm: any) => perm.action === 'create').length;
    const updatePermissions = permissions.filter((perm: any) => perm.action === 'update').length;
    const deletePermissions = permissions.filter((perm: any) => perm.action === 'delete').length;
    return { 
      total: permissions.length, 
      view: viewPermissions, 
      create: createPermissions,
      update: updatePermissions,
      delete: deletePermissions
    };
  };

  const stats = getTotalStats();

  return (
    <>
      {/* Header */}
      <Panel 
        style={{ 
          marginBottom: '1.5rem', 
          background: 'linear-gradient(135deg, #078ece 0%, #0a9df0 100%)',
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
                  {translation.permissions || 'Permissions'}
                </Text>
                <Text style={{ 
                  fontSize: '14px', 
                  color: 'rgba(255,255,255,0.9)',
                  display: 'block'
                }}>
                  Manage system permissions and access rights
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
                    Total
                  </Text>
                </div>
              </Badge>
              <Badge content={stats.view} color="blue">
                <div style={{
                  padding: '8px 16px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  border: '1px solid rgba(255,255,255,0.3)'
                }}>
                  <Text style={{ color: 'white', fontSize: '12px' }}>
                    View
                  </Text>
                </div>
              </Badge>
              <Badge content={stats.create} color="green">
                <div style={{
                  padding: '8px 16px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  border: '1px solid rgba(255,255,255,0.3)'
                }}>
                  <Text style={{ color: 'white', fontSize: '12px' }}>
                    Create
                  </Text>
                </div>
              </Badge>
              <Badge content={stats.update} color="orange">
                <div style={{
                  padding: '8px 16px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  border: '1px solid rgba(255,255,255,0.3)'
                }}>
                  <Text style={{ color: 'white', fontSize: '12px' }}>
                    Update
                  </Text>
                </div>
              </Badge>
              <Badge content={stats.delete} color="red">
                <div style={{
                  padding: '8px 16px',
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '20px',
                  border: '1px solid rgba(255,255,255,0.3)'
                }}>
                  <Text style={{ color: 'white', fontSize: '12px' }}>
                    Delete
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
            <SearchFilter
              handleSearchChange={(searchTerm: string) => {
                setSearchValue(searchTerm);
              }}
              searchValue={searchValue}
              loading={loadingRoles}
              data={permissions}
              onSearch={fetchPermissions}
              placeholder={translation.search + '...' || 'Search permissions...'}
              onSelect={(value: string, item: any) => {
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
                speaker={<Tooltip>Add new permission</Tooltip>}
              >
                <Button
                  text={translation.add || "Add Permission"}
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
        title={translation.add_permission || 'Add Permission'}
        handleClose={() => handleModal('addModal', false)}
        size='lg'
      >
        <AddAccessRight
          handleClose={() => handleModal('addModal', false)}
          fetchData={fetchData}
        />
      </Modal>

      <Modal
        show={modal.detailModal}
        title={translation.permission_details || 'Permission Details'}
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
              <Text size="sm" style={{ display: 'block', color: '#888', marginBottom: '0.5rem' }}>
                Resource: {selectedData.resource}
              </Text>
              <Text size="sm" style={{ display: 'block', color: '#888', marginBottom: '0.5rem' }}>
                Action: {selectedData.action}
              </Text>
              <Text size="sm" style={{ display: 'block', color: '#888' }}>
                Scope: {selectedData.scope}
              </Text>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}

export default AccessRightFilters;
