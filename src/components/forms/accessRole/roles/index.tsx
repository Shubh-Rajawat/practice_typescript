import React, { useContext, useEffect, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import Input from '@/components/input';
import Button from '@/components/button';
import { 
  Modal, 
  Text, 
  Panel, 
  FlexboxGrid, 
  Checkbox, 
  Tag, 
  Loader,
  Divider,
  Avatar,
  Badge,
  Tooltip,
  Whisper,
  Toggle
} from 'rsuite';
import { Shield } from '@rsuite/icons';
import { fetchPermissions } from '@/api/roles';
import toastMessage from '@/utils/common/toastMessage';
import useScreenSize from '@/hooks/useScreenSize';


interface FormTypes {
  errors: Record<string, string>;
  handleSubmit: () => void;
  isSubmitting: boolean;
  values: {
    name?: string;
    description?: string;
    isActive?: boolean;
    permissions?: Permission[];
    [key: string]: unknown;
  };
  handleClose: () => void;
  setFieldValue: (field: string, value: string | string[] | boolean) => void;
  isEditMode?: boolean;
}

interface Permission {
  _id: string;
  permissionId: string;
  name: string;
  resource: string;
  action: string;
  scope: string;
  description?: string;
}

export default function RoleForm({
  errors,
  handleSubmit,
  isSubmitting,
  values,
  handleClose,
  setFieldValue,
  isEditMode = false,
}: FormTypes) {
  const { translation } = useContext(LanguageContext);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

  useEffect(() => {
    if (!isEditMode) {
      fetchPermissionsData();
    }
  }, [isEditMode]);

  useEffect(() => {
    if (values.permissions && Array.isArray(values.permissions)) {
      const permissionIds = values.permissions.map((p: Permission) => p.permissionId || p._id);
      setSelectedPermissions(permissionIds);
    }
  }, [values.permissions]);

  const fetchPermissionsData = async () => {
    setLoading(true);
    try {
      const response = await fetchPermissions({ offset: 0, limit: 1000 });
      if (response && response.data) {
        setPermissions(response.data);
      } else if (response && Array.isArray(response)) {
        setPermissions(response);
      }
    } catch {
      toastMessage('error', 'Failed to load permissions');
    } finally {
      setLoading(false);
    }
  };

  const handlePermissionToggle = (permissionId: string) => {
    const updatedPermissions = selectedPermissions.includes(permissionId)
      ? selectedPermissions.filter(id => id !== permissionId)
      : [...selectedPermissions, permissionId];
    
    setSelectedPermissions(updatedPermissions);
    setFieldValue('permissionIds', updatedPermissions);
  };

  const getPermissionsByResource = () => {
    const grouped: { [key: string]: Permission[] } = {};
    permissions.forEach(permission => {
      const resource = permission.resource || 'general';
      if (!grouped[resource]) {
        grouped[resource] = [];
      }
      grouped[resource].push(permission);
    });
    return grouped;
  };

  const getActionColor = (action: string) => {
    switch (action?.toLowerCase()) {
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

  const groupedPermissions = getPermissionsByResource();
  const { isTablet, isPhone } = useScreenSize();

  return (
    <>
      <style>
        {`
          .role-form-modal {
            display: flex;
            flex-direction: column;
            height: 100%;
            overflow: hidden;
          }
          .role-form-content {
            flex: 1;
            overflow-y: auto;
            -webkit-overflow-scrolling: touch; /* Smooth scrolling on mobile */
          }
          @media (max-width: 576px) {
            .role-form-modal {
              max-height: 100vh !important;
              margin: 0 !important;
              // width: 100vw !important;
            }
            .role-form-header {
              padding: 1rem 5px !important;
            }
            .role-form-header .rs-avatar {
              width: 36px !important;
              height: 36px !important;
            }
            .role-form-header .rs-avatar svg {
              font-size: 18px !important;
            }
            .role-form-header-text {
              font-size: 16px !important;
            }
            .role-form-subtext {
              font-size: 12px !important;
            }
            .role-form-content {
              padding: 1rem 5px !important;
            }
            .permission-grid {
              grid-template-columns: 1fr !important;
            }
            .permission-item {
              padding: 0.5rem !important;
            }
            .permission-checkbox {
              padding: 8px !important;
            }
            .rs-modal-footer {
              padding: 0.75rem !important;
            }
            .rs-btn {
              padding: 8px 12px !important;
              font-size: 14px !important;
            }
          }
        `}
      </style>
      <div className="role-form-modal">
        {/* Header */}
        <div className="role-form-header" style={{
          padding: '1.5rem',
          background: 'linear-gradient(135deg, #078ece 0%, #0a9df0 100%)',
          color: 'white',
          borderRadius: '8px 8px 0 0',
          flexShrink: 0
        }}>
      <FlexboxGrid
  justify="space-between"
  align="middle"
  className="d-flex flex-column flex-md-row gap-3"
>
  <FlexboxGrid.Item>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <Avatar 
        circle 
        style={{ 
          background: 'rgba(255,255,255,0.2)', 
          color: 'white',
          width: '48px',
          height: '48px'
        }}
      >
        <Shield style={{ fontSize: '24px' }} />
      </Avatar>
      <div>
        <Text
          className="role-form-header-text"
          style={{ fontSize: '20px', fontWeight: 'bold', color: 'white' }}
        >
          {isEditMode ? 'Edit Role' : 'Create New Role'}
        </Text>
        <br />
        <Text
          className="role-form-subtext"
          style={{ fontSize: '14px', color: 'rgba(255,255,255,0.9)' }}
        >
          {isEditMode 
            ? 'Modify role information and status' 
            : 'Define role permissions and access rights'
          }
        </Text>
      </div>
    </div>
  </FlexboxGrid.Item>

  <FlexboxGrid.Item>
    {isEditMode ? (
      <div
        className="w-100 w-md-auto text-center"
        style={{
          padding: '8px 16px',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '20px',
          border: '1px solid rgba(255,255,255,0.3)'
        }}
      >
        <Text style={{ color: 'white', fontSize: '12px' }}>
          Edit Mode
        </Text>
      </div>
    ) : (
      <Badge content={selectedPermissions.length}>
        <div
          className="w-100 w-md-auto text-center"
          style={{
            padding: '8px 16px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '20px',
            border: '1px solid rgba(255,255,255,0.3)'
          }}
        >
          <Text style={{ color: 'white', fontSize: '12px' }}>
            Permissions Selected
          </Text>
        </div>
      </Badge>
    )}
  </FlexboxGrid.Item>
</FlexboxGrid>

        </div>

        {/* Form Content */}
        <div className="role-form-content" style={{
           padding: '1.5rem', flex: 1, overflowY: 'auto' }}>
          {/* Basic Information */}
          <Panel header="Basic Information" bordered style={{ marginBottom: '1rem' }}>
            <div className="row g-3">
              <div className={isEditMode ? 'col-12 col-md-4' : 'col-12 col-md-6'}>
                <Input
                  name="name"
                  label={translation.name}
                  placeholder="Enter role name"
                  required
                  value={values.name || ''}
                  onChange={(value: string) => setFieldValue('name', value)}
                  error={errors.name}
                />
              </div>
              <div className={isEditMode ? 'col-12 col-md-4' : 'col-12 col-md-6'}>
                <Input
                  name="description"
                  label={translation.description}
                  placeholder="Enter role description"
                  value={values.description || ''}
                  onChange={(value: string) => setFieldValue('description', value)}
                  error={errors.description}
                />
              </div>
              {isEditMode && (
                <div className="col-12 col-md-4">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontWeight: '600', fontSize: '14px' }}>
                      Role Status <span style={{ color: 'red' }}>*</span>
                    </label>
                    <div style={{ 
                      padding: '12px',
                      border: '1px solid #e0e0e0',
                      borderRadius: '6px',
                      background: '#f8f9fa',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px'
                    }}>
                      <Toggle
                        checked={values.isActive || false}
                        onChange={(checked: boolean) => setFieldValue('isActive', checked)}
                        checkedChildren="Active"
                        unCheckedChildren="Inactive"
                      />
                      <Text style={{ fontSize: '14px', color: values.isActive ? '#28a745' : '#dc3545' }}>
                        {values.isActive ? 'Role is Active' : 'Role is Inactive'}
                      </Text>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Panel>

          {/* Permission Section - Only show when adding new role */}
          {!isEditMode && (
            <Panel 
              header={
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Shield style={{ color: '#078ece' }} />
                  <Text weight="semibold">Permission Assignment</Text>
                  <Badge content={selectedPermissions.length} />
                </div>
              }
              bordered
            >
              {loading ? (
                <div style={{ textAlign: 'center', padding: '2rem' }}>
                  <Loader size="md" content="Loading permissions..." />
                </div>
              ) : (
                <div style={{ maxHeight: '50vh', overflowY: 'auto', paddingRight: '0.5rem' }}>
                  {Object.entries(groupedPermissions).map(([resource, resourcePermissions]) => (
                    <Panel 
                      key={resource}
                      header={
                        <Text style={{ fontWeight: '600', textTransform: 'capitalize' }}>
                          {resource.replace(/_/g, ' ')} ({resourcePermissions.length})
                        </Text>
                      }
                      collapsible
                      bordered={false}
                      style={{ marginBottom: '0.5rem' }}
                    >
                      <div className="permission-grid" style={{ 
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                        gap: '0.5rem',
                        padding: '0.5rem 0'
                      }}>
                        {resourcePermissions.map((permission) => {
                          const permissionId = permission.permissionId || permission._id;
                          const isSelected = selectedPermissions.includes(permissionId);
                          
                          return (
                            <div
                              key={permissionId}
                              className="permission-item"
                              style={{
                                padding: '0.75rem',
                                border: '1px solid #e0e6ed',
                                borderRadius: '6px',
                                background: isSelected ? 'rgba(7, 142, 206, 0.05)' : 'white'
                              }}
                            >
                              <Checkbox 
                                className="permission-checkbox"
                                checked={isSelected}
                                onChange={() => handlePermissionToggle(permissionId)}
                              >
                                <div style={{ marginLeft: '8px' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                    <Text style={{ fontWeight: '500', fontSize: '14px' }}>
                                      {permission.name}
                                    </Text>
                                    <Tag 
                                      color={getActionColor(permission.action)}
                                      size="sm"
                                    >
                                      {permission.action?.toUpperCase()}
                                    </Tag>
                                  </div>
                                  <Text style={{ fontSize: '12px', color: '#666' }}>
                                    {permission.description || `${permission.action} access to ${permission.resource}`}
                                  </Text>
                                  <Text style={{ fontSize: '11px', color: '#999', fontFamily: 'monospace' }}>
                                    ID: {permissionId}
                                  </Text>
                                </div>
                              </Checkbox>
                            </div>
                          );
                        })}
                      </div>
                    </Panel>
                  ))}
                </div>
              )}
              
              {/* Permission Summary */}
              {selectedPermissions.length > 0 && (
                <>
                  <Divider style={{ margin: '1rem 0' }} />
                  <div style={{ 
                    background: '#f8f9fa', 
                    padding: '1rem', 
                    borderRadius: '6px',
                    border: '1px solid #e9ecef'
                  }}>
                    <Text style={{ fontWeight: '600', marginBottom: '0.5rem', display: 'block' }}>
                      Selected Permissions Summary:
                    </Text>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                      {selectedPermissions.slice(0, 10).map((permId) => {
                        const perm = permissions.find(p => (p.permissionId || p._id) === permId);
                        return perm ? (
                          <Whisper
                            key={permId}
                            trigger="hover"
                            speaker={<Tooltip>{perm.name}</Tooltip>}
                          >
                            <Tag size="sm" color={getActionColor(perm.action)}>
                              {perm.action}
                            </Tag>
                          </Whisper>
                        ) : null;
                      })}
                      {selectedPermissions.length > 10 && (
                        <Tag size="sm">+{selectedPermissions.length - 10} more</Tag>
                      )}
                    </div>
                  </div>
                </>
              )}
            </Panel>
          )}

          {/* Current Permissions Display - Only show when editing */}
          {isEditMode && values.permissions && Array.isArray(values.permissions) && values.permissions.length > 0 && (
            <Panel 
              header={
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Shield style={{ color: '#6c757d' }} />
                  <Text weight="semibold">Current Permissions (Read-only)</Text>
                  <Badge content={values.permissions.length} />
                </div>
              }
              bordered
            >
              <div style={{ 
                background: '#f8f9fa', 
                padding: '1rem', 
                borderRadius: '6px',
                border: '1px solid #e9ecef'
              }}>
                <Text style={{ fontSize: '14px', color: '#6c757d', marginBottom: '1rem' }}>
                  To modify permissions, please create a new role or contact your administrator.
                </Text>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {values.permissions.map((permission: Permission, index: number) => (
                    <Tag 
                      key={index}
                      color={getActionColor(permission.action)}
                      size="sm"
                    >
                      {permission.name}
                    </Tag>
                  ))}
                </div>
              </div>
            </Panel>
          )}
        </div>

        {/* Footer */}
        <Modal.Footer style={{ flexShrink: 0 }}>
          <Button
            text={translation.cancel}
            onClick={handleClose}
            appearance="default"
          />
          <Button
            text={isEditMode ? (translation.update || "Update") : (translation.add || "Add Role")}
            onClick={handleSubmit}
            loading={isSubmitting}
            disabled={
              !values.name || 
              (!isEditMode && selectedPermissions.length === 0)
            }
          />
        </Modal.Footer>
      </div>
    </>
  );
}