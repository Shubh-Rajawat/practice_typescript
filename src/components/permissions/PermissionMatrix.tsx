import React, { useEffect, useState } from 'react';
import {
  Panel,
  Tag,
  Button,
  FlexboxGrid,
  Text,
  Tooltip,
  Whisper,
  IconButton,
  Loader
} from 'rsuite';
import {
  Shield,
  Edit
} from '@rsuite/icons';
import { fetchPermissionMatrix } from '@/api/roles';
import toastMessage from '@/utils/common/toastMessage';

interface PermissionMatrixProps {
  data?: MatrixData;
  loading?: boolean;
  onRefresh?: () => void;
}

interface MatrixData {
  [module: string]: {
    [action: string]: {
      permissionId: string;
      name: string;
      scope: string;
    };
  };
}

const PermissionMatrix: React.FC<PermissionMatrixProps> = ({
  data: propData,
  loading: propLoading,
  onRefresh
}) => {
  const [matrixData, setMatrixData] = useState<MatrixData>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (propData) {
      setMatrixData(propData);
    } else {
      fetchMatrixData();
    }
  }, [propData]);

  const fetchMatrixData = async () => {
    setLoading(true);
    try {
      const result = await fetchPermissionMatrix({ offset: 0, limit: 100 });
      if (result) {
        setMatrixData(result);
      }
    } catch {
      toastMessage('error', 'Failed to fetch permission matrix');
    } finally {
      setLoading(false);
    }
  };

  const getActionColor = (action: string) => {
    switch (action.toLowerCase()) {
      case 'view':
      case 'read':
        return 'blue';
      case 'create':
      case 'post':
        return 'green';
      case 'update':
      case 'edit':
        return 'orange';
      case 'delete':
        return 'red';
      case 'use':
        return 'violet';
      default:
        return 'cyan';
    }
  };

  const getScopeColor = (scope: string) => {
    switch (scope.toLowerCase()) {
      case 'global':
        return 'red';
      case 'organization':
        return 'orange';
      case 'team':
        return 'blue';
      case 'personal':
        return 'green';
      default:
        return 'cyan';
    }
  };

  const formatModuleName = (module: string) => {
    return module
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const formatActionName = (action: string) => {
    return action.charAt(0).toUpperCase() + action.slice(1);
  };

  const moduleEntries = Object.entries(matrixData);

  if (propLoading || loading) {
    return (
      <Panel>
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <Loader size="lg" content="Loading permission matrix..." />
        </div>
      </Panel>
    );
  }
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 576;


  return (
    <div style={{ padding: isMobile ? '3px ' : '1.5rem' }}>
      {/* Header */}
      <Panel
        header={
          <FlexboxGrid
            justify="space-between"
            align="middle"
            style={{
              flexDirection: 'column',
              gap: '2px',
            }}
            className="flex-md-row d-flex"
          >
            <FlexboxGrid.Item>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Shield style={{ fontSize: '24px', color: '#667eea' }} />
                <div>
                  <Text style={{ fontSize: '20px', fontWeight: 'bold' }}>Permission Matrix</Text>
                  <br />
                  <Text style={{ fontSize: '14px', color: '#666' }}>
                    Manage permissions across modules and roles
                  </Text>
                </div>
              </div>
            </FlexboxGrid.Item>

            <FlexboxGrid.Item>
              <Button
                onClick={onRefresh || fetchMatrixData}
                appearance="primary"
                size="md"
                className="w-100 w-md-auto"
              >
                Refresh Matrix
              </Button>
            </FlexboxGrid.Item>
          </FlexboxGrid>

        }
        bordered
        style={{ marginBottom: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
      >
        <Text style={{ color: '#666' }}>
          This matrix shows all available permissions organized by modules and actions.
          Each permission defines what users with specific roles can do in the system.
        </Text>
      </Panel>

      {/* Permission Matrix Grid */}
      <div style={{ display: 'grid', gap: '1.5rem' }}>
        {moduleEntries.map(([module, actions]) => (
          <Panel
            key={module}
            header={
              <FlexboxGrid
                justify="space-between"
                align="middle"
                className="d-flex flex-column flex-md-row gap-2"
              >
                <FlexboxGrid.Item>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 'bold',
                      }}
                    >
                      {formatModuleName(module).charAt(0)}
                    </div>
                    <Text style={{ fontSize: '18px', fontWeight: '600' }}>
                      {formatModuleName(module)}
                    </Text>
                  </div>
                </FlexboxGrid.Item>

                <FlexboxGrid.Item>
                  <Tag color="blue" className="w-100 w-md-auto text-center">
                    {Object.keys(actions).length} Permissions
                  </Tag>
                </FlexboxGrid.Item>
              </FlexboxGrid>

            }
            bordered
            collapsible
            defaultExpanded
            style={{
              boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
              borderRadius: '12px',
              overflow: 'hidden'
            }}
          >
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1rem',
              padding: '1rem 0'
            }}>
              {Object.entries(actions).map(([action, permission]) => (
                <div
                  key={`${module}-${action}`}
                  style={{
                    border: '1px solid #e0e6ed',
                    borderRadius: '8px',
                    padding: '1rem',
                    background: 'white',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
                    transition: 'all 0.2s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.12)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.04)';
                  }}
                >
                  <FlexboxGrid justify="space-between" align="top" className="flex-wrap">
                    <FlexboxGrid.Item colspan={18}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {/* Action & Tag */}
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            gap: '8px',
                          }}
                        >
                          <Text
                            style={{
                              fontWeight: '600',
                              fontSize: '16px',
                              wordBreak: 'break-word',
                            }}
                          >
                            {formatActionName(action)}
                          </Text>
                          <Tag
                            color={getActionColor(action)}
                            style={{
                              maxWidth: '100%',
                              wordBreak: 'break-word',
                              fontSize: '12px',
                              whiteSpace: 'normal',
                            }}
                          >
                            {action.toUpperCase()}
                          </Tag>
                        </div>

                        {/* Permission Name */}
                        <Text style={{ fontSize: '14px', color: '#666', wordBreak: 'break-word' }}>
                          {permission.name}
                        </Text>

                        {/* Scope Tag */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Text style={{ fontSize: '12px', color: '#999' }}>Scope:</Text>
                          <Tag
                            color={getScopeColor(permission.scope)}
                            style={{ fontSize: '11px' }}
                          >
                            {permission.scope.toUpperCase()}
                          </Tag>
                        </div>
                      </div>
                    </FlexboxGrid.Item>

                    {/* Right Side: ID + Actions */}
                    <FlexboxGrid.Item colspan={6}>
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'flex-end',
                          gap: '4px',
                          wordBreak: 'break-word',
                          width: '100%',
                          maxWidth: '100%',
                        }}
                      >
                        {/* Permission ID Tooltip */}
                        <Whisper
                          speaker={
                            <Tooltip placement="bottomEnd">
                              Permission ID: {permission.permissionId}
                            </Tooltip>
                          }
                          trigger="hover"
                        >
                          <Text
                            style={{
                              fontSize: '10px',
                              color: '#999',
                              fontFamily: 'monospace',
                              overflowWrap: 'break-word',
                            }}
                          >
                            {permission.permissionId.slice(-8)}...
                          </Text>
                        </Whisper>

                        {/* Edit Button (stay inside bounds) */}
                        <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%' }}>
                          <Whisper speaker={<Tooltip>Edit Permission</Tooltip>} trigger="hover">
                            <IconButton
                              icon={<Edit />}
                              size="xs"
                              appearance="subtle"
                              style={{ maxWidth: '100%' }}
                            />
                          </Whisper>
                        </div>
                      </div>
                    </FlexboxGrid.Item>
                  </FlexboxGrid>


                </div>
              ))}
            </div>
          </Panel>
        ))}
      </div>

      {/* Empty State */}
      {moduleEntries.length === 0 && (
        <Panel style={{ textAlign: 'center', padding: '3rem' }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: '#f5f5f5',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1rem'
          }}>
            <Shield style={{ fontSize: '40px', color: '#999' }} />
          </div>
          <Text style={{ fontSize: '18px', color: '#999' }}>No permissions found</Text>
          <br />
          <Text style={{ fontSize: '14px', color: '#999' }}>
            The permission matrix will appear here once permissions are configured.
          </Text>
          <div style={{ marginTop: '1rem' }}>
            <Button
              appearance="primary"
              onClick={onRefresh || fetchMatrixData}
            >
              Refresh Matrix
            </Button>
          </div>
        </Panel>
      )}

      {/* Legend */}
      <Panel
        header="Legend"
        bordered
        style={{
          marginTop: '2rem',
          background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
        }}
      >
        <FlexboxGrid justify="space-between">
          <FlexboxGrid.Item colspan={12}>
            <Text style={{ fontWeight: '600', fontSize: '14px', marginBottom: '0.5rem' }}>
              Action Types:
            </Text>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Tag color="blue">VIEW</Tag>
              <Tag color="green">CREATE</Tag>
              <Tag color="orange">UPDATE</Tag>
              <Tag color="red">DELETE</Tag>
              <Tag color="violet">USE</Tag>
            </div>
          </FlexboxGrid.Item>

          <FlexboxGrid.Item colspan={12}>
            <Text style={{ fontWeight: '600', fontSize: '14px', marginBottom: '0.5rem' }}>
              Permission Scopes:
            </Text>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Tag color="red">GLOBAL</Tag>
              <Tag color="orange">ORGANIZATION</Tag>
              <Tag color="blue">TEAM</Tag>
              <Tag color="green">PERSONAL</Tag>
            </div>
          </FlexboxGrid.Item>
        </FlexboxGrid>
      </Panel>
    </div>
  );
};

export default PermissionMatrix; 