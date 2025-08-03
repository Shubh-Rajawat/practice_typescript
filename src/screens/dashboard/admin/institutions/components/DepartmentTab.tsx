/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';

const DepartmentTab = ({ selectedData }: { selectedData: any }) => {
  const departments = selectedData?.departments || [];
  const institutionRoles = selectedData?.institutionRoles || [];

  return (
    <div style={{ padding: 24 }}>
      <div style={{
        background: '#f9f9f9',
        borderRadius: 8,
        padding: 20,
        marginBottom: 24,
        boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
          <span style={{ fontSize: 22, marginRight: 8 }}>🏢</span>
          <span style={{ fontWeight: 600, fontSize: 18 }}>Departments</span>
                </div>
        {departments.length > 0 ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {departments.map((dept: any, idx: number) => (
              <div key={idx} style={{
                background: '#fff',
                borderRadius: 6,
                padding: '8px 16px',
                boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
                fontWeight: 500,
                minWidth: 120,
                textAlign: 'center',
              }}>
                {dept.departmentName || dept}
                {dept.id && (
                  <span style={{
                    display: 'inline-block',
                    background: '#1976d2',
                    color: '#fff',
                    borderRadius: '12px',
                    padding: '2px 8px',
                    fontWeight: 600,
                    fontSize: 12,
                    marginLeft: 8,
                  }}>
                    ID: {dept.id}
                  </span>
                )}
            </div>
          ))}
        </div>
      ) : (
          <div style={{ color: '#888' }}>No departments found.</div>
        )}
      </div>

      <div style={{
        background: '#f9f9f9',
        borderRadius: 8,
        padding: 20,
        boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
          <span style={{ fontSize: 22, marginRight: 8 }}>👤</span>
          <span style={{ fontWeight: 600, fontSize: 18 }}>Institution Roles</span>
        </div>
        {institutionRoles.length > 0 ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {institutionRoles.map((role: any, idx: number) => (
              <div key={idx} style={{
                background: '#fff',
                borderRadius: 6,
                padding: '8px 16px',
                boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
                fontWeight: 500,
                minWidth: 120,
                textAlign: 'center',
              }}>
                {role.roleName || role}
              </div>
            ))}
          </div>
        ) : (
          <div style={{ color: '#888' }}>No institution roles found.</div>
        )}
        </div>
    </div>
  );
};

export default DepartmentTab;
