export const rolesData = [
  {
    _id: "01",
    roleId: "enotary-admin-01",
    name: "E-Notary Admin",
    roleType: "e_notary_admin",
    description: "E-Notary administration role with full workflow access",
    isActive: true,
    permissions: [
      {
        _id: "perm-workflow-01",
        permissionId: "view-workflows",
        name: "View Workflows",
        resource: "workflows",
        action: "view",
        scope: "organization",
        description: "Can view notary workflows"
      },
      {
        _id: "perm-workflow-02",
        permissionId: "manage-workflows",
        name: "Manage Workflows",
        resource: "workflows",
        action: "manage",
        scope: "organization",
        description: "Can manage notary workflows"
      },
      {
        _id: "perm-notary-workflow-01",
        permissionId: "view-notary-workflows",
        name: "View Notary Workflows",
        resource: "notary-workflows",
        action: "view",
        scope: "organization",
        description: "Can view notary application workflows"
      },
      {
        _id: "perm-notary-workflow-02",
        permissionId: "create-notary-workflows",
        name: "Create Notary Workflows",
        resource: "notary-workflows",
        action: "create",
        scope: "organization",
        description: "Can create notary workflows"
      },
      {
        _id: "perm-notary-workflow-03",
        permissionId: "update-notary-workflows",
        name: "Update Notary Workflows",
        resource: "notary-workflows",
        action: "update",
        scope: "organization",
        description: "Can update notary workflows"
      },
      {
        _id: "perm-notary-01",
        permissionId: "view-notary-applications",
        name: "View Notary Applications",
        resource: "notary-applications",
        action: "view",
        scope: "organization",
        description: "Can view notary applications"
      },
      {
        _id: "perm-notary-02",
        permissionId: "manage-notary-applications",
        name: "Manage Notary Applications",
        resource: "notary-applications",
        action: "manage",
        scope: "organization",
        description: "Can manage notary applications"
      },
      {
        _id: "perm-dashboard-01",
        permissionId: "view-dashboard",
        name: "View Dashboard",
        resource: "dashboard",
        action: "view",
        scope: "personal",
        description: "Can view personal dashboard"
      }
    ]
  },
  {
    _id: "02",
    roleId: "super-admin-02",
    name: "Super Admin",
    roleType: "super_admin",
    description: "System super administrator with broad access (excluding workflows)",
    isActive: true,
    permissions: [
      {
        _id: "perm-dashboard-01",
        permissionId: "view-dashboard",
        name: "View Dashboard",
        resource: "dashboard",
        action: "view",
        scope: "global",
        description: "Can view system dashboard"
      },
      {
        _id: "perm-accounts-01",
        permissionId: "manage-accounts",
        name: "Manage Accounts",
        resource: "accounts",
        action: "manage",
        scope: "global",
        description: "Can manage user accounts"
      },
      {
        _id: "perm-settings-01",
        permissionId: "manage-settings",
        name: "Manage Settings",
        resource: "settings",
        action: "manage",
        scope: "global",
        description: "Can manage system settings"
      },
      {
        _id: "perm-institutions-01",
        permissionId: "manage-institutions",
        name: "Manage Institutions",
        resource: "institutions",
        action: "manage",
        scope: "global",
        description: "Can manage institutions"
      }
      // Note: No workflow permissions for super admin
    ]
  },
  {
    _id: "03",
    roleId: "estamp-admin-03",
    name: "E-Stamp Admin",
    roleType: "estamp_admin",
    description: "E-Stamp administration role",
    isActive: true,
    permissions: [
      {
        _id: "perm-dashboard-01",
        permissionId: "view-dashboard",
        name: "View Dashboard",
        resource: "dashboard",
        action: "view",
        scope: "personal",
        description: "Can view personal dashboard"
      },
      {
        _id: "perm-stamps-01",
        permissionId: "manage-stamps",
        name: "Manage Stamps",
        resource: "stamps",
        action: "manage",
        scope: "organization",
        description: "Can manage digital stamps"
      },
      {
        _id: "perm-certificates-01",
        permissionId: "manage-certificates",
        name: "Manage Certificates",
        resource: "certificates",
        action: "manage",
        scope: "organization",
        description: "Can manage digital certificates"
      }
    ]
  },
  {
    _id: "04",
    roleId: "focal-person-04",
    name: "Focal Person",
    roleType: "focal_person",
    description: "Institutional focal person with limited access",
    isActive: true,
    permissions: [
      {
        _id: "perm-dashboard-01",
        permissionId: "view-dashboard",
        name: "View Dashboard",
        resource: "dashboard",
        action: "view",
        scope: "personal",
        description: "Can view personal dashboard"
      },
      {
        _id: "perm-reports-01",
        permissionId: "view-reports",
        name: "View Reports",
        resource: "reports",
        action: "view",
        scope: "organization",
        description: "Can view institutional reports"
      }
    ]
  }
];
