import React, { useContext, useState, useEffect } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import toastMessage from '@/utils/common/toastMessage';
// Removed direct import - using hook instead
import { useSignatureActions } from '@/hooks/useCertificates';
import { getStorage } from '@/utils/storage';
import { UserType } from '@/types/User';
import { SignatureFormData } from '@/types/Signature';
import {
  Modal,
  Text,
  Panel,
  FlexboxGrid,
  Avatar,
  Stack
} from 'rsuite';
import { Shield, Lock, Image, FileDownload } from '@rsuite/icons';
import Input from '@/components/input';
import Button from '@/components/button';
import SelectDropdown from '@/components/select';

interface AddSignatureProps {
  handleClose: () => void;
  getData: () => void;
  selectedData?: any;
}

export default function AddSignature({
  handleClose,
  getData,
  selectedData,
}: AddSignatureProps) {
  const { translation } = useContext(LanguageContext);
  const [user, setUser] = useState<UserType | null>(null);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditMode = !!(selectedData && selectedData.id);

  const {
    createSignature,
    updateSignature,
    isCreating,
    isUpdating,
    createError,
    updateError,
  } = useSignatureActions();

  const validationSchema = Yup.object({
    pfxFile: Yup.mixed()
      .nullable()
      .test('file-required', 'PFX certificate file is required', function (value) {
        if (isEditMode) return true;
        return value ? true : this.createError({ message: 'PFX certificate file is required' });
      })
      .test('file-type', 'Only PFX certificate files are allowed (.pfx, .p12)', function (value) {
        if (!value) return true;
        const file = value as File;
        return file.name?.endsWith('.pfx') || file.name?.endsWith('.p12');
      })
      .test('file-size', 'File size must be less than 5MB', function (value) {
        if (!value) return true;
        const file = value as File;
        return file.size <= 5 * 1024 * 1024; // 5MB
      }),
    signatureImage: Yup.mixed()
      .nullable()
      .test('file-required', 'Signature image is required', function (value) {
        if (isEditMode) return true;
        return value ? true : this.createError({ message: 'Signature image is required' });
      })
      .test('file-type', 'Only image files are allowed (PNG, JPG, JPEG)', function (value) {
        if (!value) return true;
        const file = value as File;
        return file.type.startsWith('image/') &&
          (file.type === 'image/png' ||
            file.type === 'image/jpeg' ||
            file.type === 'image/jpg');
      })
      .test('file-size', 'Image size must be less than 2MB', function (value) {
        if (!value) return true;
        const file = value as File;
        return file.size <= 2 * 1024 * 1024; // 2MB
      }),
    password: Yup.string()
      .required('Certificate password is required')
      .min(1, 'Certificate password cannot be empty'),
    type: Yup.string()
      .required('Signature type is required')
      .oneOf(['personal', 'officialRole'], 'Invalid signature type'),
  });

  const formik = useFormik<SignatureFormData>({
    initialValues: {
      pfxFile: null,
      signatureImage: null,
      password: '',
      type: 'personal',
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        setIsSubmitting(true);

        if (!user?._id) {
          toastMessage('error', 'User not found. Please log in again.');
          return;
        }

        if (isEditMode) {
          // For update, convert files to base64
          let pfxBase64 = '';
          let imageBase64 = '';

          if (values.pfxFile) {
            pfxBase64 = await fileToBase64(values.pfxFile);
          }

          if (values.signatureImage) {
            imageBase64 = await fileToBase64(values.signatureImage);
          }

          await updateSignature(selectedData.id, {
            pfxFile: pfxBase64,
            signatureImage: imageBase64,
            password: values.password,
          });
          toastMessage('success', 'Digital signature updated successfully');
        } else {
          // For create, pass File objects directly as expected by the API
          if (!values.pfxFile || !values.signatureImage) {
            toastMessage('error', 'PFX certificate and signature image are required');
            return;
          }

          const payload = {
            pfxFile: values.pfxFile,
            signatureImage: values.signatureImage,
            password: values.password,
            userId: user._id,
            type: values.type,
          };

          await createSignature(payload);
          toastMessage('success', 'Digital signature created successfully');
        }

        getData();
        handleClose();
      } catch (error: any) {
        console.error('Error saving signature:', error);
        toastMessage('error', error.message || 'Failed to save digital signature');
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  // Get logged-in user
  useEffect(() => {
    const getLoggedInUser = async () => {
      try {
        const userData = await getStorage();
        setUser(userData);
      } catch (error) {
        console.error('Failed to get logged-in user:', error);
        toastMessage('error', 'Failed to get user information');
      }
    };
    getLoggedInUser();
  }, []);

  // Handle file uploads
  const handlePfxFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    formik.setFieldValue('pfxFile', file);
    formik.setFieldTouched('pfxFile', true);
  };

  const handleSignatureImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    formik.setFieldValue('signatureImage', file);
    formik.setFieldTouched('signatureImage', true);
  };

  // Convert file to base64
  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        // Remove data URL prefix to get just the base64 string
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = error => reject(error);
    });
  };

  const handleShowPassword = () => {
    setPasswordVisible(!passwordVisible);
  };

  const signatureTypes = [
    { label: 'Personal Signature', value: 'personal' },
    { label: 'Official Role Signature', value: 'officialRole' },
  ];

  const isFormValid = () => {
    return formik.values.password &&
      formik.values.type &&
      (!isEditMode ? (formik.values.pfxFile && formik.values.signatureImage) : true) &&
      !formik.errors.pfxFile &&
      !formik.errors.signatureImage &&
      !formik.errors.password &&
      !formik.errors.type;
  };
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 576;


  return (
    <div
      style={{
        maxHeight: '80vh',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: isMobile ? '1rem' : '1.5rem',
          background: 'linear-gradient(135deg, #078ece 0%, #0a9df0 100%)',
          color: 'white',
          borderRadius: '8px 8px 0 0',
        }}
      >
        <FlexboxGrid
          justify="space-between"
          align="middle"
          style={{
            flexDirection: isMobile ? 'column' : 'row',
            gap: isMobile ? '1rem' : 0,
            width: '100%',
          }}
        >
          <FlexboxGrid.Item style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Avatar
                circle
                style={{
                  background: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  width: '48px',
                  height: '48px',
                }}
              >
                <Shield style={{ fontSize: '24px' }} />
              </Avatar>
              <div>
                <Text style={{ fontSize: '18px', fontWeight: 'bold' }}>
                  {isEditMode ? 'Edit Digital Signature' : 'Create New Digital Signature'}
                </Text>

                <Text style={{ fontSize: '13px', color: 'rgba(255,255,255,0.9)' }}>
                  {isEditMode
                    ? 'Modify signature information and settings'
                    : 'Add a new digital signature to the system'}
                </Text>
              </div>
            </div>
          </FlexboxGrid.Item>

          <FlexboxGrid.Item style={{ display: 'flex', justifyContent: isMobile ? 'center' : 'flex-end', alignItems: 'center', width: isMobile ? '100%' : 'auto' }}>
            <div
              style={{
                padding: '6px 12px',
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '20px',
                border: '1px solid rgba(255,255,255,0.3)',
                fontSize: '12px',
                textAlign: 'center',
                minWidth: '100px'
              }}
            >
              <Text style={{ color: 'white' }}>
                {isEditMode ? 'Edit Mode' : 'Create Mode'}
              </Text>
            </div>
          </FlexboxGrid.Item>
        </FlexboxGrid>

      </div>

      {/* Content */}
      <div
        style={{
          flex: 1,
          overflow: 'auto',
          padding: isMobile ? '1rem' : '1.5rem',
          background: '#f8f9fa',
        }}
      >
        {/* Requirements */}
        <div
          style={{
            padding: '12px 16px',
            background: '#e6f7ff',
            border: '1px solid #91d5ff',
            borderRadius: '6px',
            marginBottom: '1rem',
            fontSize: isMobile ? '12px' : '13px',
          }}
        >
          <div style={{ fontWeight: '500', color: '#1890ff', marginBottom: '8px' }}>
            Digital Signature Requirements
          </div>
          <div style={{ color: '#666' }}>
            <div>• PFX Certificate: Must be a valid .pfx or .p12 file (max 5MB)</div>
            <div>• Signature Image: PNG, JPG, or JPEG format (max 2MB)</div>
            <div>• Password: Certificate password for authentication</div>
            <div>• Type: Choose the appropriate signature type</div>
          </div>
        </div>

        {/* Form Panel */}
        <Panel
          header={
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Shield style={{ color: '#078ece' }} />
              <Text weight="semibold">Signature Information</Text>
            </div>
          }
          bordered
          style={{ marginBottom: '1.5rem', background: 'white' }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
              gap: '1.5rem',
              marginBottom: '1rem',
            }}
          >
            {/* PFX Upload */}
            <div>
              <Text style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                PFX Certificate File {!isEditMode && '*'}
              </Text>
              <div
                style={{
                  border: '2px dashed #ddd',
                  borderRadius: '8px',
                  padding: '1rem',
                  textAlign: 'center',
                  background: formik.values.pfxFile ? '#f0f8ff' : '#fafafa',
                  borderColor: formik.touched.pfxFile && formik.errors.pfxFile ? '#ff4d4f' : '#ddd',
                }}
              >
                <input
                  type="file"
                  accept=".pfx,.p12"
                  onChange={handlePfxFileChange}
                  style={{ display: 'none' }}
                  id="pfx-file-input"
                />
                <label htmlFor="pfx-file-input" style={{ cursor: 'pointer', display: 'block' }}>
                  <FileDownload style={{ fontSize: '24px', color: '#078ece', marginBottom: '8px' }} />
                  <div style={{ fontWeight: '500', color: '#333' }}>
                    {formik.values.pfxFile ? formik.values.pfxFile.name : 'Click to upload PFX certificate'}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                    .pfx or .p12 files only (max 5MB)
                  </div>
                </label>
              </div>
              {formik.touched.pfxFile && formik.errors.pfxFile && (
                <Text style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '0.25rem' }}>
                  {formik.errors.pfxFile}
                </Text>
              )}
            </div>

            {/* Type Dropdown */}
            <SelectDropdown
              name="type"
              label="Signature Type *"
              placeholder="Select signature type"
              value={formik.values.type}
              onChange={(value) => formik.setFieldValue('type', value)}
              error={formik.touched.type && formik.errors.type ? formik.errors.type : undefined}
              required
              options={signatureTypes}
            />
          </div>

          {/* Image Upload & Password */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
              gap: '1.5rem',
            }}
          >
            <div>
              <Text style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                Signature Image {!isEditMode && '*'}
              </Text>
              <div
                style={{
                  border: '2px dashed #ddd',
                  borderRadius: '8px',
                  padding: '1rem',
                  textAlign: 'center',
                  background: formik.values.signatureImage ? '#f0f8ff' : '#fafafa',
                  borderColor: formik.touched.signatureImage && formik.errors.signatureImage ? '#ff4d4f' : '#ddd',
                }}
              >
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/jpg"
                  onChange={handleSignatureImageChange}
                  style={{ display: 'none' }}
                  id="signature-image-input"
                />
                <label htmlFor="signature-image-input" style={{ cursor: 'pointer', display: 'block' }}>
                  <Image style={{ fontSize: '24px', color: '#078ece', marginBottom: '8px' }} />
                  <div style={{ fontWeight: '500', color: '#333' }}>
                    {formik.values.signatureImage
                      ? formik.values.signatureImage.name
                      : 'Click to upload signature image'}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                    PNG, JPG, or JPEG files only (max 2MB)
                  </div>
                </label>
              </div>
              {formik.touched.signatureImage && formik.errors.signatureImage && (
                <Text style={{ color: '#ff4d4f', fontSize: '12px', marginTop: '0.25rem' }}>
                  {formik.errors.signatureImage}
                </Text>
              )}
            </div>

            <Input
              name="password"
              label="Certificate Password *"
              placeholder="Enter certificate password"
              value={formik.values.password}
              onChange={(value) => formik.setFieldValue('password', value)}
              error={formik.touched.password && formik.errors.password ? formik.errors.password : undefined}
              required
              type={passwordVisible ? 'text' : 'password'}
              leftIcon="lock"
              rightIcon={passwordVisible ? 'visibility' : 'visibility_off'}
              handleShowPassword={handleShowPassword}
            />
          </div>
        </Panel>

        {/* Preview */}
        {(formik.values.pfxFile || formik.values.signatureImage) && (
          <Panel
            header={
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Shield style={{ color: '#078ece' }} />
                <Text weight="semibold">Preview</Text>
              </div>
            }
            bordered
            style={{ marginBottom: '1.5rem', background: 'white' }}
          >
            <Stack spacing={16}>
              {formik.values.pfxFile && (
                <Stack.Item>
                  <Text weight="semibold">PFX Certificate:</Text>
                  <div
                    style={{
                      padding: '8px 12px',
                      background: '#f0f8ff',
                      borderRadius: '4px',
                      marginTop: '4px',
                      fontSize: '13px',
                      color: '#078ece',
                    }}
                  >
                    <FileDownload style={{ marginRight: '8px' }} />
                    {formik.values.pfxFile.name} ({(formik.values.pfxFile.size / 1024 / 1024).toFixed(2)} MB)
                  </div>
                </Stack.Item>
              )}
              {formik.values.signatureImage && (
                <Stack.Item>
                  <Text weight="semibold">Signature Image:</Text>
                  <div style={{ marginTop: '8px' }}>
                    <img
                      src={URL.createObjectURL(formik.values.signatureImage)}
                      alt="Signature preview"
                      style={{
                        width: isMobile ? '100%' : '200px',
                        maxHeight: '100px',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        padding: '4px',
                      }}
                    />
                    <div
                      style={{
                        fontSize: '12px',
                        color: '#666',
                        marginTop: '4px',
                      }}
                    >
                      {formik.values.signatureImage.name} (
                      {(formik.values.signatureImage.size / 1024 / 1024).toFixed(2)} MB)
                    </div>
                  </div>
                </Stack.Item>
              )}
            </Stack>
          </Panel>
        )}
      </div>

      {/* Footer */}
      <Modal.Footer
        style={{
          flexDirection: isMobile ? 'column-reverse' : 'row',
          gap: isMobile ? '0.5rem' : '1rem',
          padding: isMobile ? '1rem' : undefined,
        }}
      >
        <Button
          text={translation.cancel || 'Cancel'}
          onClick={handleClose}
          appearance="default"
          disabled={isSubmitting}
          style={{ width: isMobile ? '100%' : undefined }}
        />
        <Button
          text={isEditMode ? translation.update || 'Update' : translation.add || 'Add Signature'}
          onClick={() => formik.handleSubmit()}
          loading={isCreating || isUpdating || isSubmitting}
          disabled={!isFormValid() || isSubmitting}
          style={{ width: isMobile ? '100%' : undefined }}
        />
      </Modal.Footer>
    </div>


  );
} 