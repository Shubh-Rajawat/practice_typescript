import React, { useState, useEffect } from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { SignatureFormData, SignatureType } from '../../../types/Signature';
import { useSignatureForm } from '../../../hooks/useCertificates';
import { Panel, Button, Input, SelectPicker, Uploader, Message } from 'rsuite';

interface SignatureFormProps {
  signature?: SignatureType;
  onSubmit: (data: {
    pfxFile: File;
    signatureImage: File;
    password: string;
    userId: string;
    type: 'personal' | 'official' | 'Role';
  }) => void;
  onCancel?: () => void;
  loading?: boolean;
  error?: any;
  userId: string; // Current logged-in user ID
}

const SignatureForm: React.FC<SignatureFormProps> = ({
  signature,
  onSubmit,
  onCancel,
  loading = false,
  error,
  userId
}) => {
  const [pfxFile, setPfxFile] = useState<File | null>(null);
  const [signatureImage, setSignatureImage] = useState<File | null>(null);
  const [fileErrors, setFileErrors] = useState<{ pfx?: string; image?: string }>({});

  const typeOptions = [
    { label: 'Personal', value: 'personal' },
    { label: 'Official', value: 'official' },
    { label: 'Role', value: 'Role' }
  ];

  const validationSchema = Yup.object().shape({
    password: Yup.string()
      .required('Password is required')
      .min(6, 'Password must be at least 6 characters'),
    type: Yup.string()
      .required('Signature type is required')
      .oneOf(['personal', 'official', 'Role'], 'Invalid signature type'),
  });

  const initialValues = {
    password: '',
    type: signature?.type || 'personal',
  };

  const handlePfxFileChange = (fileList: any[]) => {
    setFileErrors(prev => ({ ...prev, pfx: undefined }));
    
    if (fileList.length > 0) {
      const file = fileList[0].blobFile;
      if (file) {
        // Validate file type
        if (!file.name.toLowerCase().endsWith('.pfx') && !file.name.toLowerCase().endsWith('.p12')) {
          setFileErrors(prev => ({ ...prev, pfx: 'Please upload a valid PFX or P12 file' }));
          return;
        }
        
        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
          setFileErrors(prev => ({ ...prev, pfx: 'File size must be less than 5MB' }));
          return;
        }
        
        setPfxFile(file);
      }
    } else {
      setPfxFile(null);
    }
  };

  const handleSignatureImageChange = (fileList: any[]) => {
    setFileErrors(prev => ({ ...prev, image: undefined }));
    
    if (fileList.length > 0) {
      const file = fileList[0].blobFile;
      if (file) {
        // Validate file type
        if (!file.type.startsWith('image/')) {
          setFileErrors(prev => ({ ...prev, image: 'Please upload a valid image file' }));
          return;
        }
        
        // Validate file size (max 2MB)
        if (file.size > 2 * 1024 * 1024) {
          setFileErrors(prev => ({ ...prev, image: 'Image size must be less than 2MB' }));
          return;
        }
        
        setSignatureImage(file);
      }
    } else {
      setSignatureImage(null);
    }
  };

  const handleSubmit = (values: any) => {
    const errors: any = {};
    
    if (!pfxFile) {
      errors.pfx = 'PFX file is required';
    }
    
    if (!signatureImage) {
      errors.image = 'Signature image is required';
    }
    
    if (Object.keys(errors).length > 0) {
      setFileErrors(errors);
      return;
    }

    onSubmit({
      pfxFile: pfxFile!,
      signatureImage: signatureImage!,
      password: values.password,
      userId,
      type: values.type,
    });
  };

  return (
    <div className="signature-form-container">
      <Panel 
        header={
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '18px', fontWeight: 'bold' }}>
              {signature ? 'Update Digital Signature' : 'Create Digital Signature'}
            </span>
          </div>
        }
        bordered
        style={{ marginBottom: '20px' }}
      >
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {({ values, errors, touched, setFieldValue, handleChange, handleBlur }) => (
            <Form>
              {error && (
                <Message type="error" style={{ marginBottom: '16px' }}>
                  {error.message || 'An error occurred'}
                </Message>
              )}

              <div className="form-section">
                <Panel header="Signature Files" bordered style={{ marginBottom: '20px' }}>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                      PFX Certificate File <span style={{ color: 'red' }}>*</span>
                    </label>
                    <Uploader
                      fileList={pfxFile ? [{ name: pfxFile.name, fileKey: '1' }] : []}
                      onChange={handlePfxFileChange}
                      draggable
                      accept=".pfx,.p12"
                      multiple={false}
                      removable
                      action=""
                      style={{ width: '100%' }}
                    >
                      <div style={{ 
                        height: '60px', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        border: '2px dashed #ccc',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}>
                        <span>Click or drag PFX file here</span>
                      </div>
                    </Uploader>
                    {fileErrors.pfx && (
                      <div style={{ color: 'red', fontSize: '12px', marginTop: '4px' }}>
                        {fileErrors.pfx}
                      </div>
                    )}
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                      Signature Image <span style={{ color: 'red' }}>*</span>
                    </label>
                    <Uploader
                      fileList={signatureImage ? [{ name: signatureImage.name, fileKey: '1' }] : []}
                      onChange={handleSignatureImageChange}
                      draggable
                      accept="image/*"
                      multiple={false}
                      removable
                      action=""
                      style={{ width: '100%' }}
                    >
                      <div style={{ 
                        height: '60px', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        border: '2px dashed #ccc',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}>
                        <span>Click or drag signature image here</span>
                      </div>
                    </Uploader>
                    {fileErrors.image && (
                      <div style={{ color: 'red', fontSize: '12px', marginTop: '4px' }}>
                        {fileErrors.image}
                      </div>
                    )}
                  </div>
                </Panel>

                <Panel header="Signature Details" bordered style={{ marginBottom: '20px' }}>
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                      Password <span style={{ color: 'red' }}>*</span>
                    </label>
                    <Input
                      type="password"
                      name="password"
                      value={values.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Enter certificate password"
                      style={{ width: '100%' }}
                    />
                    {errors.password && touched.password && (
                      <div style={{ color: 'red', fontSize: '12px', marginTop: '4px' }}>
                        {errors.password}
                      </div>
                    )}
                  </div>

                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
                      Signature Type <span style={{ color: 'red' }}>*</span>
                    </label>
                    <SelectPicker
                      data={typeOptions}
                      value={values.type}
                      onChange={(value) => setFieldValue('type', value)}
                      placeholder="Select signature type"
                      style={{ width: '100%' }}
                      cleanable={false}
                    />
                    {errors.type && touched.type && (
                      <div style={{ color: 'red', fontSize: '12px', marginTop: '4px' }}>
                        {errors.type}
                      </div>
                    )}
                  </div>
                </Panel>
              </div>

              <div style={{ 
                display: 'flex', 
                gap: '10px', 
                justifyContent: 'flex-end',
                marginTop: '24px'
              }}>
                {onCancel && (
                  <Button appearance="subtle" onClick={onCancel}>
                    Cancel
                  </Button>
                )}
                <Button 
                  appearance="primary" 
                  type="submit"
                  loading={loading}
                  disabled={loading}
                >
                  {signature ? 'Update' : 'Create'} Signature
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </Panel>
    </div>
  );
};

export default SignatureForm; 