import { useContext } from 'react';
import { Avatar, Panel, Text, FlexboxGrid } from 'rsuite';
import './styles.css';

import userPhotoPlaceholder from '@/assets/userPhotoPlaceholder.png';
import { LanguageContext } from '@/context/LanguageContext';
import Input from '../input';
import { UserInfo, Shield, Peoples } from '@rsuite/icons';

function Profile({
  photo,
  firstName,
  lastName,
  username,
  email,
  phoneNumber,
  accountType,
  nationalId,
  dateOfBirth,
  gender,
  status,
  institution,
  role,
  createdAt,
}: any) {
  const { translation } = useContext(LanguageContext);

  return (
    <div style={{ maxHeight: '80vh', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{
        padding: '1.5rem',
        background: 'linear-gradient(135deg, #078ece 0%, #0a9df0 100%)',
        color: 'white',
        borderRadius: '8px 8px 0 0'
      }}>
        <FlexboxGrid justify="space-between" align="middle">
          <FlexboxGrid.Item>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Avatar 
                src={photo || userPhotoPlaceholder}
                size="lg"
                style={{ 
                  background: 'rgba(255,255,255,0.2)', 
                  color: 'white',
                  width: '64px',
                  height: '64px',
                  fontSize: '24px',
                  border: '2px solid rgba(255,255,255,0.3)'
                }}
              >
                {firstName?.charAt(0)}{lastName?.charAt(0)}
              </Avatar>
              <div>
                <Text style={{ fontSize: '24px', fontWeight: 'bold', color: 'white' }}>
                  {firstName} {lastName}
                </Text>
                <br />
                <Text style={{ fontSize: '14px', color: 'rgba(255,255,255,0.9)' }}>
                  {email}
                </Text>
                <br />
                <Text style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>
                  {role?.name || 'No Role'} • {institution?.name || 'No Institution'}
                </Text>
              </div>
            </div>
          </FlexboxGrid.Item>
          <FlexboxGrid.Item>
            <div style={{
              padding: '8px 16px',
              background: status === 'active' ? 'rgba(40, 167, 69)' : 'rgba(255, 193, 7)',
              borderRadius: '20px',
              border: `1px solid ${status === 'active' ? 'rgba(40, 167, 69)' : 'rgba(255, 193, 7)'}`
            }}>
              <Text style={{ 
                color: status === 'active' ? '#ffffff' : '#ffffff', 
                fontSize: '12px',
                fontWeight: 'bold',
                textTransform: 'uppercase'
              }}>
                {status || 'Unknown'}
              </Text>
            </div>
          </FlexboxGrid.Item>
        </FlexboxGrid>
      </div>

      {/* Content */}
      <div style={{ 
        flex: 1, 
        overflow: 'auto', 
        padding: '1.5rem',
        background: '#f8f9fa'
      }}>
        {/* Personal Information */}
        <Panel 
          header={
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <UserInfo style={{ color: '#078ece' }} />
              <Text weight="semibold">Personal Information</Text>
            </div>
          }
          bordered
          style={{ marginBottom: '1.5rem', background: 'white' }}
        >
          {/* Row 1: First Name, Last Name */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1rem' }}>
            <Input
              name="firstName"
              label={translation.first_name}
              value={firstName || ''}
              disabled
            />
            <Input
              name="lastName"
              label={translation.last_name}
              value={lastName || ''}
              disabled
            />
          </div>

          {/* Row 2: Email, Phone Number */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1rem' }}>
            <Input
              name="email"
              label={translation.email_address}
              value={email || ''}
              disabled
            />
            <Input
              name="phoneNumber"
              label={translation.phone_number}
              value={phoneNumber || ''}
              disabled
            />
          </div>

          {/* Row 3: National ID, Date of Birth */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1rem' }}>
            <Input
              name="nationalId"
              label="National ID"
              value={nationalId || 'Not provided'}
              disabled
            />
            <Input
              name="dateOfBirth"
              label="Date of Birth"
              value={dateOfBirth ? new Date(dateOfBirth).toLocaleDateString() : 'Not provided'}
              disabled
            />
          </div>

          {/* Row 4: Gender, Username */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <Input
              name="gender"
              label="Gender"
              value={gender ? gender.charAt(0).toUpperCase() + gender.slice(1) : 'Not specified'}
              disabled
            />
            <Input
              name="username"
              label="Username"
              value={username || 'Not provided'}
              disabled
            />
          </div>
        </Panel>

        {/* Role and Institution Information */}
        <Panel 
          header={
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Shield style={{ color: '#078ece' }} />
              <Text weight="semibold">Role & Institution Information</Text>
            </div>
          }
          bordered
          style={{ marginBottom: '1.5rem', background: 'white' }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <Input
              name="institution"
              label={translation.institution}
              value={institution?.name || 'No institution assigned'}
              disabled
            />
            <Input
              name="role"
              label={translation.access_role}
              value={role?.name || 'No role assigned'}
              disabled
            />
          </div>

          {role?.description && (
            <div style={{ marginTop: '1rem' }}>
              <Input
                name="roleDescription"
                label="Role Description"
                value={role.description}
                disabled
              />
            </div>
          )}

          {/* Role Information Panel */}
          <div style={{
            padding: '1rem',
            background: '#f8f9fa',
            border: '1px solid #e9ecef',
            borderRadius: '6px',
            marginTop: '1rem'
          }}>
            <Text style={{ fontSize: '14px', color: '#6c757d', display: 'block', marginBottom: '0.5rem' }}>
              <strong>Access Information:</strong>
            </Text>
            <Text style={{ fontSize: '12px', color: '#6c757d' }}>
              • <strong>Institution:</strong> {institution?.name || 'No institution assigned'}<br/>
              • <strong>Role:</strong> {role?.name || 'No role assigned'}<br/>
              • <strong>Account Type:</strong> {accountType || 'Standard User'}<br/>
              • <strong>Status:</strong> {status || 'Unknown'}
            </Text>
          </div>
        </Panel>

        {/* Account Information */}
        <Panel 
          header={
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Peoples style={{ color: '#078ece' }} />
              <Text weight="semibold">Account Information</Text>
            </div>
          }
          bordered
          style={{ background: 'white' }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <Input
              name="accountType"
              label={translation.account_type || 'Account Type'}
              value={accountType || 'Standard User'}
              disabled
            />
            <Input
              name="status"
              label={translation.status}
              value={status ? status.charAt(0).toUpperCase() + status.slice(1) : 'Unknown'}
              disabled
            />
          </div>

          {createdAt && (
            <div style={{ marginTop: '1rem' }}>
              <Input
                name="createdAt"
                label="Account Created"
                value={new Date(createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
                disabled
              />
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}

export default Profile;
