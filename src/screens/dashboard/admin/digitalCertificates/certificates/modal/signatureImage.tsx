import React, { useState, useEffect } from 'react';
import { Loader, Message } from 'rsuite';
import { getSignatureImage } from '@/api/certificate'; // Assumes your function is here

interface SignatureImageViewerProps {
  signatureId: string;
}

const SignatureImageViewer: React.FC<SignatureImageViewerProps> = ({ signatureId }) => {
  console.log(signatureId, "signatureId in SignatureImageViewer");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!signatureId) return;

    // This variable will hold the generated blob URL
    let objectUrl: string | null = null;

    const fetchImage = async () => {
      setLoading(true);
      setError(null);
      try {
        // Your API function should return a Blob
        const imageBlob = await getSignatureImage(signatureId);
        objectUrl = URL.createObjectURL(imageBlob);
        setImageUrl(objectUrl);
      } catch (err: any) {
        setError("Failed to load signature image. It may not have an image uploaded.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchImage();

    // Cleanup function to revoke the URL and prevent memory leaks
    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [signatureId]);

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <h4>Signature Preview</h4>
      <div style={{ 
        marginTop: '20px', 
        minHeight: '200px', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: '#f7f7f7',
        borderRadius: '8px'
      }}>
        {loading && <Loader size="md" content="Loading Image..." />}
        {error && <Message type="error">{error}</Message>}
        {imageUrl && !loading && (
          <img 
            src={imageUrl} 
            alt="Digital Signature" 
            style={{ maxWidth: '100%', maxHeight: '400px', objectFit: 'contain' }} 
          />
        )}
      </div>
    </div>
  );
};

export default SignatureImageViewer;