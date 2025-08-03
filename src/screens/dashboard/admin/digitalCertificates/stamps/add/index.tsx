import React, { useContext, useState, ReactNode, useEffect } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { createEStamp } from '@/api/stamps';
import { getStorage } from '@/utils/storage';
import toastMessage from '@/utils/common/toastMessage';
import {
  Panel,
  FlexboxGrid,
  Stack,
  Text,
  Divider,
  Progress,
  Message,
  IconButton,
  Whisper,
  Tooltip
} from 'rsuite';
import Icon from '@/components/icon';
import Input from '@/components/input';
import Button from '@/components/button';
import SelectDropdown from '@/components/select';
import { useFetchInstitutions } from '@/hooks/useInstitutions';
import { toast } from 'react-toastify';

interface AddSignatureProps {
  handleClose: () => void;
  getData: () => void;
  generateStamp: (data: any) => Promise<void>;
  isCreating: boolean;
}

interface InputLabelProps {
  icon: string;
  text: string;
}

const InputLabel = ({ icon, text }: InputLabelProps) => (
  <div className="input-label">
    <IconButton
      icon={<Icon name={icon} />}
      appearance="subtle"
      circle
      size="xs"
    />
    <span>{text}</span>
    <span className="required">*</span>
  </div>
);

export default function AddSignature({
  handleClose,
  getData,
  generateStamp,
  isCreating
}: AddSignatureProps) {
  const { translation } = useContext(LanguageContext);
  const [pfxFile, setPfxFile] = useState<File | null>(null);
  const [signatureImage, setSignatureImage] = useState<File | null>(null);
  const [institution, setInstitution] = useState<string | null>(null);
  const [institutionId, setInstitutionId] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const [type, setType] = useState<'personal' | 'officialRole'>('personal');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{
    pfx?: string;
    image?: string;
    password?: string;
    type?: string;
  }>({});

  const { institutions, fetchInstitutionsData, loadingInstitutions } = useFetchInstitutions('dropdown');

  console.log("institutions", institution);

  useEffect(() => {
    fetchInstitutionsData({ offset: 0, limit: 1000 });
  }, []);

  const handleCreateStamp = async () => {
    try {
      if (!institution) {
        toast.error("Please select an institution");
        return;
      }

      const response: any = await generateStamp({
        institutionName: institution,
        fontSize: "24",
        fontColor: "#000000",
        textRadius: "120",
      });

      // Debug: Log response
      console.log("Response from generateStamp:", response);

      // Ensure response contains stampImage
      if (!response.stampImage || typeof response.stampImage !== "string") {
        throw new Error("Response does not contain a valid base64 stampImage");
      }

      // Convert base64 to Blob
      const base64ToBlob = (base64: string, contentType: string) => {
        const byteCharacters = atob(base64.split(",")[1] || base64);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        return new Blob([byteArray], { type: contentType });
      };

      const blob = base64ToBlob(response.stampImage, "image/png");

      // Convert Blob to File for state
      const file = new File([blob], `estamp-${institution}.png`, { type: "image/png" });

      // Store in state for preview
      setSignatureImage(file);
      toast.success("E-stamp generated successfully!");
    } catch (error: any) {
      console.error("Error in handleCreateStamp:", error);
      toast.error(error.message || "Failed to generate e-stamp");
    }
  };



  const handlePfxFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrors(prev => ({ ...prev, pfx: undefined }));

    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (!file.name.toLowerCase().endsWith('.pfx') && !file.name.toLowerCase().endsWith('.p12')) {
        setErrors(prev => ({ ...prev, pfx: 'Please upload a valid PFX or P12 file' }));
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, pfx: 'File size must be less than 5MB' }));
        return;
      }
      setPfxFile(file);
    } else {
      setPfxFile(null);
    }
  };

  const handleSignatureImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrors(prev => ({ ...prev, image: undefined }));

    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({ ...prev, image: 'Please upload a valid image file' }));
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, image: 'File size must be less than 2MB' }));
        return;
      }
      setSignatureImage(file);
    } else {
      setSignatureImage(null);
    }
  };

  const handleSubmit = async () => {
    const newErrors: any = {};
    if (!pfxFile) newErrors.pfx = 'PFX file is required';
    if (!signatureImage) newErrors.image = 'Signature image is required';
    if (!password.trim()) newErrors.password = 'Password is required';
    if (!type) newErrors.type = 'EStamp type is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const userData = await getStorage();
      const userId = userData?.user?.userId || userData?.userId;

      if (!userId) {
        throw new Error('User ID not found. Please log in again.');
      }

      await createEStamp({
        pfxFile: pfxFile!,
        stampImage: signatureImage!,
        password,
        userId,
        type
      });
      getData();
      handleClose();
    } catch (error: any) {
      console.error('Failed to create EStamp:', error);
      toastMessage('error', error.message || 'Failed to create EStamp');
    } finally {
      setIsSubmitting(false);
    }
  };

  const signatureTypes = [
    { label: 'Stamp of the seal of the republic', value: 'stampOfTheSealOfTheRepublic' },
    { label: 'Notary Stamp', value: 'notaryStamp' }
  ];

  return (
    <div className="signature-form-container">
      <div className="signature-form-content">
        <Panel className="form-panel" bordered>
          {/* Header */}
          <div className="panel-header">
            <IconButton
              icon={<Icon name="card_membership" />}
              appearance="subtle"
              circle
              size="sm"
              className="header-icon"
            />
            <Text size="lg" style={{ color: '#0c4a6e', fontWeight: 600 }}>Create EStamp</Text>
          </div>

          <Stack direction="column" alignItems='stretch'>
            {/* Info Message */}
            <Message showIcon type="info" style={{ margin: '0 -20px' }}>
              Please prepare your PFX certificate file and EStamp image before proceeding.
            </Message>

            {/* Upload Section */}
            <div className="upload-section">
              <label className="upload-label">
                <IconButton
                  icon={<Icon name="upload_file" />}
                  appearance="subtle"
                  circle
                  size="xs"
                />
                <span>PFX Certificate File</span>
                <span className="required">*</span>
              </label>
              <div className="upload-box">
                <input
                  type="file"
                  accept=".pfx,.p12"
                  onChange={handlePfxFileChange}
                  className="file-input"
                />
                <div className="upload-content">
                  <IconButton
                    icon={<Icon name="cloud_upload" />}
                    appearance="subtle"
                    circle
                    size="lg"
                    className="upload-icon"
                  />
                  <Text className="upload-text">
                    Drag and drop your PFX file here, or click to browse
                  </Text>
                  {pfxFile && (
                    <div className="file-preview">
                      <IconButton
                        icon={<Icon name="description" />}
                        appearance="subtle"
                        circle
                        size="xs"
                      />
                      <span>{pfxFile.name}</span>
                      <Progress.Line
                        percent={100}
                        status="success"
                        style={{ width: '100px', marginLeft: 'auto' }}
                      />
                    </div>
                  )}
                </div>
              </div>
              {errors.pfx && <div className="error-text">{errors.pfx}</div>}
            </div>

            <Divider />
            <div className='' >
              <div className="form-row">
                <Input
                  name="Institution"
                  label={translation.institution || 'Institution'}
                  placeholder={translation.institution_placeholder || 'Enter institution name'}
                  value={institution || ''}
                  onChange={(value) => setInstitution(value)}
                  error={''}
                  required
                  testId="institution"
                />
              </div>
              <div className='mt-4' style={{ display: 'flex', justifyContent: 'flex-end', width: '100%' }}>
                <Whisper
                  trigger="hover"
                  speaker={<Tooltip>Generate a new stamp</Tooltip>}
                >
                  <Button
                    appearance="primary"
                    text={isCreating ? 'generating...' : 'Generate Stamp'}
                    onClick={handleCreateStamp}
                    loading={isCreating}
                    startIcon="add"
                  />
                </Whisper>
              </div>
            </div>


             {/* Signature Image Upload */}
            {signatureImage && (
              <>
                <label className="upload-label mt-4">
                  <span>Stamp</span>
                  <span className="required">*</span>
                </label>
                <div className="image-preview">
                  <img
                    src={URL.createObjectURL(signatureImage)}
                    alt="Stamp Preview"
                  />
                </div>
              </>

            )}
            <Divider />

            {/* Password and Type */}
            <Stack spacing={16} direction="column" alignItems='stretch'>
              <Input
                type="password"
                name="password"
                label={<InputLabel icon="key" text="Certificate Password" />}
                value={password}
                onChange={(value) => {
                  setPassword(value);
                  setErrors(prev => ({ ...prev, password: '' }));
                }}
                error={errors.password}
              />

              <SelectDropdown
                name="type"
                label={<InputLabel icon="badge" text="Stamp Type" />}
                placeholder="Select Stamp type"
                value={type}
                onChange={(value) => {
                  setType(value as 'personal' | 'officialRole');
                  setErrors(prev => ({ ...prev, type: '' }));
                }}
                options={signatureTypes}
              />
            </Stack>
          </Stack>
        </Panel>

        {/* Action Buttons */}
        <FlexboxGrid justify="end" style={{ marginTop: '24px', gap: '12px' }}>
          <FlexboxGrid.Item>
            <Button
              appearance="ghost"
              text="Cancel"
              onClick={handleClose}
              disabled={isSubmitting}
            />
          </FlexboxGrid.Item>
          <FlexboxGrid.Item>
            <Button
              appearance="primary"
              text={isSubmitting ? 'Creating...' : 'Create Stamp'}
              onClick={handleSubmit}
              loading={isSubmitting}
              startIcon="add"
            />
          </FlexboxGrid.Item>
        </FlexboxGrid>
      </div>






      <style>
        {`
          .signature-form-container {
            padding: 24px;
            background: #f8fafc;
            min-height: 100%;
          }
            @media (max-width: 650px) {
          .signature-form-container {
            padding: 0px;
          }
          .signature-form-content {
            padding: 5px !important;
          }
          .signature-form-container .form-panel {
            padding: 0px !important;
          }
          }
          .signature-form-content {
            max-width: 800px;
            margin: 0 auto;
          }
          .form-panel {
            background: white;
            border-radius: 12px !important;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1) !important;
            padding: 24px !important;
          }
          .panel-header {
            display: flex;
            margin-bottom: 24px;
          }
          .header-icon {
            color: #0c4a6e !important;
          }
          .upload-section {
            position: relative;
          }
          .upload-label {
            display: flex;
            align-items: center;
            gap: 8px;
            font-weight: 600;
            margin-bottom: 12px;
            color: #0f172a;
          }
          .required {
            color: #ef4444;
            margin-left: 4px;
          }
          .upload-box {
            position: relative;
            border: 2px dashed #e2e8f0;
            border-radius: 8px;
            padding: 24px;
            background: #f8fafc;
            transition: all 0.3s ease;
          }
          .upload-box:hover {
            border-color: #0c4a6e;
            background: #f0f9ff;
          }
          .file-input {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            opacity: 0;
            cursor: pointer;
          }
          .upload-content {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 12px;
          }
          .upload-icon {
            color: #64748b !important;
          }
          .upload-text {
            color: #64748b;
            text-align: center;
          }
          .file-preview {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 12px;
            background: #f0f9ff;
            border-radius: 6px;
            width: 100%;
          }
          .image-preview {
            margin-top: 6px;
            padding: 8px;
            background: #f0f9ff;
            border-radius: 6px;
            display: flex;
            justify-content: center;
          }
          .image-preview img {
            max-width: 200px;
            max-height: 100px;
            object-fit: contain;
          }
          .input-label {
            display: flex;
            align-items: center;
            gap: 8px;
            color: #0f172a;
          }
          .error-text {
            color: #ef4444;
            font-size: 14px;
            margin-top: 8px;
          }
          .rs-input:focus,
          .rs-picker-toggle:focus {
            border-color: #0c4a6e !important;
            box-shadow: 0 0 0 3px rgba(12, 74, 110, 0.1) !important;
          }
          .rs-progress-line-success .rs-progress-line-bg {
            background-color: #0c4a6e !important;
          }
          .rs-btn-primary {
            background-color: #0c4a6e !important;
          }
          .rs-btn-primary:hover {
            background-color: #075985 !important;
          }
          .rs-message {
            margin: 0 -24px;
            border-radius: 0;
          }
          .rs-btn-subtle {
            color: #0c4a6e !important;
          }
          .rs-btn-subtle:hover {
            background-color: #f0f9ff !important;
          }
        `}
      </style>
    </div>
  );
} 