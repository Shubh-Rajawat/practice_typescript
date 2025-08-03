export const permissionsData = [
  // Workflow permissions for E-Notary Admin
  {
    _id: "perm-workflow-01",
    permissionId: "view-workflows",
    name: "View Workflows",
    resource: "workflows",
    action: "view",
    scope: "organization",
    description: "Can view notary workflows",
    isActive: true
  },
  {
    _id: "perm-workflow-02",
    permissionId: "manage-workflows",
    name: "Manage Workflows",
    resource: "workflows",
    action: "manage",
    scope: "organization",
    description: "Can manage notary workflows",
    isActive: true
  },
  {
    _id: "perm-notary-workflow-01",
    permissionId: "view-notary-workflows",
    name: "View Notary Workflows",
    resource: "notary-workflows",
    action: "view",
    scope: "organization",
    description: "Can view notary application workflows",
    isActive: true
  },
  {
    _id: "perm-notary-workflow-02",
    permissionId: "create-notary-workflows",
    name: "Create Notary Workflows",
    resource: "notary-workflows",
    action: "create",
    scope: "organization",
    description: "Can create notary workflows",
    isActive: true
  },
  {
    _id: "perm-notary-workflow-03",
    permissionId: "update-notary-workflows",
    name: "Update Notary Workflows",
    resource: "notary-workflows",
    action: "update",
    scope: "organization",
    description: "Can update notary workflows",
    isActive: true
  },

  // Dashboard permissions
  {
    _id: "perm-dashboard-01",
    permissionId: "view-dashboard",
    name: "View Dashboard",
    resource: "dashboard",
    action: "view",
    scope: "personal",
    description: "Can view personal dashboard",
    isActive: true
  },

  // Application permissions
  {
    _id: "perm-app-01",
    permissionId: "view-applications",
    name: "View Applications",
    resource: "applications",
    action: "view",
    scope: "personal",
    description: "Can view applications",
    isActive: true
  },
  {
    _id: "perm-app-02",
    permissionId: "create-applications",
    name: "Create Applications",
    resource: "applications",
    action: "create",
    scope: "personal",
    description: "Can create new applications",
    isActive: true
  },

  // Notary-specific permissions
  {
    _id: "perm-notary-01",
    permissionId: "view-notary-applications",
    name: "View Notary Applications",
    resource: "notary-applications",
    action: "view",
    scope: "organization",
    description: "Can view notary applications",
    isActive: true
  },
  {
    _id: "perm-notary-02",
    permissionId: "manage-notary-applications",
    name: "Manage Notary Applications",
    resource: "notary-applications",
    action: "manage",
    scope: "organization",
    description: "Can manage notary applications",
    isActive: true
  }
];

// Role-specific permission mappings
export const rolePermissions = {
  "e_notary_admin": [
    "view-workflows",
    "manage-workflows", 
    "view-notary-workflows",
    "create-notary-workflows",
    "update-notary-workflows",
    "view-dashboard",
    "view-notary-applications",
    "manage-notary-applications"
  ],
  "notaryAdmin": [
    "view-workflows",
    "manage-workflows",
    "view-notary-workflows", 
    "create-notary-workflows",
    "update-notary-workflows",
    "view-dashboard",
    "view-notary-applications",
    "manage-notary-applications"
  ],
  "super_admin": [
    "view-dashboard",
    "view-applications",
    "create-applications"
    // Note: super_admin no longer has workflow permissions
  ]
};

export const getPermissionsForRole = (roleType: string) => {
  return rolePermissions[roleType as keyof typeof rolePermissions] || [];
}; 