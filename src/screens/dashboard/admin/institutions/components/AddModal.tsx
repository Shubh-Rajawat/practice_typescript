/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React, { FC } from 'react';
import {
  Button,
  Checkbox,
  CheckboxGroup,
  Input,
  SelectPicker,
  Panel,
  Divider,
  InputGroup,
} from 'rsuite';
import { Formik, Form, FieldArray } from 'formik';
import * as Yup from 'yup';
import {
  useCreateInstitution,
  useFetchInstitutions,
} from '@/hooks/useInstitutions';
import { Provinces, Districts, Sectors, Cells, Villages } from 'rwanda';

const categoryOptions = [
  { label: 'Central Government', value: 'central_government' },
  { label: 'Local government', value: 'local_government' },
  { label: 'Government Agency', value: 'government_agency' },
];

const roleOptions = [{ label: 'Admin', value: 'admin' }];
const departmentOptions = [{ label: 'Audit', value: 'audit' }];

const contactTypeOptions = [{ label: 'Email', value: 'email' }];

const initialValues = {
  name: '',
  category: '',
  legalPersonality: true,
  departments: [],
  institutionRoles: [],
  addresses: [
    {
      province: '',
      district: '',
      sector: '',
      cell: '',
      village: '',
      postalCode: '',
      physicalAddress: '',
    },
  ],
  contacts: [
    {
      contactType: '',
      value: '',
      isPrimary: undefined,
    },
  ],
};

const validationSchema = Yup.object({
  name: Yup.string().required('Required'),
  category: Yup.string().required('Required'),
  legalPersonality: Yup.boolean(),
});

