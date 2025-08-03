import React, { useState } from 'react';
import { Button, Message } from 'rsuite';

// --- Import your API and utility functions ---
import { deleteSignature } from '@/api/certificate'; // Assuming your delete function is here
import toastMessage from '@/utils/common/toastMessage';

// --- Re-usable component to show the image preview ---
import SignatureImageViewer from './signatureImage'; 

// --- TYPE DEFINITIONS ---
interface SignatureDeleteProps {
  signatureId: string;
  handleClose: () => void;
  getData: () => void; // To refresh the data list after deletion
}

// --- THE DELETE CONFIRMATION COMPONENT (MODAL CONTENT) ---
const SignatureDelete: React.FC<SignatureDeleteProps> = ({ signatureId, handleClose, getData }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  /**
   * Handles the final delete confirmation.
   * It calls the delete API, shows a success/error message,
   * refreshes the data, and closes the modal.
   */
  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      // Call your API function to delete the signature
      await deleteSignature(signatureId); 
      
      getData(); // Refresh the data list in the parent component
      handleClose(); // Close the modal
    } catch (error: any) {
      toastMessage('error', error.message || 'Failed to delete signature.');
      console.error('Delete error:', error);
      setIsDeleting(false); // Ensure button is re-enabled on error
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ textAlign: 'center' }}> 
        <h3>Confirm Deletion</h3>
        <p>Are you sure you want to permanently delete this signature? This action cannot be undone.</p>
      </div>

      {/* Preview of the signature to be deleted */}
      <div style={{ marginTop: '20px', border: '1px solid #eee', borderRadius: '8px' }}>
        <SignatureImageViewer signatureId={signatureId} />
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '30px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
        <Button onClick={handleClose} appearance="subtle" disabled={isDeleting}>
          Cancel
        </Button>
        <Button onClick={handleDelete} appearance="primary" color="red" loading={isDeleting}>
          {isDeleting ? 'Deleting...' : 'Yes, Delete Signature'}
        </Button>
      </div>
    </div>
  );
};

export default SignatureDelete;
