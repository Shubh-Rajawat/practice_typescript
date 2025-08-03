import React, { useState } from 'react';
import { Button, Message, Input as RsuiteInput } from 'rsuite';
import { toast } from 'react-toastify';
 
import { getStorage } from '@/utils/storage';
import { reviewNotaryApplication } from '@/api/notaries';

// --- TYPE DEFINITIONS ---
interface ApproveRejectProps {
  applicationId: string;
  handleClose: () => void;
  getData: () => void; // To refresh the data list after action
}

// --- THE APPROVE/REJECT COMPONENT (MODAL CONTENT) ---
const ApproveRejectApplication: React.FC<ApproveRejectProps> = ({ applicationId, handleClose, getData }) => {
  const [comments, setComments] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Handles submitting the review action (approve or reject).
   * @param action - The action to perform, either 'approved' or 'rejected'.
   */
  const handleSubmit = async (action: 'approved' | 'rejected') => {
    if (!comments.trim()) {
      toast.warn("Comments are required to approve or reject the application.");
      return;
    }

    setIsSubmitting(true);
    try {
      // Get the current user's ID to use as the reviewerId
      const userData = await getStorage();
      const reviewerId = userData?.user?.userId;

      if (!reviewerId) {
        throw new Error("Could not identify the reviewer. Please log in again.");
      }

      // Call your API function to review the application
      await reviewNotaryApplication({
        applicationId,
        action,
        comments,
        reviewerId,
      });
      
      getData(); // Refresh the data list in the parent component
      handleClose(); // Close the modal on success
    } catch (error: any) {
      // The API function already shows a toast on error
      console.error(`Failed to ${action} application:`, error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <Message type="info" style={{ marginBottom: '20px' }}>
        Please provide comments for your decision to approve or reject this application.
      </Message>

      <div>
        <label style={{ fontWeight: 'bold', marginBottom: '8px', display: 'block' }}>
          Review Comments
        </label>
        <RsuiteInput
          as="textarea"
          rows={6}
          placeholder="Enter your justification here..."
          value={comments}
          onChange={setComments}
          disabled={isSubmitting}
        />
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '30px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
        <Button onClick={handleClose} appearance="subtle" disabled={isSubmitting}>
          Cancel
        </Button>
        <Button 
          onClick={() => handleSubmit('rejected')} 
          appearance="primary" 
          color="red" 
          loading={isSubmitting}
          disabled={isSubmitting}
        >
          Reject
        </Button>
        <Button 
          onClick={() => handleSubmit('approved')} 
          appearance="primary" 
          color="green" 
          loading={isSubmitting}
          disabled={isSubmitting}
        >
          Approve
        </Button>
      </div>
    </div>
  );
};

export default ApproveRejectApplication;
