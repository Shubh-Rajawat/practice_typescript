import React, { useContext, useEffect, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import Roles from '@/screens/dashboard/admin/accessRoles/roles';
import CustomTabs from '@/components/tabs';
import { Nav } from 'rsuite';
import useScreenSize from '@/hooks/useScreenSize';
import Icon from '@/components/icon';
import { useFetchRole } from '@/hooks/useRole';
import PermissionList from '@/components/permissions/PermissionList';
import PermissionMatrix from '@/components/permissions/PermissionMatrix';

type NavTypes = {
  active: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onSelect: (e: any) => void;
  appearance: 'default' | 'subtle' | 'tabs' | undefined;
};

function Settings() {
  const { translation } = useContext(LanguageContext);
  const [activeRole, setActiveRole] = useState('roles');
  const { isTablet, isPhone } = useScreenSize();

  const { permissions, fetchPermissionsData } = useFetchRole();

  useEffect(() => {
    fetchPermissionsData({ offset: 0, limit: 100 });
  }, []);

  const RolesNav: React.FC<NavTypes> = ({ active, onSelect, ...props }) => (
    <Nav
      {...props}
      vertical={!isTablet || !isPhone}
      activeKey={active}
      onSelect={onSelect}
      style={{
        background: 'linear-gradient(135deg, #0D47A1 0%, #0fa8e8 100%)',
        borderRadius: '12px',
        padding: '10px',
        overflow:isPhone ? 'auto' :'',
        scrollbarWidth: 'none',            
        msOverflowStyle: 'none',           
        WebkitOverflowScrolling: 'touch' ,
        
      }}
      
    >
      <Nav.Item eventKey="roles" style={{ marginBottom: '8px' }}>
        <div className="d-flex gap-2" style={{
          color: active === 'roles' ? '#fff' : 'rgba(255,255,255,0.8)',
          fontWeight: active === 'roles' ? '600' : '400'
        }}>
          <Icon name="settings_account_box" />
          <span className="textBold">{translation.access_roles}</span>
        </div>
      </Nav.Item>
      <Nav.Item eventKey="permissions" style={{ marginBottom: '8px' }}>
        <div className="d-flex gap-2" style={{
          color: active === 'permissions' ? '#fff' : 'rgba(255,255,255,0.8)',
          fontWeight: active === 'permissions' ? '600' : '400'
        }}>
          <Icon name="table_eye" />
          <span className="textBold">{translation.permissions}</span>
        </div>
      </Nav.Item>
      <Nav.Item eventKey="matrix">
        <div className="d-flex gap-2" style={{
          color: active === 'matrix' ? '#fff' : 'rgba(255,255,255,0.8)',
          fontWeight: active === 'matrix' ? '600' : '400'
        }}>
          <Icon name="dashboard" />
          <span className="textBold">Permission Matrix</span>
        </div>
      </Nav.Item>
    </Nav>
  );

  const renderContent = () => {
    switch (activeRole) {
      case 'roles':
        return <Roles />;
      case 'permissions':
        return <PermissionList data={permissions} />;
      case 'matrix':
        return <PermissionMatrix />;
      default:
        return <Roles />;
    }
  };
  const isMobile = window.innerWidth < 768;
  return (
    <div style={{ background: '#f8f9fa', minHeight: '100vh' }} >
      <CustomTabs
        options={[
          {
            title: translation.access_roles,
            data: (
              <div style={{
                display: isMobile ? 'block' : 'flex',

                gap: '1.5rem',
                padding: '0',
                margin: '0'
              }}>
                <div style={{
                  width: isMobile ? '100%' : '280px',
                  flexShrink: 0
                }}>
                  <RolesNav
                    active={activeRole}
                    onSelect={setActiveRole}
                    appearance="subtle"
                  />

                  {/* Quick Stats */}
                  <div style={{
                    marginTop: '1.5rem',
                    marginBottom:isMobile ? '1rem' :'',
                    padding: '1.5rem',
                    background: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                  }}>
                    <h6 style={{ marginBottom: '1rem', color: '#333' }}>Quick Stats</h6>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '8px 0',
                        borderBottom: '1px solid #f0f0f0'
                      }}>
                        <span style={{ fontSize: '14px', color: '#666' }}>Total Permissions:</span>
                        <span style={{ fontSize: '14px', fontWeight: '600', color: '#667eea' }}>
                          {Array.isArray(permissions) ? permissions.length : 0}
                        </span>
                      </div>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '8px 0'
                      }}>
                        <span style={{ fontSize: '14px', color: '#666' }}>Active Tab:</span>
                        <span style={{ fontSize: '14px', fontWeight: '600', color: '#28a745' }}>
                          {activeRole.charAt(0).toUpperCase() + activeRole.slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{
                  flex: 1,
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  overflow: 'hidden'
                }}>
                  {renderContent()}
                </div>
              </div>
            ),
          },
        ].filter(Boolean)}
      />
    </div>
  );
}

export default Settings;
