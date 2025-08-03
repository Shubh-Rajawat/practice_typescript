/* eslint-disable @typescript-eslint/no-explicit-any */
import Table from '@/components/table';
import {
  FlexboxGrid,
  IconButton,
  Table as LibTable,
  Panel,
  Tooltip,
  Whisper,
  Tag,
  Button,
  Avatar,
  Badge
} from 'rsuite';
import { List as RList, Text } from 'rsuite';
import { Shield } from '@rsuite/icons';

import { useContext, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { ActionCell } from '@/components/table/actions';
import { ActionType } from '@/types/Table';
import { onSort } from '@/utils/common/sort';
import Modal from '@/components/Modal';
import AddRole from '../add/role';
import { RoleType } from '@/types/ROLE';
import DeleteData from '@/components/Modal/DeleteModal';
import { FilterContext } from '@/context/FilterContext';
import { get } from 'lodash';
import useScreenSize from '@/hooks/useScreenSize';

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
  const { rowData, dataKey } = props;
  
  if (dataKey === 'name') {
    return (
      <Cell {...props} style={{ padding: '12px 16px' }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '12px'
        }}>
          <Avatar 
            size="sm" 
            circle
            style={{ 
              background: `linear-gradient(135deg, ${
                ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'][
                  Math.abs(value?.charCodeAt(0) || 0) % 6
                ]
              } 0%, ${
                ['#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#667eea'][
                  Math.abs(value?.charCodeAt(0) || 0) % 6
                ]
              } 100%)`,
              color: 'white',
              fontWeight: 'bold',
              fontSize: '14px',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {value?.charAt(0)?.toUpperCase() || 'R'}
          </Avatar>
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column',
            justifyContent: 'center',
            minHeight: '32px'
          }}>
            <Text style={{ 
              fontWeight: '600', 
              fontSize: '14px', 
              lineHeight: '1.2',
              margin: 0
            }}>
              {value || 'Unnamed Role'}
            </Text>
            <Text style={{ 
              fontSize: '12px', 
              color: '#999', 
              lineHeight: '1.2',
              margin: '2px 0 0 0'
            }}>
              Role ID: {rowData.roleId || rowData.id || rowData._id || 'N/A'}
            </Text>
          </div>
        </div>
      </Cell>
    );
  }

  if (dataKey === 'description') {
    return (
      <Cell {...props} style={{ padding: 16 }}>
        <Text size="sm">
          {value || 'No description provided'}
        </Text>
      </Cell>
    );
  }

  if (dataKey === 'status' || dataKey === 'isActive') {
    const isActive = dataKey === 'isActive' ? value : value === 'active';
    return (
      <Cell {...props} style={{ padding: 16 }}>
        <Tag 
          color={isActive ? 'green' : 'red'}
          size="sm"
        >
          {isActive ? 'Active' : 'Inactive'}
        </Tag>
      </Cell>
    );
  }

  return (
    <Cell {...props} style={{ padding: 16 }}>
      {value}
    </Cell>
  );
};

