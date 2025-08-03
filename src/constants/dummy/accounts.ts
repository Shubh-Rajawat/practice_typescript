export const accountsData = [
  // Didier Ngabo - Notary Admin with workflow access
  {
    "userId": "didier-notary-admin-01",
    "firstName": "Didier",
    "lastName": "Ngabo",
    "email": "uwayo10@email.com",
    "password": "password@123",
    "username": "Notary Admin",
    "phoneNumber": "+250787524967",
    "nationalId": "1200080075448107",
    "dateOfBirth": "2000-04-03",
    "gender": "male",
    "status": "active",
    "userType": "citizen",
    "roleId": "710d5fcc-9be2-4863-a112-95313fd9c848",
    "institution": {
      "_id": "minijust-123",
      "name": "MINIJUST"
    },
    "accessRole": {
      "_id": "01",
      "roleId": "enotary-admin-01",
      "name": "E-Notary Admin",
      "roleType": "e_notary_admin"
    },
    "role": {
      "roleId": "enotary-admin-01",
      "name": "E-Notary Admin", 
      "roleType": "e_notary_admin"
    },
    "permissions": [
      {
        "permissionId": "view-workflows",
        "resource": "workflows",
        "action": "view",
        "scope": "organization"
      },
      {
        "permissionId": "manage-workflows",
        "resource": "workflows",
        "action": "manage",
        "scope": "organization"
      },
      {
        "permissionId": "view-notary-workflows",
        "resource": "notary-workflows",
        "action": "view",
        "scope": "organization"
      },
      {
        "permissionId": "create-notary-workflows",
        "resource": "notary-workflows",
        "action": "create",
        "scope": "organization"
      },
      {
        "permissionId": "update-notary-workflows",
        "resource": "notary-workflows",
        "action": "update",
        "scope": "organization"
      }
    ],
    "accountType": "enotaryAdmin",
    "type": "notaryAdmin",
    "hasResetPassword": true
  },
  // E-Notary Admin with workflow access
  {
    "userId": "enotary-admin-user-01",
    "firstName": "Marie",
    "lastName": "Uwimana",
    "email": "enotaryadmin@minijust.gov.rw",
    "password": "password123",
    "phoneNumber": "+250781234567",
    "nationalId": "1198812345678901",
    "dateOfBirth": "1988-03-20",
    "gender": "Female",
    "status": "active",
    "institution": {
      "_id": "minijust-123",
      "name": "MINIJUST"
    },
    "accessRole": {
      "_id": "01",
      "roleId": "enotary-admin-01",
      "name": "E-Notary Admin",
      "roleType": "enotary_admin"
    },
    "role": {
      "roleId": "enotary-admin-01",
      "name": "E-Notary Admin",
      "roleType": "enotary_admin"
    },
    "permissions": [
      {
        "permissionId": "view-workflows",
        "resource": "workflows",
        "action": "view",
        "scope": "organization"
      },
      {
        "permissionId": "manage-workflows",
        "resource": "workflows",
        "action": "manage",
        "scope": "organization"
      },
      {
        "permissionId": "view-notary-workflows",
        "resource": "notary-workflows",
        "action": "view",
        "scope": "organization"
      },
      {
        "permissionId": "create-notary-workflows",
        "resource": "notary-workflows",
        "action": "create",
        "scope": "organization"
      },
      {
        "permissionId": "update-notary-workflows",
        "resource": "notary-workflows",
        "action": "update",
        "scope": "organization"
      }
    ],
    "accountType": "enotaryAdmin",
    "hasResetPassword": true
  },
  {
    "firstName": "Gahigi",
    "lastName": "Mugabo",
    "email": "gahigimugabo@minijust.gov.rw",
    "phoneNumber": "+250785692481",
    "institution": {
      "_id": "123",
      "name": "MINIJUST"
    },
    "accessRole": {
      "_id": "123",
      "name": "E-Notary Admin"
    }
  },
  {
    "firstName": "Uwase",
    "lastName": "Mutesi",
    "email": "uwasemutesi@minijust.gov.rw",
    "phoneNumber": "+250781234567",
    "institution": {
      "_id": "123",
      "name": "MINIJUST"
    },
    "accessRole": {
      "_id": "123",
      "name": "E-Stamp Admin"
    }
  },
  {
    "firstName": "Cyusa",
    "lastName": "Ntwali",
    "email": "cyusantwali@gmail.com",
    "phoneNumber": "+250789876543",
    "institution": {
      "_id": "123",
      "name": "Kicukiro District"
    },
    "accessRole": {
      "_id": "123",
      "name": "Focal Person"
    }
  },
  {
    "firstName": "Kamali",
    "lastName": "Uwimana",
    "email": "kamaliuwimana@gmail.com",
    "phoneNumber": "+250787654321",
    "institution": {
      "_id": "123",
      "name": "Niboye Sector"
    },
    "accessRole": {
      "_id": "123",
      "name": "Focal Person"
    }
  },
  {
    "firstName": "Kagabo",
    "lastName": "Nsengimana",
    "email": "kagabonsengimana@gmail.com",
    "phoneNumber": "+250783456789",
    "institution": {
      "_id": "123",
      "name": "Gatare Cell"
    },
    "accessRole": {
      "_id": "123",
      "name": "Focal Person"
    }
  },
  {
    "firstName": "Gatete",
    "lastName": "Bizimana",
    "email": "gatetebizimana@minijust.gov.rw",
    "phoneNumber": "+250782345678",
    "institution": {
      "_id": "123",
      "name": "MINIJUST"
    },
    "accessRole": {
      "_id": "123",
      "name": "System Super Admin"
    }
  },
  {
    "firstName": "Umutoni",
    "lastName": "Gasana",
    "email": "umutonigasana@gmail.com",
    "phoneNumber": "+250788765432",
    "institution": {
      "_id": "123",
      "name": "MINALOC"
    },
    "accessRole": {
      "_id": "123",
      "name": "Focal Person"
    }
  },
  {
    "firstName": "Rugamba",
    "lastName": "Hakizimana",
    "email": "rugambahakizimana@gmail.com",
    "phoneNumber": "+250786543210",
    "institution": {
      "_id": "123",
      "name": "NPPS"
    },
    "accessRole": {
      "_id": "123",
      "name": "Focal Person"
    }
  }
];
