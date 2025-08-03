/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';

const AddressInformationTab = ({ selectedData }: { selectedData: any }) => {
  const address = selectedData?.addresses?.[0] || {};
  const contacts = selectedData?.contacts || [];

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
          <span style={{ fontSize: 22, marginRight: 8 }}>📍</span>
          <span style={{ fontWeight: 600, fontSize: 18 }}>Address Information</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', rowGap: 10, columnGap: 16 }}>
          <div style={{ fontWeight: 500 }}>Physical Address:</div>
          <div>{address.physicalAddress || '-'}</div>
          <div style={{ fontWeight: 500 }}>Postal Code:</div>
          <div>{address.postalCode || '-'}</div>
          <div style={{ fontWeight: 500 }}>Location:</div>
          <div>
            {[address.province, address.district, address.sector, address.cell, address.village]
              .filter(Boolean)
              .join(', ') || '-'}
          </div>
        </div>
      </div>

      <div style={{
        background: '#f9f9f9',
        borderRadius: 8,
        padding: 20,
        boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
          <span style={{ fontSize: 22, marginRight: 8 }}>📧</span>
          <span style={{ fontWeight: 600, fontSize: 18 }}>Contact Information</span>
        </div>
        {contacts.length > 0 ? (
          contacts.map((contact: any, idx: number) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ marginRight: 8 }}>{contact.contactType === 'email' ? '✉️' : '📞'}</span>
              <span style={{ fontWeight: 500 }}>{contact.value}</span>
              {contact.isPrimary && <span style={{ marginLeft: 8, color: '#1976d2', fontWeight: 500 }}>Primary</span>}
              <span style={{ marginLeft: 12, color: '#888' }}>{contact.contactType}</span>
            </div>
          ))
        ) : (
          <div style={{ color: '#888' }}>No contact information available.</div>
        )}
      </div>
    </div>
  );
};

export default AddressInformationTab;
