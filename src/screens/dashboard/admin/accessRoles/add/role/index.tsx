import { LanguageContext } from '@/context/LanguageContext';
import { useContext, useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import toastMessage from '@/utils/common/toastMessage';
import RoleForm from '@/components/forms/accessRole/roles';
import { createRole, updateRole } from '@/api/roles';
import { RoleType } from '@/types/ROLE';

interface Permission {
  _id: string;
  permissionId: string;
  name: string;
  resource: string;
  action: string;
  scope: string;
  description?: string;
}

export default function AddRole({
  handleClose,
  selectedData,
  fetchData,
}: {
  handleClose: () => void;
  selectedData?: RoleType;
  fetchData?: () => void;
}) {
  const { translation } = useContext(LanguageContext);
  const isEditMode = !!(selectedData && selectedData.roleId);

  // Different validation schemas for add vs edit
  const addValidationSchema = Yup.object({
    name: Yup.string()
      .required(translation.name_required || 'Name is required')
      .typeError(translation.name_required || 'Name is required'),
    description: Yup.string().optional(),
    permissionIds: Yup.array()
      .of(Yup.string())
      .min(1, 'At least one permission must be selected')
      .required('Permissions are required'),
  });

  const editValidationSchema = Yup.object({
    name: Yup.string()
      .required(translation.name_required || 'Name is required')
      .typeError(translation.name_required || 'Name is required'),
    description: Yup.string().optional(),
    isActive: Yup.boolean().required('Status is required'),
  });

  const formik = useFormik({
    initialValues: {
      name: '',
      description: '',
      isActive: true,
      permissionIds: [] as string[],
      permissions: [] as Permission[],
    },
    validationSchema: isEditMode ? editValidationSchema : addValidationSchema,
    onSubmit: async (values) => {
      try {
        let result;
        
        if (isEditMode && selectedData?.roleId) {
          // Update existing role - only send name, description, and isActive
          const editData = {
            name: values.name,
            description: values.description,
            isActive: values.isActive,
          };
          result = await updateRole(selectedData.roleId, editData);
        } else {
          // Create new role - send name, description, and permissionIds
          const createData = {
            name: values.name,
            description: values.description,
            permissionIds: values.permissionIds,
          };
          result = await createRole(createData);
        }

        if (result) {
          onSuccess(result);
        }
      } catch (error: unknown) {
        toastMessage('error', error);
      }
    },
  });

  useEffect(() => {
    if (selectedData && selectedData.roleId) {
      // Extract permission IDs from selected data - prefer permissionId over _id
      const permissionIds = selectedData.permissions 
        ? selectedData.permissions.map((p: Permission) => p.permissionId || p._id) 
        : [];

      formik.setValues({
        name: selectedData.name || '',
        description: selectedData.description || '',
        isActive: selectedData.isActive ?? true, // Default to true if not specified
        permissionIds: permissionIds,
        permissions: selectedData.permissions || [],
      });
    }
  }, [selectedData]);

  const onSuccess = async (data: { message: string }) => {
    toastMessage('success', data.message || 'Role saved successfully');
    if (handleClose) handleClose();
    if (fetchData) fetchData();
  };

  return (
    <RoleForm 
      errors={formik.errors as Record<string, string>}
      handleSubmit={formik.handleSubmit}
      isSubmitting={formik.isSubmitting}
      values={formik.values}
      handleClose={handleClose}
      setFieldValue={formik.setFieldValue}
      isEditMode={isEditMode}
    />
  );
}
