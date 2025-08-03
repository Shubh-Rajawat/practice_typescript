import React, { useState, useEffect } from 'react';
import { getSignatureImage } from '@/api/certificates';
import { Loader } from 'rsuite';

interface SignatureImageProps {
  signatureId: string;
  imageData?: string;
  size?: 'small' | 'medium' | 'large';
  showBorder?: boolean;
  showRetry?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

const SignatureImage: React.FC<SignatureImageProps> = ({
  signatureId,
  imageData,
  size = 'medium',
  showBorder = true,
  showRetry = true,
  className = '',
  style = {}
}) => {
  const [imageUrl, setImageUrl] = useState<string | null>(imageData || null);
  const [loading, setLoading] = useState(!imageData);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const sizes = {
    small: { width: 60, height: 40 },
    medium: { width: 120, height: 80 },
    large: { width: 180, height: 120 }
  };

  const fetchSignatureImage = async () => {
    // If we already have image data, no need to fetch
    if (imageData) {
      let finalImageUrl = imageData;
      if (imageData && !imageData.startsWith('data:') && !imageData.startsWith('http')) {
        // If it's a base64 string without data URL prefix
        finalImageUrl = `data:image/png;base64,${imageData}`;
      }
      setImageUrl(finalImageUrl);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const imageData = await getSignatureImage(signatureId);
      
      // Handle different image data formats
      let finalImageUrl = imageData;
      if (imageData && !imageData.startsWith('data:') && !imageData.startsWith('http')) {
        // If it's a base64 string without data URL prefix
        finalImageUrl = `data:image/png;base64,${imageData}`;
      }
      
      setImageUrl(finalImageUrl);
    } catch (err: any) {
      console.error('Failed to load signature image:', err);
      setError(err.message || 'Failed to load signature image');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSignatureImage();
  }, [signatureId, retryCount, imageData]);

  const handleRetry = () => {
    setRetryCount(prev => prev + 1);
  };

  const containerStyle: React.CSSProperties = {
    width: sizes[size].width,
    height: sizes[size].height,
    border: showBorder ? '1px solid #ddd' : 'none',
    borderRadius: 4,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    position: 'relative',
    ...style
  };

  if (loading) {
    return (
      <div style={containerStyle} className={className}>
        <Loader size="sm" />
      </div>
    );
  }

  if (error) {
    return (
      <div style={containerStyle} className={className}>
        <div style={{ textAlign: 'center', padding: '4px' }}>
          <div style={{ fontSize: '12px', color: '#ff4d4f' }}>Failed to load</div>
          {showRetry && (
            <button
              onClick={handleRetry}
              style={{
                border: 'none',
                background: 'none',
                color: '#1675e0',
                cursor: 'pointer',
                fontSize: '12px',
                padding: '4px'
              }}
            >
              Retry
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle} className={className}>
      {imageUrl ? (
        <img
          src={imageUrl}
          alt="Digital Signature"
          style={{
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain'
          }}
        />
      ) : (
        <div style={{ fontSize: '12px', color: '#999' }}>No signature</div>
      )}
    </div>
  );
};

export default SignatureImage; 