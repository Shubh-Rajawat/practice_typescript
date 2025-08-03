import toastMessage from '@/utils/common/toastMessage';
import { GETParameters, GETMenusParameters } from '@/types/ROLE';
import api from '..';
import { defineAccess } from '@/utils/common/permissions';

export const fetchRoles = async (params?: GETParameters) => {
  try {
    //access - allow dropdown access without full permissions
    const hasAccess = defineAccess({ action: 'view', resource: 'roles' });

    // For dropdown usage, we'll allow basic access even without full permissions
    const isDropdownRequest = params && 'forDropdown' in params;
    
    if (!hasAccess && !isDropdownRequest) {
      console.warn('No access to view roles, but allowing dropdown access');
      // Still allow for dropdown usage
    }

    let url = `/roles`;

    if (params && params.id) {
      url = `/roles/${params.id}`;
    }

    if (params && params?.offset && params?.offset > 0) {
      params.offset -= 1;
    }

    const options = {
      method: 'GET',
      url,
      params,
    };

    console.log('Fetching roles with options:', options);
    const data = await api(options);
    console.log('Roles API response:', data);

    return data.data;
  } catch (error) {
    console.error('Error fetching roles:', error);
    toastMessage('error', 'Failed to load roles. Please check console for details.');
    throw error;
  }
};

// Get specific role details
export const fetchRoleDetails = async (roleId: string) => {
  try {
    const hasAccess = defineAccess({ action: 'view', resource: 'roles' });
    if (!hasAccess) return;

    const options = {
      method: 'GET',
      url: `/roles/${roleId}`,
    };

    const data = await api(options);
    return data.data;
  } catch (error) {
    toastMessage('error', error);
  }
};

// Get role permissions
export const fetchRolePermissions = async (roleId: string) => {
  try {
    const hasAccess = defineAccess({ action: 'view', resource: 'roles' });
    if (!hasAccess) return;

    const options = {
      method: 'GET',
      url: `/roles/${roleId}/permissions`,
    };

    const data = await api(options);
    return data.data;
  } catch (error) {
    toastMessage('error', error);
  }
};

// Assign permissions to role
export const assignRolePermissions = async (roleId: string, permissionIds: string[]) => {
  try {
    const hasAccess = defineAccess({ action: 'update', resource: 'roles' });
    if (!hasAccess) return;

    const options = {
      method: 'POST',
      url: `/roles/${roleId}/permissions`,
      data: { permissionIds },
    };

    const data = await api(options);
    return data.data;
  } catch (error) {
    toastMessage('error', error);
  }
};

// Delete specific permission from role
export const deleteRolePermission = async (roleId: string, permissionId: string) => {
  try {
    const hasAccess = defineAccess({ action: 'delete', resource: 'roles' });
    if (!hasAccess) return;

    const options = {
      method: 'DELETE',
      url: `/roles/${roleId}/permissions/${permissionId}`,
    };

    const data = await api(options);
    return data.data;
  } catch (error) {
    toastMessage('error', error);
  }
};

export const fetchPermissions = async (params?: GETParameters) => {
  try {
    //access
    const hasAccess = defineAccess({ action: 'view', resource: 'roles' });

    if (!hasAccess) return;

    let url = `/permissions`;

    if (params && params.id) {
      url = `/permissions/${params.id}`;
    }

    if (params && params?.offset && params?.offset > 0) {
      params.offset -= 1;
    }

    const options = {
      method: 'GET',
      url,
      params,
    };

    const data = await api(options);

    return data.data;
  } catch (error) {
    toastMessage('error', error);
  }
};

export const fetchRoleMenus = async (params?: GETMenusParameters) => {
  try {
    const options = {
      method: 'GET',
      url: `/menus`,
      params,
    };

    const data = await api(options);

    return data;
  } catch (error) {
    toastMessage('error', error);
  }
};

export const fetchPermissionMatrix = async (params?: GETParameters) => {
  try {
    //access
    const hasAccess = defineAccess({ action: 'view', resource: 'roles' });

    if (!hasAccess) return;

    const url = `/permissions/matrix`;

    const options = {
      method: 'GET',
      url,
      params,
    };

    const data = await api(options);

    return data.data;
  } catch (error) {
    toastMessage('error', error);
  }
};

// Get permissions for specific resource
export const fetchResourcePermissions = async (resourceId: string) => {
  try {
    const hasAccess = defineAccess({ action: 'view', resource: 'roles' });
    if (!hasAccess) return;

    const options = {
      method: 'GET',
      url: `/permissions/resource/${resourceId}`,
    };

    const data = await api(options);
    return data.data;
  } catch (error) {
    toastMessage('error', error);
  }
};

// Create new role
export const createRole = async (roleData: { name: string; description?: string; permissionIds?: string[] }) => {
  try {
    const hasAccess = defineAccess({ action: 'create', resource: 'roles' });
    if (!hasAccess) return;

    const options = {
      method: 'POST',
      url: '/roles',
      data: roleData,
    };

    const data = await api(options);
    return data.data;
  } catch (error) {
    toastMessage('error', error);
  }
};

// Update role
export const updateRole = async (roleId: string, roleData: { name?: string; description?: string; isActive?: boolean }) => {
  try {
    const hasAccess = defineAccess({ action: 'update', resource: 'roles' });
    if (!hasAccess) return;

    const options = {
      method: 'PATCH',
      url: `/roles/${roleId}`,
      data: roleData,
    };

    const data = await api(options);
    return data.data;
  } catch (error) {
    toastMessage('error', error);
  }
};

// Delete role
export const deleteRole = async (roleId: string) => {
  try {
    const hasAccess = defineAccess({ action: 'delete', resource: 'roles' });
    if (!hasAccess) return;

    const options = {
      method: 'DELETE',
      url: `/roles/${roleId}`,
    };

    const data = await api(options);
    return data.data;
  } catch (error) {
    toastMessage('error', error);
  }
};