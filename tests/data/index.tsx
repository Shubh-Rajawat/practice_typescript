export const accounts = [
  {
    _id: "726fe880-53d9-11ef-99e9-5f67ed1ea81c",
    firstName: "Demo",
    lastName: "Test",
    email: "kibugenza@gmail.com",
    phoneNumber: "0787393487",
    centerId: "41952230-4087-11ef-a212-775b580fa16d",
    accessRoleId: "d7ab8c00-53d8-11ef-8b48-cea65120d7f9",
    resetPasswordToken: null,
    hasResetPassword: true,
    center: {
      _id: "41952230-4087-11ef-a212-775b580fa16d",
      name: "Kacyiru Center",
      shortName: "KAC",
      contactNumber: null,
      country: "Rwanda",
      province: "Kigali",
      district: "Gasabo",
      sector: "Gatsata",
      cell: "Karuruma",
      village: "Akimihigo",
      capacity: 50,
      availableSlots: 150,
      latitude: -1.91407944388515,
      longitude: 30.040184139856258,
      countryDetail: {
        name: "Rwanda",
        id: "781374e0-407f-11ef-b937-37b6958a0782",
      },
      provinceDetail: {
        name: "Kigali",
        id: "def499e0-3ef0-11ef-a0f6-69ec3dd34d15",
      },
      districtDetail: {
        name: "Gasabo",
        id: "8c27d910-3f50-11ef-9142-6aa427e9adb6",
      },
      sectorDetail: {
        name: "Gatsata",
        id: "69c05830-4071-11ef-b4ce-bf8c3b3515b3",
      },
      cellDetail: {
        name: "Karuruma",
        id: "852b5bd0-4074-11ef-8fd1-b6423f3e52d8",
      },
      villageDetail: {
        name: "Akimihigo",
        id: "ca02b410-4079-11ef-bde1-485e6fa95c12",
      },
    },
    accessRole: {
      _id: "d7ab8c00-53d8-11ef-8b48-cea65120d7f9",
      name: "Test access",
      value: "test",
      status: "active",
    },
  },
];

export const countriesData = [
  {
    _id: "781374e0-407f-11ef-b937-37b6958a0782",
    name: "Rwanda",
    status: "active",
  },
];

export const provincesData = [
  {
    _id: "def499e0-3ef0-11ef-a0f6-69ec3dd34d15",
    name: "Kigali",
    status: "active",
  },
];

export const districtsData = [
  {
    _id: "7b7d9e70-3f6d-11ef-9eff-6a5de8c1d480",
    province: null,
    name: "Huye",
    status: "active",
    provinceDetail: {
      name: null,
      id: "5e03cd90-3ef2-11ef-af66-67ab2dec74f7",
    },
  },
];

export const sectorsData = [
  {
    _id: "6ebb5e70-4071-11ef-bd02-6b8bf74508ec",
    province: null,
    district: null,
    name: "Busanze",
    status: "active",
    provinceDetail: {
      name: null,
      id: "5e0bbcd0-3ef2-11ef-8c15-5a5e83ee8a8a",
    },
    districtDetail: {
      name: null,
      id: "d8df0800-3f55-11ef-aeee-d70c56dbd510",
    },
  },
];

export const cellsData = [
  {
    _id: "f08e5b20-4074-11ef-a956-61ee0860ebf9",
    province: null,
    district: null,
    sector: null,
    name: "Buruba",
    status: "active",
    provinceDetail: {
      name: null,
      id: "5e0701e0-3ef2-11ef-9030-166c1a41a752",
    },
    districtDetail: {
      name: null,
      id: "e79f8cb0-3f88-11ef-9e7b-8a6df51c54fa",
    },
    sectorDetail: {
      name: null,
      id: "706c69d0-4071-11ef-8226-09f8203bafb8",
    },
  },
];

export const villagesData = [
  {
    _id: "291451c0-407a-11ef-b871-46b4d723fe85",
    province: null,
    district: null,
    sector: null,
    cell: null,
    name: "Abanyangeyo",
    status: "active",
    provinceDetail: {
      name: null,
      id: "def499e0-3ef0-11ef-a0f6-69ec3dd34d15",
    },
    districtDetail: {
      name: null,
      id: "8c27d910-3f50-11ef-9142-6aa427e9adb6",
    },
    sectorDetail: {
      name: null,
      id: "6a1c33d0-4071-11ef-94fc-f3779f6e45b9",
    },
    cellDetail: {
      name: null,
      id: "88dddc80-4074-11ef-b239-23bfe176c402",
    },
  },
];

export const familyMembers = [
  {
    _id: "e8fd03a7-6c1f-493d-8f74-ae69a9d59a5d",
    idNumber: null,
    institution: null,
    firstName: "NEZAPRINCESSE ALBA ",
    lastName: "RWEMA",
    maritalStatus: "SINGLE",
    spouse: null,
    province: "Kigali City",
    district: "Kicukiro",
    sector: "Nyarugunga",
    cell: "Kamashashi",
    village: "Mulindi",
    dob: "2016-06-09",
    gender: "FEMALE",
    address: "",
    parent: [
      {
        type: "FATHER",
        idNumber: "1198080010618099",
        name: "Aimable RWEMA",
      },
      {
        type: "MOTHER",
        idNumber: "1198770003030095",
        name: "Alphonsine MUHAWENIMANA",
      },
    ],
    membershipType: "CHILD",
  },
  {
    _id: "04358086-c900-462f-b872-01122563cc50",
    idNumber: null,
    institution: null,
    firstName: "SHAMI PRINCE ",
    lastName: "RWEMA",
    maritalStatus: "SINGLE",
    spouse: null,
    province: "Kigali City",
    district: "Kicukiro",
    sector: "Nyarugunga",
    cell: "Kamashashi",
    village: "Mulindi",
    dob: "2012-10-24",
    gender: "MALE",
    address: "",
    parent: [
      {
        type: "FATHER",
        idNumber: "1198080010618099",
        name: "Aimable RWEMA",
      },
      {
        type: "MOTHER",
        idNumber: "1198770003030095",
        name: "Alphonsine MUHAWENIMANA",
      },
    ],
    membershipType: "CHILD",
  },
];
