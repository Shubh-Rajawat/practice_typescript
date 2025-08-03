/* eslint-disable @typescript-eslint/no-explicit-any */
import { LanguageContext } from '@/context/LanguageContext';
import { useContext, useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import toastMessage from '@/utils/common/toastMessage';
import { AccountType } from '@/types/Account';
import AccountForm from '@/components/forms/account';
import { createUser, updateUser, fetchSingleUser } from '@/api/users';
import { CenterType } from '@/types/Center';
import { RoleType } from '@/types/ROLE';
import { useUsers } from '@/hooks/useUsers';

export default function AddAccount({
  handleClose,
  getData,
  selectedData,
}: {
  handleClose: () => void;
  getData: () => void;
  selectedData?: AccountType;
}) {
  const { translation } = useContext(LanguageContext);
  const { fetchUsersData } = useUsers();
  const [isLoadingUser, setIsLoadingUser] = useState(false);

  const validationSchema = Yup.object({
    firstName: Yup.string().required(translation.first_name_required),
    lastName: Yup.string().required(translation.last_name_required),
    email: Yup.string()
      .email(translation.invalid_email)
      .required(translation.email_required || translation.email_required),
    phoneNumber: Yup.string()
      .required(translation.phone_number_required)
      .min(9),
    nationalId: Yup.string().required('National Id is required').min(16),
    password: Yup.string()
      .min(8, translation.password_length)
      .when([], {
        is: () => !selectedData || (!selectedData._id && !selectedData.userId),
        then: (schema) => schema.required(translation.password_required),
        otherwise: (schema) => schema,
      }),
    institution: Yup.string().required('Institution is required'),
    accessRole: Yup.string().required('Access role is required'),
    status: Yup.string().required(translation.status_required || 'Status is required'),
    gender: Yup.string().required('Gender is required'),
  });

  const formik = useFormik<AccountType>({
    initialValues: {
      email: '',
      password: '',
      phoneNumber: '',
      firstName: '',
      lastName: '',
      center: '',
      accessRole: '',
      status: 'active',
      dateOfBirth: '',
      nationalId: '',
      gender: '',
      institution: '',
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        console.log('🔄 Form submission started!');
        console.log('🔄 Is edit mode:', !!(selectedData && selectedData.userId));
        console.log('🔄 Form values before API call:', values);
        console.log('🔄 Form errors:', formik.errors);
        
        // Format phone number
        let formattedPhone = values.phoneNumber || '';
        if (formattedPhone && !formattedPhone.startsWith('+250')) {
          formattedPhone = `+250${formattedPhone.replace(/^\+?250/, '')}`;
        }

        // Prepare the API payload matching your structure
        const apiPayload = {
          username: `${values.firstName} ${values.lastName}`,
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          phoneNumber: formattedPhone,
          dateOfBirth: values.dateOfBirth,
          gender: values.gender,
          nationalId: values.nationalId,
          userType: 'institutionEmployee',
          roleId: values.accessRole, // This maps to your API's roleId
          institutionId: values.institution, // This maps to your API's institutionId
          preferredLanguage: 'en',
          timezone: 'Africa/Kigali',
          ...(values.password && { password: values.password }),
        };

        console.log('API payload being sent:', apiPayload);

        if (selectedData && selectedData.userId) {
          // Update existing user - only include updateable fields
          const updatePayload = {
            firstName: apiPayload.firstName,
            lastName: apiPayload.lastName,
            email: apiPayload.email,
            phoneNumber: apiPayload.phoneNumber,
            dateOfBirth: apiPayload.dateOfBirth,
            gender: apiPayload.gender,
            nationalId: apiPayload.nationalId,
            roleId: apiPayload.roleId,
            institutionId: apiPayload.institutionId,
            status: values.status,
            preferredLanguage: apiPayload.preferredLanguage,
            timezone: apiPayload.timezone,
          };
          
          console.log('Updating user with payload:', updatePayload);
          await updateUser(selectedData.userId, updatePayload);
          toastMessage('success', 'User updated successfully');
        } else {
          // Create new user
          console.log('Creating user with payload:', apiPayload);
          const response = await createUser(apiPayload);
          console.log('User creation response:', response);
          toastMessage('success', 'User created successfully');
        }

        fetchUsersData({ offset: 0, limit: 10 });
        getData();
        handleClose();
      } catch (error: any) {
        console.error('Error in user creation/update:', error);
        toastMessage('error', error.response?.data?.message || error.message || 'Failed to save user');
      }
    },
  });

  const isCenterType = (center: any): center is CenterType => {
    return center && typeof center === 'object' && 'name' in center;
  };

  const isRoleType = (role: any): role is RoleType => {
    return role && typeof role === 'object' && 'name' in role;
  };

  useEffect(() => {
    const fetchUserData = async () => {
      if (selectedData && selectedData.userId) {
        setIsLoadingUser(true);
        try {
          console.log('Fetching user data for ID:', selectedData.userId);
          const userData = await fetchSingleUser(selectedData.userId);
          console.log('Fetched user data:', userData);
          
          formik.setValues({
            firstName: userData.firstName || '',
            lastName: userData.lastName || '',
            dateOfBirth: userData.dateOfBirth || '',
            nationalId: userData.nationalId || '',
            gender: userData.gender || '',
            email: userData.email || '',
            phoneNumber: userData.phoneNumber || '',
            center: isCenterType(userData?.center)
              ? userData?.center._id
              : '',
            accessRole: userData.role?.roleId || '',
            password: '',
            status: userData.status || 'active',
            institution: userData.employeeProfile?.institution?.institutionId || '',
          });
        } catch (error) {
          console.error('Error fetching user data:', error);
          toastMessage('error', 'Failed to fetch user data');
        } finally {
          setIsLoadingUser(false);
        }
      }
    };

    fetchUserData();
  }, [selectedData?.userId]);

  return (
    <AccountForm
      errors={formik.errors as Record<string, string>}
      handleSubmit={formik.handleSubmit}
      isSubmitting={formik.isSubmitting}
      values={formik.values}
      handleClose={handleClose}
      setFieldValue={formik.setFieldValue}
      selectedData={selectedData}
      isLoadingUser={isLoadingUser}
    />
  );
}
