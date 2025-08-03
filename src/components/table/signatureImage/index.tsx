import React, { useState, useEffect } from "react";
import { Table as LibTable, Avatar, Button, Loader } from "rsuite";
import { getSignatureImage } from "@/api/certificates";
import { Shield, Reload } from '@rsuite/icons';

const { Cell } = LibTable;

interface SignatureImageCellProps {
  rowData?: any;
  dataKey: string;
  imageWidth?: number;
  imageHeight?: number;
  imageRadius?: number;
  showRetry?: boolean;
  [key: string]: any;
}

export const SignatureImageCell: React.FC<SignatureImageCellProps> = ({
  rowData,
  dataKey,
  imageWidth = 50,
  imageHeight = 30,
  imageRadius = 4,
  showRetry = true,
  ...props
}) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const maxRetries = 2;

  const fetchSignatureImage = async (forceRefetch = false) => {
    const signatureId = rowData?.[dataKey];
    
    if (!signatureId) {
      setLoading(false);
      setError(true);
      return;
    }

    try {
      setLoading(true);
      setError(false);
      
      console.log('🖼️ Fetching signature image for table cell:', signatureId);
      const imageData = await getSignatureImage(signatureId);
      setImageUrl(imageData);
      setRetryCount(0); // Reset retry count on success
      console.log('✅ Signature image loaded successfully in table cell');
    } catch (err) {
      console.error('❌ Failed to load signature image in table cell:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSignatureImage();
  }, [rowData, dataKey]);

  const handleRetry = () => {
    if (retryCount < maxRetries) {
      setRetryCount(prev => prev + 1);
      fetchSignatureImage(true);
    }
  };

  return (
    <Cell {...props} style={{ padding: 8 }}>
      <div
        style={{
          width: imageWidth,
          height: imageHeight,
          borderRadius: imageRadius,
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f5f5f5",
          border: "1px solid #e5e5e5",
          position: "relative",
        }}
      >
        {loading ? (
          <div style={{ 
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '100%'
          }}>
            <Loader size="xs" />
            <div style={{ 
              fontSize: '8px', 
              color: '#999',
              marginTop: '2px'
            }}>
              Loading...
            </div>
          </div>
        ) : error || !imageUrl ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '100%',
            padding: '2px'
          }}>
            <Avatar
              size="xs"
              style={{ 
                backgroundColor: '#0D47A1',
                color: 'white',
                width: Math.min(imageWidth - 4, 24),
                height: Math.min(imageHeight - 4, 24),
                fontSize: '10px'
              }}
            >
              <Shield style={{ fontSize: '8px' }} />
            </Avatar>
            {showRetry && retryCount < maxRetries && (
              <Button
                size="xs"
                appearance="ghost"
                onClick={handleRetry}
                style={{ 
                  padding: '1px 2px',
                  minHeight: 'unset',
                  fontSize: '6px',
                  marginTop: '1px',
                  height: '12px'
                }}
                title="Retry loading image"
              >
                <Reload style={{ fontSize: '6px' }} />
              </Button>
            )}
          </div>
        ) : (
          <img 
            src={imageUrl} 
            alt="Signature"
            style={{ 
              width: imageWidth, 
              height: imageHeight,
              objectFit: 'contain',
              padding: '2px'
            }}
            onError={() => {
              console.error('❌ Image failed to render in table cell');
              setError(true);
            }}
            onLoad={() => {
              console.log('✅ Image rendered successfully in table cell');
            }}
          />
        )}
        
        {/* Show signature ID for debugging in development */}
        {process.env.NODE_ENV === 'development' && rowData?.[dataKey] && (
          <div style={{
            position: 'absolute',
            bottom: '1px',
            right: '1px',
            fontSize: '6px',
            color: '#999',
            background: 'rgba(255,255,255,0.9)',
            padding: '1px 2px',
            borderRadius: '1px',
            lineHeight: '1'
          }}>
            {rowData[dataKey]}
          </div>
        )}
      </div>
    </Cell>
  );
}; 