import React, { useState, useEffect, useRef } from 'react';
import { Panel, FlexboxGrid, Stack, Text, Divider, Message, IconButton, Loader } from 'rsuite';

// --- Import your API functions and components ---
import { getSignatureDetails, updateSignature } from '@/api/certificate';
import toastMessage from '@/utils/common/toastMessage';
import Icon from '@/components/icon';
import Input from '@/components/input';
import Button from '@/components/button';
import SignatureImageViewer from '../modal/signatureImage'; // Corrected path

// --- TYPE DEFINITIONS ---
interface EditSignatureProps {
  signatureId: string; // The ID of the signature to edit
  handleClose: () => void;
  getData: () => void; // To refresh the list after update
}

interface InputLabelProps {
  icon: string;
  text: string;
}

const InputLabel = ({ icon, text }: InputLabelProps) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
    <Icon name={icon} />
    <span>{text}</span>
    <span style={{ color: '#ef4444', marginLeft: '4px' }}>*</span>
  </div>
);

// --- THE MAIN EDIT COMPONENT ---
export default function EditSignature({ signatureId, handleClose, getData }: EditSignatureProps) {
  // Refs for the hidden file inputs
  const pfxFileInputRef = useRef<HTMLInputElement>(null);
  const imageFileInputRef = useRef<HTMLInputElement>(null);

  // State for new files and password
  const [pfxFile, setPfxFile] = useState<File | null>(null);
  const [signatureImage, setSignatureImage] = useState<File | null>(null);
  const [password, setPassword] = useState('');
  
  // State for existing data and loading status
  const [existingSignature, setExistingSignature] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ pfx?: string; image?: string; password?: string; }>({});

  // Fetch existing signature data on component mount
  useEffect(() => {
    const fetchDetails = async () => {
      if (!signatureId) return;
      setIsLoading(true);
      try {
        const response = await getSignatureDetails(signatureId);
        setExistingSignature(response.data);
      } catch (error) {
        toastMessage('error', 'Failed to fetch signature details.');
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDetails();
  }, [signatureId]);


  // --- FILE HANDLERS with validation ---

  const handlePfxFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrors(prev => ({ ...prev, pfx: undefined }));
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (!file.name.toLowerCase().endsWith('.pfx') && !file.name.toLowerCase().endsWith('.p12')) {
        setErrors(prev => ({ ...prev, pfx: 'Please upload a valid PFX or P12 file.' }));
        return;
      }
      setPfxFile(file);
    }
  };

  const handleSignatureImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrors(prev => ({ ...prev, image: undefined }));
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({ ...prev, image: 'Please upload a valid image file.' }));
        return;
      }
      setSignatureImage(file);
    }
  };

  // --- FORM SUBMISSION ---

  const handleSubmit = async () => {
    if (signatureId === null) {
      toastMessage('error', 'No signature ID provided.');
      return;
    }
    // A password is always required to update
    if (!password.trim()) {
      setErrors({ password: 'Password is required to confirm changes.' });
      return;
    }
    // At least one new file must be provided
    if (!pfxFile && !signatureImage) {
        toastMessage('info', 'Please provide a new PFX file or a new signature image to update.');
        return;
    }

    setIsSubmitting(true);
    try {
      // The updateSignature API function should accept FormData
      await updateSignature({
        signatureId,
        pfxFile: pfxFile!, // The API should handle null files gracefully
        signatureImage: signatureImage!,
        password,
      });

      toastMessage('success', 'Signature updated successfully!');
      getData(); // Refresh the list in the parent component
      handleClose();
    } catch (error: any) {
      console.error('Failed to update signature:', error);
      toastMessage('error', error.message || 'Failed to update signature.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
      return <div style={{padding: '40px', textAlign: 'center'}}><Loader content="Loading Signature Details..." /></div>
  }

  return (
    <div style={{ padding: '24px' }}>
      <Panel bordered style={{ background: 'white' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <IconButton icon={<Icon name="edit" />} circle size="sm" />
          <Text size="lg" style={{ fontWeight: 600 }}>Edit Digital Signature</Text>
        </div>

        <Stack direction="column" alignItems="stretch" spacing={20}>
          {/* Section to show the current signature image */}
          <div>
            <Text weight="bold">Current Signature Image</Text>
            <div style={{ marginTop: '10px' }}>
              <SignatureImageViewer signatureId={signatureId} />
            </div>
          </div>

          <Divider />

          <Message showIcon type="info">
            Only provide the Signature image you wish to change. A password is always required to confirm the update.
          </Message>

          {/* New PFX File Upload */}
          <div>
            <label>Upload New PFX File (optional)</label>
            <div 
              onClick={() => pfxFileInputRef.current?.click()} 
              style={{border: '2px dashed #e5e5e5', borderRadius: '8px', padding: '20px', textAlign: 'center', cursor: 'pointer', marginTop: '8px'}}
            >
                 <input type="file" ref={pfxFileInputRef} accept=".pfx,.p12" onChange={handlePfxFileChange} style={{ display: 'none' }} />
                 <Icon name="upload_file" style={{fontSize: '2em', color: '#888'}} />
                 <Text>{pfxFile ? pfxFile.name : 'Click or drop new PFX file here'}</Text>
            </div>
            {errors.pfx && <Text color="red">{errors.pfx}</Text>}
          </div>

          {/* New Signature Image Upload */}
          <div>
            <label>Upload New Signature Image (optional)</label>
             <div 
                onClick={() => imageFileInputRef.current?.click()}
                style={{border: '2px dashed #e5e5e5', borderRadius: '8px', padding: '20px', textAlign: 'center', cursor: 'pointer', marginTop: '8px'}}
             >
                 <input type="file" ref={imageFileInputRef} accept="image/*" onChange={handleSignatureImageChange} style={{ display: 'none' }} />
                 <Icon name="image" style={{fontSize: '2em', color: '#888'}} />
                 <Text>{signatureImage ? signatureImage.name : 'Click or drop new image file here'}</Text>
                 {signatureImage && <img src={URL.createObjectURL(signatureImage)} alt="preview" style={{maxWidth: '100px', maxHeight: '50px', marginTop: '10px', objectFit: 'contain'}} />}
            </div>
            {errors.image && <Text color="red">{errors.image}</Text>}
          </div>
          
          <Divider />

          {/* Password Confirmation */}
          <Input
            type="password"
            name="password"
            label={<InputLabel icon="key" text="Confirm with Password" />}
            value={password}
            onChange={(value) => {
              setPassword(value);
              setErrors(prev => ({ ...prev, password: '' }));
            }}
            errorMessage={errors.password}
          />
        </Stack>
      </Panel>

      {/* Action Buttons */}
      <FlexboxGrid justify="end" style={{ marginTop: '24px', gap: '12px' }}>
        <Button onClick={handleClose} appearance="subtle" disabled={isSubmitting}>
          Cancel
        </Button>
        <Button
          appearance="primary"
          onClick={handleSubmit}
          loading={isSubmitting}
          startIcon={<Icon name="save" />}
        >
          {isSubmitting ? 'Updating...' : 'Save Changes'}
        </Button>
      </FlexboxGrid>
    </div>
  );
}