interface IInstitutionProps {
  handleClose: () => void;
  fetchData: () => void;
}
const InstitutionForm: FC<IInstitutionProps> = ({ handleClose, fetchData }) => {
  const { createInstitution } = useCreateInstitution();
  const handleSubmit = async (values: typeof initialValues) => {
    try {
      const response = await createInstitution(values);
      console.log(response);
      if (response) {
        fetchData();
        handleClose();
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Panel
      bordered
      header="Institution Form"
      style={{ maxWidth: 800, margin: 'auto' }}
    >
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue, errors }) => (
          <Form>
            <div style={{ marginBottom: 20 }}>
              <label>Name</label>
              <Input
                name="name"
                value={values.name}
                onChange={(val) => setFieldValue('name', val)}
              />
              {errors.name && <div style={{ color: 'red' }}>{errors.name}</div>}
            </div>

            <div style={{ marginBottom: 20 }}>
              <label>Category</label>
              <SelectPicker
                data={categoryOptions}
                value={values.category}
                onChange={(val) => setFieldValue('category', val)}
                style={{ width: '100%' }}
              />
            </div>

            <div style={{ marginBottom: 20 }}>
              <Checkbox
                checked={values.legalPersonality}
                onChange={(_, checked) =>
                  setFieldValue('legalPersonality', checked)
                }
              >
                Legal Personality
              </Checkbox>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label>Departments</label>
              <CheckboxGroup
                name="departments"
                value={values.departments}
                onChange={(val) => setFieldValue('departments', val)}
              >
                {departmentOptions.map((dep) => (
                  <Checkbox key={dep.value} value={dep.value}>
                    {dep.label}
                  </Checkbox>
                ))}
              </CheckboxGroup>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label>Institution Roles</label>
              <CheckboxGroup
                name="institutionRoles"
                value={values.institutionRoles}
                onChange={(val) => setFieldValue('institutionRoles', val)}
              >
                {roleOptions.map((role) => (
                  <Checkbox key={role.value} value={role.value}>
                    {role.label}
                  </Checkbox>
                ))}
              </CheckboxGroup>
            </div>

            <Divider>Address</Divider>

            {/* <FieldArray name="addresses">
              {() => (
                <div>
                  {values.addresses.map((addr, index) => (
                    <div key={index}>
                      <InputGroup inside style={{ marginBottom: 10 }}>
                        <InputGroup.Addon>Province</InputGroup.Addon>
                        <Input
                          value={addr.province}
                          onChange={(val) =>
                            setFieldValue(`addresses[${index}].province`, val)
                          }
                        />
                      </InputGroup>
                      <InputGroup inside style={{ marginBottom: 10 }}>
                        <InputGroup.Addon>District</InputGroup.Addon>
                        <Input
                          value={addr.district}
                          onChange={(val) =>
                            setFieldValue(`addresses[${index}].district`, val)
                          }
                        />
                      </InputGroup>
                      <InputGroup inside style={{ marginBottom: 10 }}>
                        <InputGroup.Addon>Sector</InputGroup.Addon>
                        <Input
                          value={addr.sector}
                          onChange={(val) =>
                            setFieldValue(`addresses[${index}].sector`, val)
                          }
                        />
                      </InputGroup>
                      <InputGroup inside style={{ marginBottom: 10 }}>
                        <InputGroup.Addon>Cell</InputGroup.Addon>
                        <Input
                          value={addr.cell}
                          onChange={(val) =>
                            setFieldValue(`addresses[${index}].cell`, val)
                          }
                        />
                      </InputGroup>
                      <InputGroup inside style={{ marginBottom: 10 }}>
                        <InputGroup.Addon>Village</InputGroup.Addon>
                        <Input
                          value={addr.village}
                          onChange={(val) =>
                            setFieldValue(`addresses[${index}].village`, val)
                          }
                        />
                      </InputGroup>
                      <InputGroup inside style={{ marginBottom: 10 }}>
                        <InputGroup.Addon>Postal Code</InputGroup.Addon>
                        <Input
                          value={addr.postalCode}
                          onChange={(val) =>
                            setFieldValue(`addresses[${index}].postalCode`, val)
                          }
                        />
                      </InputGroup>
                      <InputGroup inside style={{ marginBottom: 20 }}>
                        <InputGroup.Addon>Physical Address</InputGroup.Addon>
                        <Input
                          value={addr.physicalAddress}
                          onChange={(val) =>
                            setFieldValue(
                              `addresses[${index}].physicalAddress`,
                              val
                            )
                          }
                        />
                      </InputGroup>
                    </div>
                  ))}
                </div>
              )}
            </FieldArray> */}

            <FieldArray name="addresses">
              {() => (
                <div>
                  {values.addresses.map((addr, index) => {
                    const provinces = Provinces();
                    console.log('************', provinces);
                    const districts = Districts(addr.province) || [];
                    const sectors = Sectors(addr.province, addr.district) || [];
                    const cells =
                      Cells(addr.province, addr.district, addr.sector) || [];
                    const villages =
                      Villages(
                        addr.province,
                        addr.district,
                        addr.sector,
                        addr.cell
                      ) || [];

                    return (
                      <div key={index}>
                        <SelectPicker
                          data={provinces.map((p: any) => ({
                            label: p,
                            value: p,
                          }))}
                          value={addr.province}
                          placeholder="Select Province"
                          style={{ width: '100%', marginBottom: 10 }}
                          onChange={(val) => {
                            setFieldValue(`addresses[${index}].province`, val);
                            setFieldValue(`addresses[${index}].district`, '');
                            setFieldValue(`addresses[${index}].sector`, '');
                            setFieldValue(`addresses[${index}].cell`, '');
                            setFieldValue(`addresses[${index}].village`, '');
                          }}
                        />
                        <SelectPicker
                          data={districts.map((d: any) => ({
                            label: d,
                            value: d,
                          }))}
                          value={addr.district}
                          placeholder="Select District"
                          style={{ width: '100%', marginBottom: 10 }}
                          onChange={(val) => {
                            setFieldValue(`addresses[${index}].district`, val);
                            setFieldValue(`addresses[${index}].sector`, '');
                            setFieldValue(`addresses[${index}].cell`, '');
                            setFieldValue(`addresses[${index}].village`, '');
                          }}
                        />
                        <SelectPicker
                          data={sectors.map((s: any) => ({
                            label: s,
                            value: s,
                          }))}
                          value={addr.sector}
                          placeholder="Select Sector"
                          style={{ width: '100%', marginBottom: 10 }}
                          onChange={(val) => {
                            setFieldValue(`addresses[${index}].sector`, val);
                            setFieldValue(`addresses[${index}].cell`, '');
                            setFieldValue(`addresses[${index}].village`, '');
                          }}
                        />
                        <SelectPicker
                          data={cells.map((c: any) => ({
                            label: c,
                            value: c,
                          }))}
                          value={addr.cell}
                          placeholder="Select Cell"
                          style={{ width: '100%', marginBottom: 10 }}
                          onChange={(val) => {
                            setFieldValue(`addresses[${index}].cell`, val);
                            setFieldValue(`addresses[${index}].village`, '');
                          }}
                        />
                        <SelectPicker
                          data={villages.map((v: any) => ({
                            label: v,
                            value: v,
                          }))}
                          value={addr.village}
                          placeholder="Select Village"
                          style={{ width: '100%', marginBottom: 10 }}
                          onChange={(val) =>
                            setFieldValue(`addresses[${index}].village`, val)
                          }
                        />
                        <InputGroup inside style={{ marginBottom: 20 }}>
                          <Input
                            placeholder="Postal Code"
                            value={addr.postalCode}
                            onChange={(val) =>
                              setFieldValue(
                                `addresses[${index}].postalCode`,
                                val
                              )
                            }
                          />
                        </InputGroup>
                        <InputGroup inside style={{ marginBottom: 20 }}>
                          <Input
                            placeholder="Physical Address"
                            value={addr.physicalAddress}
                            onChange={(val) =>
                              setFieldValue(
                                `addresses[${index}].physicalAddress`,
                                val
                              )
                            }
                          />
                        </InputGroup>
                      </div>
                    );
                  })}
                </div>
              )}
            </FieldArray>

            <Divider>Contact</Divider>

            <FieldArray name="contacts">
              {() => (
                <div>
                  {values.contacts.map((contact, index) => (
                    <div key={index} style={{ marginBottom: 20 }}>
                      <label>Contact Type</label>
                      <SelectPicker
                        data={contactTypeOptions}
                        value={contact.contactType}
                        onChange={(val) =>
                          setFieldValue(`contacts[${index}].contactType`, val)
                        }
                        style={{ width: '100%', marginBottom: 10 }}
                      />
                      <Input
                        placeholder="Value"
                        value={contact.value}
                        onChange={(val) =>
                          setFieldValue(`contacts[${index}].value`, val)
                        }
                      />
                      <Checkbox
                        checked={contact.isPrimary}
                        onChange={(_, checked) =>
                          setFieldValue(`contacts[${index}].isPrimary`, checked)
                        }
                        style={{ marginTop: 10 }}
                      >
                        Primary Contact
                      </Checkbox>
                    </div>
                  ))}
                </div>
              )}
            </FieldArray>

            <Divider />
            <Button appearance="primary" type="submit">
              Submit
            </Button>
          </Form>
        )}
      </Formik>
    </Panel>
  );
};

export default InstitutionForm;
