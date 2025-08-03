import React, { useContext, useEffect } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import Input from '@/components/input';
import Button from '@/components/button';
import SelectDropdown from '@/components/select';
import RadioGroup from '@/components/radio/group';
import Radio from '@/components/radio';
import { 
  Modal, 
  Text, 
  Panel, 
  FlexboxGrid, 
  Avatar
} from 'rsuite';
import { UserInfo, Shield } from '@rsuite/icons';
import { useFetchInstitutions } from '@/hooks/useInstitutions';
import { useFetchRole } from '@/hooks/useRole';
import { AccountType } from '@/types/Account';

interface FormTypes {
  errors: Record<string, string>;
  handleSubmit: () => void;
  isSubmitting: boolean;
  values: AccountType;
  handleClose: () => void;
  setFieldValue: (field: string, value: string | boolean) => void;
  selectedData?: AccountType;
  isLoadingUser?: boolean;
}

export default function AccountForm({
  errors,
  handleSubmit,
  isSubmitting,
  values,
  handleClose,
  setFieldValue,
  selectedData,
  isLoadingUser = false,
}: FormTypes) {
  const { translation } = useContext(LanguageContext);
  const { institutions, fetchInstitutionsData, loadingInstitutions } = useFetchInstitutions('dropdown');
  const { roles, fetchRolesData, loadingRoles } = useFetchRole('dropdown');
  const isEditMode = !!(selectedData && (selectedData.userId || selectedData._id || selectedData.id));

  useEffect(() => {
    const loadDropdownData = async () => {
      try {
        await fetchInstitutionsData({ offset: 0, limit: 100 });
        await fetchRolesData({ offset: 0, limit: 100 });
      } catch (error) {
        console.error('Failed to load dropdown data:', error);
      }
    };
    
    loadDropdownData();
  }, []);

  // Debug logs to see what data we're getting
  useEffect(() => {
    console.log('Institutions data:', institutions);
    console.log('Roles data:', roles);
  }, [institutions, roles]);

  return (
    <div style={{ maxHeight: '80vh', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      {isLoadingUser && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(255,255,255,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          borderRadius: '8px'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '16px', marginBottom: '8px' }}>Loading user data...</div>
            <div style={{ fontSize: '14px', color: '#666' }}>Please wait</div>
          </div>
        </div>
      )}
      {/* Header */}
      <div style={{
        padding: '1.5rem',
        background: 'linear-gradient(135deg, #078ece 0%, #0a9df0 100%)',
        color: 'white',
        borderRadius: '8px 8px 0 0'
      }}>
        <FlexboxGrid justify="space-between" align="middle">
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
                <UserInfo style={{ fontSize: '24px' }} />
              </Avatar>
              <div>
                <Text style={{ fontSize: '20px', fontWeight: 'bold', color: 'white' }}>
                  {isEditMode ? 'Edit User Account' : 'Create New User Account'}
                </Text>
                <br />
                <Text style={{ fontSize: '14px', color: 'rgba(255,255,255,0.9)' }}>
                  {isEditMode 
                    ? 'Modify user information and settings' 
                    : 'Add a new user to the system'
                  }
                </Text>
              </div>
            </div>
          </FlexboxGrid.Item>
          <FlexboxGrid.Item>
            <div style={{
              padding: '8px 16px',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '20px',
              border: '1px solid rgba(255,255,255,0.3)'
            }}>
              <Text style={{ color: 'white', fontSize: '12px' }}>
                {isEditMode ? 'Edit Mode' : 'Create Mode'}
              </Text>
            </div>
          </FlexboxGrid.Item>
        </FlexboxGrid>
      </div>

      {/* Form Content */}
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
              placeholder="Enter first name"
              value={values.firstName || ''}
              onChange={(value) => setFieldValue('firstName', value)}
              error={errors.firstName}
              required
            />
            <Input
              name="lastName"
              label={translation.last_name}
              placeholder="Enter last name"
              value={values.lastName || ''}
              onChange={(value) => setFieldValue('lastName', value)}
              error={errors.lastName}
              required
            />
          </div>

          {/* Row 2: Email, Phone Number */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1rem' }}>
            <Input
              name="email"
              label={translation.email_address}
              placeholder="Enter email address"
              value={values.email || ''}
              onChange={(value) => setFieldValue('email', value)}
              error={errors.email}
              required
              type="email"
            />
            <Input
              name="phoneNumber"
              label={translation.phone_number}
              placeholder="Enter phone number"
              value={values.phoneNumber || ''}
              onChange={(value) => setFieldValue('phoneNumber', value)}
              error={errors.phoneNumber}
              required
            />
          </div>

          {/* Row 3: National ID, Date of Birth */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <Input
              name="nationalId"
              label="National ID"
              placeholder="Enter national ID"
              value={values.nationalId || ''}
              onChange={(value) => setFieldValue('nationalId', value)}
              error={errors.nationalId}
              required
            />
            <Input
              name="dateOfBirth"
              label="Date of Birth"
              placeholder="YYYY-MM-DD"
              value={values.dateOfBirth || ''}
              onChange={(value) => setFieldValue('dateOfBirth', value)}
              error={errors.dateOfBirth}
              type="date"
            />
          </div>

          {/* Gender and Password row */}
          <div style={{ display: 'grid', gridTemplateColumns: !isEditMode ? '1fr 1fr' : '1fr', gap: '1.5rem', marginTop: '1rem' }}>
            <div>
              <RadioGroup
                name="gender"
                label="Gender"
                error={errors.gender}
                onChange={(gender) => setFieldValue('gender', gender)}
                value={values.gender}
                inline
              >
                {[
                  { label: 'Male', value: 'male' },
                  { label: 'Female', value: 'female' },
                  { label: 'Other', value: 'other' },
                ].map((el, i) => (
                  <Radio
                    name={el.label}
                    label={el.label}
                    value={el.value}
                    key={i}
                  />
                ))}
              </RadioGroup>
            </div>
            
            {!isEditMode && (
              <div>
                <Input
                  name="password"
                  label={translation.password}
                  placeholder="Enter password"
                  value={values.password || ''}
                  onChange={(value) => setFieldValue('password', value)}
                  error={errors.password}
                  required
                  type="password"
                />
              </div>
            )}
          </div>
        </Panel>

        {/* Role and Institution Assignment */}
        <Panel 
          header={
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Shield style={{ color: '#078ece' }} />
              <Text weight="semibold">Role & Institution Assignment</Text>
            </div>
          }
          bordered
          style={{ marginBottom: '1.5rem', background: 'white' }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {/* Institution Dropdown - Independent */}
            <div>
              <SelectDropdown
                options={institutions || []}
                name="institution"
                label={translation.institution}
                placeholder={loadingInstitutions ? "Loading institutions..." : "Select institution"}
                required
                value={values.institution}
                onChange={(value) => setFieldValue('institution', value)}
                error={errors.institution}
                loading={loadingInstitutions}
              />
              {institutions && institutions.length === 0 && !loadingInstitutions && (
                <Text style={{ fontSize: '12px', color: '#dc3545', marginTop: '4px' }}>
                  No institutions available. Please contact administrator.
                </Text>
              )}
            </div>

            {/* Role Dropdown - Independent */}
            <div>
              <SelectDropdown
                options={roles || []}
                name="accessRole"
                label={translation.access_role}
                placeholder={loadingRoles ? "Loading roles..." : "Select role"}
                required
                value={values.accessRole}
                onChange={(value) => setFieldValue('accessRole', value)}
                error={errors.accessRole}
                loading={loadingRoles}
              />
              {roles && roles.length === 0 && !loadingRoles && (
                <Text style={{ fontSize: '12px', color: '#dc3545', marginTop: '4px' }}>
                  No roles available. Please contact administrator.
                </Text>
              )}
            </div>
          </div>

          {/* Information Panel */}
          <div style={{
            padding: '1rem',
            background: '#f8f9fa',
            border: '1px solid #e9ecef',
            borderRadius: '6px',
            marginTop: '1rem'
          }}>
            <Text style={{ fontSize: '14px', color: '#6c757d', display: 'block', marginBottom: '0.5rem' }}>
              <strong>Note:</strong> Institutions and roles are independent. Each user can be assigned to any institution and any role regardless of the combination.
            </Text>
            <Text style={{ fontSize: '12px', color: '#6c757d' }}>
              • <strong>Institution:</strong> The organization the user belongs to<br/>
              • <strong>Role:</strong> The permissions and access level for the user
            </Text>
          </div>
        </Panel>

        {/* Account Status */}
        <Panel 
          header={
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Shield style={{ color: '#078ece' }} />
              <Text weight="semibold">Account Status</Text>
            </div>
          }
          bordered
          style={{ background: 'white' }}
        >
          <div style={{ marginTop: '1rem' }}>
            <RadioGroup
              name="status"
              label={translation.status}
              error={errors.status}
              onChange={(status) => setFieldValue('status', status)}
              value={values.status}
              inline
            >
              {[
                { label: translation.active, value: 'active' },
                { label: translation.inactive, value: 'inactive' },
              ].map((el, i) => (
                <Radio
                  name={el.label}
                  label={el.label}
                  value={el.value}
                  key={i}
                />
              ))}
            </RadioGroup>
          </div>
        </Panel>
      </div>

      {/* Footer */}
      <Modal.Footer>
        <Button
          text={translation.cancel}
          onClick={handleClose}
          appearance="default"
        />
        <Button
          text={isEditMode ? (translation.update || "Update") : (translation.add || "Add User")}
          onClick={() => {
            console.log('🔥 Update button clicked!');
            console.log('🔥 isEditMode:', isEditMode);
            console.log('🔥 Form values:', values);
            console.log('🔥 Form errors:', errors);
            console.log('🔥 isSubmitting:', isSubmitting);
            console.log('🔥 Button disabled check:', {
              firstName: !values.firstName,
              lastName: !values.lastName,
              email: !values.email,
              phoneNumber: !values.phoneNumber,
              nationalId: !values.nationalId,
              institution: !values.institution,
              accessRole: !values.accessRole,
              password: (!isEditMode && !values.password)
            });
            handleSubmit();
          }}
          loading={isSubmitting}
          disabled={
            !values.firstName || 
            !values.lastName || 
            !values.email || 
            !values.phoneNumber ||
            !values.nationalId ||
            !values.institution ||
            !values.accessRole ||
            (!isEditMode && !values.password)
          }
        />
      </Modal.Footer>
    </div>
  );
}
