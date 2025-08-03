// Central Government entities with their dependent agencies and roles
export const centralGovernmentEntities = [
    { 
      id: 'pres1', 
      label: 'Office of the President', 
      value: 'office_of_president', 
      dependentAgencies: [],
      roles: [
        { id: 'role1', label: 'Focal Person', value: 'focal_person' }
      ]
    },
    { 
      id: 'min1', 
      label: 'Ministry of Finance', 
      value: 'minecofin',
      dependentAgencies: [
        { 
          id: 'da12', 
          label: 'Rwanda Revenue Authority (RRA)', 
          value: 'rra',
          roles: [
            { id: 'role1', label: 'Focal Person', value: 'focal_person' }
          ] 
        },
        { 
          id: 'da13', 
          label: 'National Bank of Rwanda (BNR)', 
          value: 'bnr',
          roles: [
            { id: 'role1', label: 'Focal Person', value: 'focal_person' }
          ] 
        }
      ],
      roles: [
        { id: 'role1', label: 'Focal Person', value: 'focal_person' }
      ]
    },
    { 
      id: 'min2', 
      label: 'Ministry of ICT and Innovation', 
      value: 'minict',
      dependentAgencies: [
        { 
          id: 'da1', 
          label: 'Rwanda Information Society Authority (RISA)', 
          value: 'risa',
          roles: [
            { id: 'role1', label: 'Focal Person', value: 'focal_person' }
          ] 
        },
        { 
          id: 'da2', 
          label: 'Rwanda Broadcasting Agency (RBA)', 
          value: 'rba',
          roles: [
            { id: 'role1', label: 'Focal Person', value: 'focal_person' }
          ] 
        }
      ],
      roles: [
        { id: 'role1', label: 'Focal Person', value: 'focal_person' }
      ]
    },
    { 
      id: 'min3', 
      label: 'Ministry of Justice', 
      value: 'minijust',
      dependentAgencies: [
        { 
          id: 'da10', 
          label: 'Rwanda Correctional Service (RCS)', 
          value: 'rcs',
          roles: [
            { id: 'role1', label: 'Focal Person', value: 'focal_person' }
          ] 
        },
        { 
          id: 'da11', 
          label: 'Rwanda Law Reform Commission (RLRC)', 
          value: 'rlrc',
          roles: [
            { id: 'role1', label: 'Focal Person', value: 'focal_person' }
          ] 
        }
      ],
      roles: [
        { id: 'role1', label: 'Super Admin', value: 'super_admin' },
        { id: 'role2', label: 'E-Notary Admin', value: 'enotary_admin' },
        { id: 'role3', label: 'E-Stamp Admin', value: 'estamp_admin' }
      ]
    },
    { 
      id: 'min4', 
      label: 'Ministry of Foreign Affairs', 
      value: 'minaffet',
      dependentAgencies: [
        { 
          id: 'da14', 
          label: 'Rwanda Diplomatic Mission', 
          value: 'rdm',
          roles: [
            { id: 'role1', label: 'Focal Person', value: 'focal_person' }
          ] 
        }
      ],
      roles: [
        { id: 'role1', label: 'Focal Person', value: 'focal_person' }
      ]
    },
    { 
      id: 'min5', 
      label: 'Ministry of Infrastructure', 
      value: 'mininfra',
      dependentAgencies: [
        { 
          id: 'da8', 
          label: 'Rwanda Transport Development Agency (RTDA)', 
          value: 'rtda',
          roles: [
            { id: 'role1', label: 'Focal Person', value: 'focal_person' }
          ] 
        },
        { 
          id: 'da9', 
          label: 'Rwanda Housing Authority (RHA)', 
          value: 'rha',
          roles: [
            { id: 'role1', label: 'Focal Person', value: 'focal_person' }
          ] 
        }
      ],
      roles: [
        { id: 'role1', label: 'Focal Person', value: 'focal_person' }
      ]
    },
    { 
      id: 'min6', 
      label: 'Ministry of Education', 
      value: 'mineduc',
      dependentAgencies: [
        { 
          id: 'da3', 
          label: 'University of Rwanda (UR)', 
          value: 'ur',
          roles: [
            { id: 'role1', label: 'Focal Person', value: 'focal_person' }
          ] 
        },
        { 
          id: 'da4', 
          label: 'Rwanda TVET Board (RTB)', 
          value: 'rtb',
          roles: [
            { id: 'role1', label: 'Focal Person', value: 'focal_person' }
          ] 
        },
        { 
          id: 'da5', 
          label: 'Rwanda Education Board (REB)', 
          value: 'reb',
          roles: [
            { id: 'role1', label: 'Focal Person', value: 'focal_person' }
          ] 
        }
      ],
      roles: [
        { id: 'role1', label: 'Focal Person', value: 'focal_person' }
      ]
    },
    { 
      id: 'min7', 
      label: 'Ministry of Health', 
      value: 'moh',
      dependentAgencies: [
        { 
          id: 'da6', 
          label: 'Rwanda Biomedical Centre (RBC)', 
          value: 'rbc',
          roles: [
            { id: 'role1', label: 'Focal Person', value: 'focal_person' }
          ] 
        },
        { 
          id: 'da7', 
          label: 'Rwanda Food and Drugs Authority (FDA)', 
          value: 'fda',
          roles: [
            { id: 'role1', label: 'Focal Person', value: 'focal_person' }
          ] 
        }
      ],
      roles: [
        { id: 'role1', label: 'Focal Person', value: 'focal_person' }
      ]
    },
    { 
      id: 'min8', 
      label: 'Ministry of Sports', 
      value: 'minsports', 
      dependentAgencies: [],
      roles: [
        { id: 'role1', label: 'Focal Person', value: 'focal_person' }
      ]
    },
    { 
      id: 'min9', 
      label: 'Ministry of Environment', 
      value: 'minenv', 
      dependentAgencies: [],
      roles: [
        { id: 'role1', label: 'Focal Person', value: 'focal_person' }
      ]
    },
    { 
      id: 'min10', 
      label: 'Ministry of Agriculture', 
      value: 'minagri',
      dependentAgencies: [
        { 
          id: 'da15', 
          label: 'Rwanda Agriculture and Animal Resources Development Board (RAB)', 
          value: 'rab',
          roles: [
            { id: 'role1', label: 'Focal Person', value: 'focal_person' }
          ] 
        }
      ],
      roles: [
        { id: 'role1', label: 'Focal Person', value: 'focal_person' }
      ]
    }
  ];
  
  // Independent Agencies with roles
  export const independentAgencies = [
    { 
      id: 'ia1', 
      label: 'Rwanda Development Board (RDB)', 
      value: 'rdb',
      roles: [
        { id: 'role1', label: 'Focal Person', value: 'focal_person' }
      ]
    },
    { 
      id: 'ia2', 
      label: 'Rwanda Governance Board (RGB)', 
      value: 'rgb',
      roles: [
        { id: 'role1', label: 'Focal Person', value: 'focal_person' }
      ]
    },
    { 
      id: 'ia3', 
      label: 'Rwanda Utilities Regulatory Authority (RURA)', 
      value: 'rura',
      roles: [
        { id: 'role1', label: 'Focal Person', value: 'focal_person' }
      ]
    },
    { 
      id: 'ia4', 
      label: 'National Electoral Commission (NEC)', 
      value: 'nec',
      roles: [
        { id: 'role1', label: 'Focal Person', value: 'focal_person' }
      ]
    },
    { 
      id: 'ia5', 
      label: 'National Public Prosecution Authority (NPPA)', 
      value: 'nppa',
      roles: [
        { id: 'role1', label: 'Focal Person', value: 'focal_person' }
      ]
    },
    { 
      id: 'ia6', 
      label: 'Rwanda National Police (RNP)', 
      value: 'rnp',
      roles: [
        { id: 'role1', label: 'Focal Person', value: 'focal_person' }
      ]
    },
    { 
      id: 'ia7', 
      label: 'National Cyber Security Authority (NCSA)', 
      value: 'ncsa',
      roles: [
        { id: 'role1', label: 'Focal Person', value: 'focal_person' }
      ]
    }
  ];
  
  // Provinces with roles
  export const provinces = [
    { label: 'Kigali City', value: 'Kigali', roles: [{ id: 'role1', label: 'Focal Person', value: 'focal_person' }] },
    { label: 'Eastern Province', value: 'East', roles: [{ id: 'role1', label: 'Focal Person', value: 'focal_person' }] },
    { label: 'Northern Province', value: 'North', roles: [{ id: 'role1', label: 'Focal Person', value: 'focal_person' }] },
    { label: 'Southern Province', value: 'South', roles: [{ id: 'role1', label: 'Focal Person', value: 'focal_person' }] },
    { label: 'Western Province', value: 'West', roles: [{ id: 'role1', label: 'Focal Person', value: 'focal_person' }] }
  ];
  
  // Institution Types
  export const institutionTypes = [
    { id: 'it1', label: 'Central Government', value: 'central_government' },
    { id: 'it2', label: 'National Agency', value: 'national_agency' },
    { id: 'it3', label: 'Local Government', value: 'local_government' }
  ];
  
  // Agency Types
  export const agencyTypes = [
    { id: 'at1', label: 'Independent Agency', value: 'independent' },
    { id: 'at2', label: 'Dependent Agency', value: 'dependent' }
  ];
  
  // Local Government Types
  export const localGovernmentTypes = [
    { id: 'lg1', label: 'Province', value: 'province' },
    { id: 'lg2', label: 'District', value: 'district' },
    { id: 'lg3', label: 'Sector', value: 'sector' },
    { id: 'lg4', label: 'Cell', value: 'cell' }
  ];