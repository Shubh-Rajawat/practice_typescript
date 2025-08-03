import toastMessage from "../toastMessage";

interface Permission {
  permissionId: string;
  name: string;
  resource: string;
  action: string;
  scope: string;
}



interface UserAccount {
  userId: string;
  email: string;
  username: string;
  role: {
    roleId: string;
    name: string;
    roleType: string;
  };
  permissions: Permission[];
}
export const defineAccess = ({
  action,
  resource,
  scope
}: {
  action: string;
  resource: string;
  scope?: string;
}) => {
  try {
    let hasAccess = false;
    const userLoggedIn = JSON.parse(sessionStorage.getItem("NSS") || "");
    
    // Debug: Log the user data structure
    console.log("🔍 Permission check for:", { action, resource, scope });
    console.log("👤 User data in storage:", userLoggedIn);
    console.log("👤 User object:", userLoggedIn?.user);
    console.log("👤 User role:", userLoggedIn?.user?.role);
    console.log("👤 User type:", userLoggedIn?.type);
    console.log("👤 User accountType:", userLoggedIn?.accountType); 
    if (
      userLoggedIn &&
      userLoggedIn.user &&
      userLoggedIn.user.permissions &&
      Array.isArray(userLoggedIn.user.permissions)
    ) {
      // Get user role type from various possible locations
      const userRoleType = userLoggedIn.user?.role?.roleType || 
                          userLoggedIn.type || 
                          userLoggedIn.user?.type || 
                          userLoggedIn.user?.accountType;
      
      console.log("🔍 Detected role type:", userRoleType);
      
      // Check if user is super admin (block workflow access completely)
      const isSuperAdmin = userRoleType === 'super_admin' || 
                          userRoleType === 'superAdmin' || 
                          userRoleType === 'super-admin' ||
                          userRoleType === 'superadmin' ||
                          userRoleType === 'SUPER_ADMIN';
      
      if (isSuperAdmin) {
        console.log("🔒 Super admin detected - checking resource access");
        // Super admin is completely blocked from workflow resources
        if (resource === 'workflows' || resource === 'notary-workflows') {
          console.log("❌ BLOCKING super admin from workflow access");
          return false;
        }
        // Keep universal access for other resources
        console.log("✅ Granting super admin access to non-workflow resource:", resource);
        return true;
      }

      // For e-notary admin, give specific workflow access
      const isENotaryAdmin = userRoleType === 'enotary_admin' || 
                           userRoleType === 'notaryAdmin' || 
                           userRoleType === 'eNotaryAdmin' ||
                           userRoleType === 'enotaryAdmin' ||
                           userRoleType === 'e_notary_admin';
      
      console.log("🔍 Is E-Notary Admin?", isENotaryAdmin);
      console.log("🔍 Checking resource:", resource);
      
      if (isENotaryAdmin) {
        if (resource === 'workflows' || resource === 'notary-workflows') {
          console.log("✅ Granting workflow access to e-notary admin:", userRoleType);
          return true;
        } else {
          console.log("ℹ️ E-notary admin accessing non-workflow resource:", resource);
        }
      } else {
        console.log("❌ User is not e-notary admin, role type:", userRoleType);
      }

    
      // Check specific permissions for other cases
      hasAccess = userLoggedIn.user.permissions.some((permission: string) => {
        const [permAction, permResource, permScope] = permission.split(':');
      
        return (
          permAction === action &&
          permResource === resource &&
          (!scope || permScope === scope || permScope === 'global')
        );
      });

    }

    return hasAccess;
  } catch (error: any) {
    // toastMessage("error", error);
  }
};
