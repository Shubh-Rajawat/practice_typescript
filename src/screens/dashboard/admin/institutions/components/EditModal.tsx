'use client';
/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { FC, useMemo } from 'react';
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
  usePatchInstitution,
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

const defaultInitialValues = {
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
      isPrimary: false,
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
  selectedData: any;
  fetchData: () => void;
}

const InstitutionEditForm: FC<IInstitutionProps> = ({
  handleClose,
  selectedData,
  fetchData,
}) => {
  const { patchInstitution } = usePatchInstitution();
  console.log(selectedData);

  // Transform selectedData to match initialValues format
  const initialValues = useMemo(() => {
    if (!selectedData) return defaultInitialValues;

    return {
      name: selectedData.name || '',
      category: selectedData.category || '',
      legalPersonality: selectedData.legalPersonality ?? true,
      departments: selectedData.departments || [],
      institutionRoles: selectedData.institutionRoles || [],
      addresses:
        selectedData.addresses?.length > 0
          ? selectedData.addresses.map((addr: any) => ({
              province: addr.province || '',
              district: addr.district || '',
              sector: addr.sector || '',
              cell: addr.cell || '',
              village: addr.village || '',
              postalCode: addr.postalCode || '',
              physicalAddress: addr.physicalAddress || '',
            }))
          : defaultInitialValues.addresses,
      contacts:
        selectedData.contacts?.length > 0
          ? selectedData.contacts.map((c: any) => ({
              contactType: c.contactType || '',
              value: c.value || '',
              isPrimary: !!c.isPrimary,
            }))
          : defaultInitialValues.contacts,
    };
  }, [selectedData]);

  const handleSubmit = async (values: typeof defaultInitialValues) => {
    try {
      // Only send the fields you want to update
      const payload = {
        name: values.name,
        category: values.category,
        legalPersonality: values.legalPersonality,
      };
      const response = await patchInstitution(selectedData.institutionId || selectedData._id, payload);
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
        enableReinitialize // ✅ key for form re-population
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
              {errors.name && (
                <div style={{ color: 'red' }}>{String(errors.name)}</div>
              )}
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

            <Button appearance="primary" type="submit">
              Submit
            </Button>
          </Form>
        )}
      </Formik>
    </Panel>
  );
};

export default InstitutionEditForm;
