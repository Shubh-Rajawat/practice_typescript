export const menusData = [
  {
    _id: "01", 
    name: "E-Notary Admin Menu Access",
    role: {
      _id: "01",
      name: "E-Notary Admin",
      roleType: "e_notary_admin"
    },
    permissions: {
      menus: [
        "Dashboard",
        "Workflows", 
        "Notary Applications",
        "Notaries",
        "Analytics",
        "Reports",
        "Appointments"
      ],
      operationMenus: {
        read: [
          "Dashboard",
          "Workflows",
          "Notary Applications", 
          "Notaries",
          "Analytics",
          "Reports",
          "Appointments"
        ],
        create: [
          "Workflows",
          "Notary Applications",
          "Appointments"
        ],
        update: [
          "Workflows",
          "Notary Applications",
          "Appointments"
        ],
        delete: [
          "Notary Applications"
        ]
      },
      operationPaths: {
        _POST: [
          "/api/workflows",
          "/api/workflows/notary-application",
          "/api/notary-applications",
          "/api/appointments"
        ],
        _GET: [
          "/api/workflows",
          "/api/workflows/notary-application", 
          "/api/notary-applications",
          "/api/dashboard",
          "/api/analytics",
          "/api/reports",
          "/api/appointments",
          "/api/notaries"
        ],
        _PUT: [
          "/api/workflows",
          "/api/workflows/notary-application",
          "/api/notary-applications",
          "/api/appointments"
        ],
        _DELETE: [
          "/api/notary-applications"
        ]
      }
    }
  },
  {
    _id: "02",
    name: "Super Admin Menu Access",
    role: {
      _id: "02", 
      name: "Super Admin",
      roleType: "super_admin"
    },
    permissions: {
      menus: [
        "Dashboard",
        "Analytics",
        "Reports", 
        "Accounts",
        "Settings",
        "Institutions",
        "Services",
        "Digital Certificates"
      ],
      operationMenus: {
        read: [
          "Dashboard",
          "Analytics",
          "Reports",
          "Accounts", 
          "Settings",
          "Institutions",
          "Services",
          "Digital Certificates"
        ],
        create: [
          "Accounts",
          "Institutions",
          "Services",
          "Digital Certificates"
        ],
        update: [
          "Accounts",
          "Institutions", 
          "Services",
          "Settings"
        ],
        delete: [
          "Accounts",
          "Institutions"
        ]
      },
      operationPaths: {
        _POST: [
          "/api/accounts",
          "/api/institutions",
          "/api/services",
          "/api/certificates"
        ],
        _GET: [
          "/api/dashboard",
          "/api/analytics", 
          "/api/reports",
          "/api/accounts",
          "/api/settings",
          "/api/institutions",
          "/api/services",
          "/api/certificates"
        ],
        _PUT: [
          "/api/accounts",
          "/api/institutions",
          "/api/services",
          "/api/settings"
        ],
        _DELETE: [
          "/api/accounts",
          "/api/institutions"
        ]
      }
    }
  },
  {
    _id: "03",
    name: "E-Stamp Admin Menu Access",
    role: {
      _id: "03",
      name: "E-Stamp Admin", 
      roleType: "estamp_admin"
    },
    permissions: {
      menus: [
        "Dashboard",
        "Digital Certificates",
        "Stamps",
        "Reports",
        "Analytics"
      ],
      operationMenus: {
        read: [
          "Dashboard",
          "Digital Certificates",
          "Stamps",
          "Reports", 
          "Analytics"
        ],
        create: [
          "Digital Certificates",
          "Stamps"
        ],
        update: [
          "Digital Certificates",
          "Stamps"
        ],
        delete: [
          "Stamps"
        ]
      },
      operationPaths: {
        _POST: [
          "/api/certificates",
          "/api/stamps"
        ],
        _GET: [
          "/api/dashboard",
          "/api/certificates",
          "/api/stamps",
          "/api/reports",
          "/api/analytics"
        ],
        _PUT: [
          "/api/certificates",
          "/api/stamps"
        ],
        _DELETE: [
          "/api/stamps"
        ]
      }
    }
  },
  {
    _id: "04",
    name: "Focal Person Menu Access", 
    role: {
      _id: "04",
      name: "Focal Person",
      roleType: "focal_person"
    },
    permissions: {
      menus: [
        "Dashboard",
        "Reports",
        "Notifications"
      ],
      operationMenus: {
        read: [
          "Dashboard",
          "Reports",
          "Notifications"
        ],
        create: [],
        update: [],
        delete: []
      },
      operationPaths: {
        _POST: [],
        _GET: [
          "/api/dashboard",
          "/api/reports",
          "/api/notifications"
        ],
        _PUT: [],
        _DELETE: []
      }
    }
  }
];