function List({
  data,
  permissions,
  isFromAccount,
  fetchData,
  paginationLayout,
  loading,
  totalPages,
}: ListProps) {
  const { translation } = useContext(LanguageContext);
  const [sortColumn, setSortColumn] = useState<keyof RoleType>();
  const [sortType, setSortType] = useState<string | undefined>(undefined);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [selectedData, setSelectedData] = useState<RoleType>();
  const { setFilters } = useContext(FilterContext);
  const [modal, setModal] = useState({
    addModal: false,
    deleteModal: false,
    viewModal: false,
  });
  // const navigate = useNavigate();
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

  const handleModal = (modal: string, action: boolean, item?: RoleType) => {
    setModal((prev) => ({
      ...prev,
      [modal]: action,
    }));

    if (item) {
      setSelectedData(item);
    }
  };

  const actions: ActionType[] = [
    {
      name: translation.view || 'View',
      icon: 'visibility',
      onClick: (rowData: any) => handleModal('viewModal', true, rowData),
    },
    {
      name: translation.edit,
      icon: 'edit',
      onClick: (rowData: any) => handleModal('addModal', true, rowData),
    },
    {
      name: translation.delete,
      icon: 'delete',
      onClick: (rowData: any) => handleModal('deleteModal', true, rowData),
    },
  ];

  console.log('******************data in the roles', selectedData);
  const { isTablet, isPhone } = useScreenSize();

  return (
    <div>
      <div style={{ margin: '0 1.5rem 1.5rem 1.5rem' }}>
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
        <Column fullText sortable flexGrow={2} resizable>
          <HeaderCell className="textBold">{translation.name}</HeaderCell>
          <CompactCell dataKey="name" />
        </Column>

        <Column flexGrow={2} fullText sortable resizable>
          <HeaderCell className="textBold">{translation.value}</HeaderCell>
          <CompactCell dataKey="description" />
        </Column>

        <Column flexGrow={1}>
          <HeaderCell className="textBold">{translation.action}</HeaderCell>
          <ActionCell actions={actions} />
        </Column>
        </Table>
      </div>

      {isFromAccount && (
        <div style={{ margin: '0 1.5rem 1.5rem 1.5rem' }}>
          <Panel
            header={
              <FlexboxGrid justify="space-between" align="middle">
                <FlexboxGrid.Item>
                  <Text weight="semibold" size="lg">
                    <Shield style={{ marginRight: '8px' }} />
                    Permissions ({permissions?.length})
                  </Text>
                </FlexboxGrid.Item>
                <FlexboxGrid.Item>
                  <Whisper
                    trigger="hover"
                    speaker={
                      <Tooltip>
                        Permissions define what actions this user can perform
                      </Tooltip>
                    }
                  >
                    <IconButton icon={<Shield />} size="sm" appearance="subtle" />
                  </Whisper>
                </FlexboxGrid.Item>
              </FlexboxGrid>
            }
            bordered
          >
          <RList hover size="sm">
            {permissions?.map((permission: any, index: number) => (
              <RList.Item key={index} index={index}>
                <FlexboxGrid justify="space-between" align="middle">
                  <FlexboxGrid.Item colspan={14}>
                    <div>
                      <Text weight="medium">{permission.name}</Text>
                      <br />
                      <Text size="sm" color="violet">
                        Resource: {permission.resource}
                      </Text>
                    </div>
                  </FlexboxGrid.Item>
                  {/* <FlexboxGrid.Item colspan={10}>
                  <FlexboxGrid justify="end">
                    <Stack spacing={6}>
                      <Tag color={getActionColor(permission.action)} size="sm">
                        {permission.action}
                      </Tag>
                      <Tag color="orange" size="sm">
                        {permission.scope}
                      </Tag>
                    </Stack>
                  </FlexboxGrid>
                </FlexboxGrid.Item> */}
                </FlexboxGrid>
              </RList.Item>
            ))}
          </RList>
          </Panel>
        </div>
      )}
      <Modal
        show={modal.addModal}
        title={translation.role}
        handleClose={() => handleModal('addModal', false)}
      >
        <AddRole
          handleClose={() => handleModal('addModal', false)}
          fetchData={fetchData}
          selectedData={selectedData}
        />
      </Modal>
      <Modal
        show={modal.deleteModal}
        title={translation.delete_data}
        handleClose={() => handleModal('deleteModal', false)}
      >
        {selectedData && (
          <DeleteData
            secretText={selectedData?.name || ''}
            handleCloseModal={() => handleModal('deleteModal', false)}
            url={`/configuration/roles/${selectedData?._id}`}
            refreshListData={fetchData}
            data={{
              roleId: selectedData?._id,
            }}
          />
        )}
      </Modal>

      {/* Enhanced Role View Modal */}
      <Modal
        show={modal.viewModal}
        title=""
        handleClose={() => handleModal('viewModal', false)}
        size="lg"
      >
        {selectedData && (
          <div style={{ padding: 0 }}>
            {/* Modal Header */}
            <div style={{
              background: 'linear-gradient(135deg, #078ece 0%, #0a9df0 100%)',
               padding: isPhone ? "10px 5px ": '2rem',
              color: 'white',
              borderRadius: '6px 6px 0 0'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Avatar 
                  size="lg"
                  circle
                  style={{ 
                    background: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    fontSize: '24px',
                    fontWeight: 'bold'
                  }}
                >
                  {selectedData.name?.charAt(0)?.toUpperCase() || 'R'}
                </Avatar>
                <div>
                  <Text style={{ fontSize: '24px', fontWeight: 'bold', color: 'white', margin: 0 }}>
                    {selectedData.name}
                  </Text>
                  <Text style={{ fontSize: '14px', color: 'rgba(255,255,255,0.9)', margin: '4px 0 0 0' }}>
                    {selectedData.roleType || 'Role Type Not Specified'}
                  </Text>
                  <div style={{ marginTop: '8px' }}>
                    <Tag 
                      color={selectedData.isActive ? 'green' : 'red'}
                      style={{ 
                        background: selectedData.isActive ? 'rgba(40, 167, 69, 0.9)' : 'rgba(220, 53, 69, 0.9)',
                        border: 'none',
                        color: 'white'
                      }}
                    >
                      {selectedData.isActive ? 'Active' : 'Inactive'}
                    </Tag>
                    {selectedData.isSystem && (
                      <Tag 
                        style={{ 
                          background: 'rgba(255,255,255,0.2)',
                          border: 'none',
                          color: 'white',
                          marginLeft: '8px'
                        }}
                      >
                        System Role
                      </Tag>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div style={{ padding: isPhone ? "10px 5px ": '2rem' }}>
              {/* Role Information Card */}
              <div style={{
                background: 'white',
                border: '1px solid #e0e6ed',
                borderRadius: '12px',
                padding: '1.5rem',
                marginBottom: '1.5rem',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
              }}>
                <Text style={{ fontSize: '18px', fontWeight: '600', color: '#333', marginBottom: '1rem' }}>
                  Role Information
                </Text>
                
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                  gap: '1.5rem'
                }}>
                  <div style={{
                    padding: '1rem',
                    background: '#f8f9fa',
                    borderRadius: '8px',
                    border: '1px solid #e9ecef'
                  }}>
                    <Text style={{ fontSize: '12px', fontWeight: '600', color: '#6c757d', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Role ID
                    </Text>
                    <Text style={{ 
                      fontSize: '14px', 
                      fontFamily: 'monospace', 
                      color: '#495057',
                      marginTop: '4px',
                      wordBreak: 'break-all'
                    }}>
                      {selectedData.roleId || 'N/A'}
                    </Text>
                  </div>

                  <div style={{
                    padding: '1rem',
                    background: '#f8f9fa',
                    borderRadius: '8px',
                    border: '1px solid #e9ecef'
                  }}>
                    <Text style={{ fontSize: '12px', fontWeight: '600', color: '#6c757d', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Created Date
                    </Text>
                    <Text style={{ fontSize: '14px', color: '#495057', marginTop: '4px' }}>
                      {selectedData.createdAt ? new Date(selectedData.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      }) : 'N/A'}
                    </Text>
                  </div>

                  <div style={{
                    padding: '1rem',
                    background: '#f8f9fa',
                    borderRadius: '8px',
                    border: '1px solid #e9ecef',
                    gridColumn: selectedData.description ? '1 / -1' : 'auto'
                  }}>
                    <Text style={{ fontSize: '12px', fontWeight: '600', color: '#6c757d', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Description
                    </Text>
                    <Text style={{ fontSize: '14px', color: '#495057', marginTop: '4px', lineHeight: '1.5' }}>
                      {selectedData.description || 'No description provided'}
                    </Text>
                  </div>
                </div>
              </div>

              {/* Permissions Section */}
              {selectedData.permissions && Array.isArray(selectedData.permissions) && selectedData.permissions.length > 0 && (
                <div style={{
                  background: 'white',
                  border: '1px solid #e0e6ed',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <Text style={{ fontSize: '18px', fontWeight: '600', color: '#333' }}>
                      Permissions
                    </Text>
                    <Badge content={selectedData.permissions.length}>
                      <Tag color="blue">
                        {selectedData.permissions.length} Permission{selectedData.permissions.length !== 1 ? 's' : ''}
                      </Tag>
                    </Badge>
                  </div>
                  
                  <div
  style={{
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '1rem',
  }}
  className="d-grid d-md-grid"
>
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '1rem',
    }}
  >
    {selectedData.permissions.map((permission: any, index: number) => (
      <div
        key={permission.permissionId || index}
        style={{
          padding: '1.25rem',
          border: '1px solid #e0e6ed',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
          transition: 'all 0.2s ease',
          cursor: 'pointer',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        {/* Top: Name & Action */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '0.75rem',
          }}
        >
          <Text
            style={{
              fontWeight: '600',
              fontSize: '15px',
              color: '#333',
              lineHeight: '1.3',
            }}
          >
            {permission.name}
          </Text>
          <Tag
            color={
              permission.action === 'view'
                ? 'blue'
                : permission.action === 'use'
                ? 'green'
                : 'violet'
            }
            size="sm"
          >
            {permission.action?.toUpperCase()}
          </Tag>
        </div>

        {/* Resource */}
        <div style={{ marginBottom: '0.75rem' }}>
          <Text
            style={{
              fontSize: '13px',
              color: '#6c757d',
              lineHeight: '1.4',
            }}
          >
            <strong>Resource:</strong> {permission.resource?.replace(/_/g, ' ')}
          </Text>
        </div>

        {/* Scope & ID */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Tag
            color={
              permission.scope === 'global'
                ? 'red'
                : permission.scope === 'organization'
                ? 'orange'
                : 'cyan'
            }
            size="sm"
          >
            {permission.scope?.toUpperCase()} SCOPE
          </Tag>
          <Text
            style={{
              fontSize: '11px',
              color: '#adb5bd',
              fontFamily: 'monospace',
              background: '#f1f3f4',
              padding: '2px 6px',
              borderRadius: '4px',
            }}
          >
            {permission.permissionId?.slice(-8)}
          </Text>
        </div>

        {/* Description */}
        {permission.description && (
          <div
            style={{
              marginTop: '0.75rem',
              paddingTop: '0.75rem',
              borderTop: '1px solid #e9ecef',
            }}
          >
            <Text
              style={{
                fontSize: '12px',
                color: '#6c757d',
                fontStyle: 'italic',
              }}
            >
              {permission.description}
            </Text>
          </div>
        )}
      </div>
    ))}
  </div>
</div>

                </div>
              )}

              {/* No Permissions Message */}
              {(!selectedData.permissions || selectedData.permissions.length === 0) && (
                <div style={{
                  background: 'white',
                  border: '1px solid #e0e6ed',
                  borderRadius: '12px',
                  padding: '3rem',
                  textAlign: 'center',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                }}>
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem'
                  }}>
                    <Shield style={{ fontSize: '36px', color: '#adb5bd' }} />
                  </div>
                  <Text style={{ fontSize: '18px', color: '#6c757d', marginBottom: '0.5rem' }}>
                    No Permissions Assigned
                  </Text>
                  <Text style={{ fontSize: '14px', color: '#adb5bd' }}>
                    This role currently has no permissions assigned to it.
                  </Text>
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default List;
