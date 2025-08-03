import React, { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { Loader, Button } from 'rsuite';
import SignatureImage from '@/components/SignatureImage';
import { signPdfDocument } from '@/api/certificates';

interface SignaturePosition {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  pageNumber: number;
  signatureId: string;
}

interface PdfSignatureViewerProps {
  pdfFile: File | null;
  onPositionsChange: (positions: SignaturePosition[]) => void;
  signaturePositions?: SignaturePosition[];
  availableSignatures?: Array<{ id: string; name: string; type: string }>;
  onSaveDocument?: (signedDocumentUrl: string) => void;
}

const PdfSignatureViewer: React.FC<PdfSignatureViewerProps> = ({
  pdfFile,
  onPositionsChange,
  signaturePositions = [],
  availableSignatures = [],
  onSaveDocument
}) => {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedSignatureType, setSelectedSignatureType] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState<string | null>(null);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [selectedSignature, setSelectedSignature] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [savedDocumentUrl, setSavedDocumentUrl] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [password, setPassword] = useState<string>('');
  
  const viewerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const dragTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const currentPdfUrlRef = useRef<string | null>(null);

  // Memoize available signatures to prevent re-renders
  const memoizedSignatures = useMemo(() => availableSignatures, [
    availableSignatures?.length, 
    availableSignatures?.map(s => s.id).join(',')
  ]);

  // PDF loading effect
  useEffect(() => {
    if (pdfFile) {
      setIsLoading(true);
      
      // Revoke previous URL if it exists
      if (currentPdfUrlRef.current) {
        URL.revokeObjectURL(currentPdfUrlRef.current);
      }
      
      const url = URL.createObjectURL(pdfFile);
      currentPdfUrlRef.current = url;
      setPdfUrl(url);
      
      // Use timeout to prevent blocking
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      timeoutRef.current = setTimeout(() => {
        setIsLoading(false);
      }, 1500);
    }
    
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [pdfFile]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (currentPdfUrlRef.current) {
        URL.revokeObjectURL(currentPdfUrlRef.current);
        currentPdfUrlRef.current = null;
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (dragTimeoutRef.current) {
        clearTimeout(dragTimeoutRef.current);
      }
    };
  }, []);

  // Stable callback functions using useCallback with minimal dependencies
  const generateId = useCallback(() => {
    return 'sig_' + Math.random().toString(36).substr(2, 9);
  }, []);

  const handleAddSignature = useCallback((e: React.MouseEvent) => {
    if (!overlayRef.current || !selectedSignatureType || isDragging) return;

    e.preventDefault();
    const rect = overlayRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newSignature: SignaturePosition = {
      id: generateId(),
      x: Math.round(x),
      y: Math.round(y),
      width: 120,
      height: 60,
      pageNumber: 1,
      signatureId: selectedSignatureType
    };

    onPositionsChange([...signaturePositions, newSignature]);
  }, [selectedSignatureType, isDragging, generateId, signaturePositions, onPositionsChange]);

  const removeSignature = useCallback((signatureId: string) => {
    onPositionsChange(signaturePositions.filter(sig => sig.id !== signatureId));
  }, [signaturePositions, onPositionsChange]);

  const updateSignaturePositions = useCallback((updatedPositions: SignaturePosition[]) => {
    onPositionsChange(updatedPositions);
  }, [onPositionsChange]);

  const [signingProgress, setSigningProgress] = useState<{ current: number; total: number } | null>(null);

  const handleSaveDocument = useCallback(async () => {
    if (!pdfFile || signaturePositions.length === 0 || !password) {
      setSaveError('Missing PDF file, signatures, or password');
      return;
    }

    // Check file size (10MB limit for safety)
    const maxSizeInBytes = 10 * 1024 * 1024; // 10MB
    if (pdfFile.size > maxSizeInBytes) {
      setSaveError(`PDF file is too large (${(pdfFile.size / 1024 / 1024).toFixed(1)}MB). Please use a file smaller than 10MB.`);
      return;
    }

    setIsSaving(true);
    setSaveError(null);
    setSavedDocumentUrl(null);
    setSigningProgress({ current: 0, total: signaturePositions.length });

    try {
          let currentPdfFile = pdfFile;

      // Process signatures one by one
      for (let i = 0; i < signaturePositions.length; i++) {
        const signature = signaturePositions[i];
        setSigningProgress({ current: i + 1, total: signaturePositions.length });
        
        try {
          // Convert pixel coordinates to percentages for API
          const pdfContainer = overlayRef.current;
          const containerRect = pdfContainer?.getBoundingClientRect();
          
          let xPercent = signature.x;
          let yPercent = signature.y;
          let widthPercent = signature.width;
          let heightPercent = signature.height;
          
          if (containerRect) {
            // Convert pixel coordinates to percentages (0-100)
            xPercent = (signature.x / containerRect.width) * 100;
            yPercent = (signature.y / containerRect.height) * 100;
            widthPercent = (signature.width / containerRect.width) * 100;
            heightPercent = (signature.height / containerRect.height) * 100;
            
            console.log('📐 Coordinate conversion:', {
              pixel: { x: signature.x, y: signature.y, width: signature.width, height: signature.height },
              percentage: { x: xPercent, y: yPercent, width: widthPercent, height: heightPercent },
              containerSize: { width: containerRect.width, height: containerRect.height }
            });
          }

          const signedBlob = await signPdfDocument({
            pdfDocument: currentPdfFile,
            password: password,
            signatureId: signature.signatureId,
            pageNumber: signature.pageNumber,
            x: Math.round(xPercent * 100) / 100, // Round to 2 decimal places
            y: Math.round(yPercent * 100) / 100,
            width: Math.round(widthPercent * 100) / 100,
            height: Math.round(heightPercent * 100) / 100,
          });

          // Convert the signed blob back to File for next iteration
          if (i < signaturePositions.length - 1) {
            currentPdfFile = new File([signedBlob], pdfFile.name, { type: 'application/pdf' });
          } else {
            // For the final iteration, create download URL
            const downloadUrl = URL.createObjectURL(signedBlob);
            setSavedDocumentUrl(downloadUrl);
          }
        } catch (signError: any) {
          console.error(`Error signing with signature ${i + 1}:`, signError);
          
          if (signError?.response?.status === 413) {
            throw new Error(`PDF file is too large for signature ${i + 1}. Please use a smaller PDF file (recommended: under 5MB).`);
          } else if (signError?.code === 'ECONNABORTED') {
            throw new Error(`Signature ${i + 1} timed out. Please try again or use a smaller PDF.`);
          } else {
            throw new Error(`Failed to apply signature ${i + 1}: ${signError?.message || signError?.response?.data?.message || 'Unknown error'}`);
          }
        }
      }

      // Call parent callback if provided
      if (onSaveDocument && savedDocumentUrl) {
        onSaveDocument(savedDocumentUrl);
      }
    } catch (error: any) {
      console.error('Error saving document:', error);
      if (error?.code === 'ECONNABORTED') {
        setSaveError('Document signing timed out. Please try with fewer signatures or a smaller PDF file.');
      } else if (error?.response?.status === 413) {
        setSaveError('PDF file is too large for the server. Please use a smaller PDF file (recommended: under 5MB).');
      } else {
        setSaveError(error instanceof Error ? error.message : 'Failed to save document');
      }
    } finally {
      setIsSaving(false);
      setSigningProgress(null);
    }
  }, [pdfFile, signaturePositions, password, onSaveDocument]);

  const handleDownloadDocument = useCallback(() => {
    if (savedDocumentUrl) {
      const link = document.createElement('a');
      link.href = savedDocumentUrl;
      link.download = `signed_${pdfFile?.name || 'document.pdf'}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }, [savedDocumentUrl, pdfFile]);

  const handleSignatureMouseDown = useCallback((e: React.MouseEvent, signatureId: string) => {
    e.stopPropagation();
    e.preventDefault();
    
    if (e.detail === 2) { // Double click to remove
      removeSignature(signatureId);
      return;
    }

    setSelectedSignature(signatureId);
    setIsDragging(true);
    
    const rect = overlayRef.current?.getBoundingClientRect();
    if (rect) {
      setDragStart({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
  }, [removeSignature]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging || !selectedSignature || !dragStart || !overlayRef.current) return;
    
    // Throttle mouse move events to prevent performance issues
    if (dragTimeoutRef.current) {
      clearTimeout(dragTimeoutRef.current);
    }
    
    dragTimeoutRef.current = setTimeout(() => {
      const rect = overlayRef.current?.getBoundingClientRect();
      if (!rect) return;
      
      const currentX = e.clientX - rect.left;
      const currentY = e.clientY - rect.top;
      
      const deltaX = currentX - dragStart.x;
      const deltaY = currentY - dragStart.y;
      
      const updatedPositions = signaturePositions.map(sig => {
        if (sig.id === selectedSignature) {
          return {
            ...sig,
            x: Math.max(0, Math.min(rect.width - sig.width, sig.x + deltaX)),
            y: Math.max(0, Math.min(rect.height - sig.height, sig.y + deltaY))
          };
        }
        return sig;
      });
      
      updateSignaturePositions(updatedPositions);
      setDragStart({ x: currentX, y: currentY });
    }, 16); // ~60fps throttling
  }, [isDragging, selectedSignature, dragStart, signaturePositions, updateSignaturePositions]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setIsResizing(null);
    setSelectedSignature(null);
    setDragStart(null);
  }, []);

  const handleResize = useCallback((signatureId: string, direction: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    
    setIsResizing(signatureId + '-' + direction);
    setSelectedSignature(signatureId);
    
    const rect = overlayRef.current?.getBoundingClientRect();
    if (rect) {
      setDragStart({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
  }, []);

  const handleResizeMove = useCallback((e: React.MouseEvent) => {
    if (!isResizing || !dragStart || !overlayRef.current) return;
    
    // Throttle resize events to prevent performance issues
    if (dragTimeoutRef.current) {
      clearTimeout(dragTimeoutRef.current);
    }
    
    dragTimeoutRef.current = setTimeout(() => {
      const rect = overlayRef.current?.getBoundingClientRect();
      if (!rect) return;
      
      const currentX = e.clientX - rect.left;
      const currentY = e.clientY - rect.top;
      
      const deltaX = currentX - dragStart.x;
      const deltaY = currentY - dragStart.y;
      
      const [signatureId, direction] = isResizing.split('-');
      
      const updatedPositions = signaturePositions.map(sig => {
        if (sig.id === signatureId) {
          let newWidth = sig.width;
          let newHeight = sig.height;
          let newX = sig.x;
          let newY = sig.y;
          
          switch (direction) {
            case 'se': // southeast
              newWidth = Math.max(60, sig.width + deltaX);
              newHeight = Math.max(30, sig.height + deltaY);
              break;
            case 'sw': // southwest
              newWidth = Math.max(60, sig.width - deltaX);
              newHeight = Math.max(30, sig.height + deltaY);
              newX = sig.x + deltaX;
              break;
            case 'ne': // northeast
              newWidth = Math.max(60, sig.width + deltaX);
              newHeight = Math.max(30, sig.height - deltaY);
              newY = sig.y + deltaY;
              break;
            case 'nw': // northwest
              newWidth = Math.max(60, sig.width - deltaX);
              newHeight = Math.max(30, sig.height - deltaY);
              newX = sig.x + deltaX;
              newY = sig.y + deltaY;
              break;
          }
          
          return {
            ...sig,
            x: Math.max(0, newX),
            y: Math.max(0, newY),
            width: newWidth,
            height: newHeight
          };
        }
        return sig;
      });
      
      updateSignaturePositions(updatedPositions);
      setDragStart({ x: currentX, y: currentY });
    }, 16); // ~60fps throttling
  }, [isResizing, dragStart, signaturePositions, updateSignaturePositions]);

  // Memoize signature overlays with stable dependencies
  const signatureOverlays = useMemo(() => {
    return signaturePositions.map((signature) => (
      <div
        key={signature.id}
        style={{
          position: 'absolute',
          left: signature.x,
          top: signature.y,
          width: signature.width,
          height: signature.height,
          border: selectedSignature === signature.id 
            ? '2px solid #ff6b35' 
            : '2px solid #078ece',
          background: 'rgba(7, 140, 206, 0.1)',
          borderRadius: '4px',
          zIndex: 15,
          cursor: 'move',
          boxShadow: selectedSignature === signature.id 
            ? '0 4px 12px rgba(255, 107, 53, 0.3)' 
            : '0 2px 8px rgba(7, 140, 206, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden'
        }}
        onMouseDown={(e) => handleSignatureMouseDown(e, signature.id)}
      >
        {/* Real Signature Image */}
        <SignatureImage 
          signatureId={signature.signatureId}
          size="medium"
          showBorder={false}
        />
        
        {/* Resize Handles */}
        {selectedSignature === signature.id && (
          <>
            {/* Corner handles */}
            <div
              style={{
                position: 'absolute',
                top: -4,
                left: -4,
                width: 8,
                height: 8,
                background: '#ff6b35',
                border: '1px solid white',
                borderRadius: '50%',
                cursor: 'nw-resize',
                zIndex: 20
              }}
              onMouseDown={(e) => handleResize(signature.id, 'nw', e)}
            />
            <div
              style={{
                position: 'absolute',
                top: -4,
                right: -4,
                width: 8,
                height: 8,
                background: '#ff6b35',
                border: '1px solid white',
                borderRadius: '50%',
                cursor: 'ne-resize',
                zIndex: 20
              }}
              onMouseDown={(e) => handleResize(signature.id, 'ne', e)}
            />
            <div
              style={{
                position: 'absolute',
                bottom: -4,
                left: -4,
                width: 8,
                height: 8,
                background: '#ff6b35',
                border: '1px solid white',
                borderRadius: '50%',
                cursor: 'sw-resize',
                zIndex: 20
              }}
              onMouseDown={(e) => handleResize(signature.id, 'sw', e)}
            />
            <div
              style={{
                position: 'absolute',
                bottom: -4,
                right: -4,
                width: 8,
                height: 8,
                background: '#ff6b35',
                border: '1px solid white',
                borderRadius: '50%',
                cursor: 'se-resize',
                zIndex: 20
              }}
              onMouseDown={(e) => handleResize(signature.id, 'se', e)}
            />
          </>
        )}
        
        {/* Remove Button */}
        <div
          style={{
            position: 'absolute',
            top: -8,
            right: -8,
            width: 16,
            height: 16,
            background: '#ff4d4f',
            color: 'white',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '10px',
            fontWeight: 'bold',
            cursor: 'pointer',
            zIndex: 25,
            border: '1px solid white'
          }}
          onClick={(e) => {
            e.stopPropagation();
            removeSignature(signature.id);
          }}
        >
          ×
        </div>
      </div>
    ));
  }, [
    signaturePositions, 
    selectedSignature, 
    handleSignatureMouseDown, 
    handleResize, 
    removeSignature
  ]);

  if (!pdfFile) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '400px',
        border: '2px dashed #ccc',
        borderRadius: '8px',
        color: '#666',
        fontSize: '16px'
      }}>
        Please upload a PDF file to start signing
      </div>
    );
  }

  return (
    <div style={{ width: '100%' }}>
      {/* Signature Selection */}
      {memoizedSignatures.length > 0 && (
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#078ece' }}>
            📝 Select Signature to Place:
          </label>
          <select
            value={selectedSignatureType}
            onChange={(e) => setSelectedSignatureType(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '2px solid #078ece',
              borderRadius: '6px',
              fontSize: '14px',
              background: 'white'
            }}
          >
            <option value="">Choose a signature...</option>
            {memoizedSignatures.map((sig) => (
              <option key={sig.id} value={sig.id}>
                {sig.name} ({sig.type})
              </option>
            ))}
          </select>
          {selectedSignatureType && (
            <div style={{ marginTop: '0.5rem', fontSize: '13px', color: '#666' }}>
              ✨ Click on the PDF to place this signature. Double-click existing signatures to remove them.
            </div>
          )}
        </div>
      )}

      {/* Instructions */}
      <div style={{ marginBottom: '1rem', fontSize: '14px', color: '#666' }}>
        <strong>📍 Instructions:</strong> 
        {selectedSignatureType 
          ? " Click to add signature • Drag to move • Use corner handles to resize • Double-click to remove • Scroll to view full PDF"
          : " Select a signature above to start placing signatures • Scroll within the PDF viewer to see all pages"
        }
      </div>
      
      <div
        ref={viewerRef}
        style={{
          position: 'relative',
          border: '2px solid #078ece',
          borderRadius: '8px',
          overflow: 'auto', // Enable scrolling
          cursor: selectedSignatureType && !isDragging ? 'crosshair' : 'default',
          height: '800px', // Increased height for better viewing
          maxHeight: '90vh', // Responsive max height
          background: '#f8f9fa',
          scrollBehavior: 'smooth' // Smooth scrolling
        }}
      >
        {/* PDF Display with better loading */}
        <div style={{ position: 'relative', width: '100%', minHeight: '100%' }}>
          <iframe
            src={pdfUrl ? `${pdfUrl}#toolbar=0&navpanes=0&scrollbar=1&zoom=page-width` : ''}
            style={{
              width: '100%',
              height: '1200px', // Larger height to show full PDF content
              minHeight: '800px',
              border: 'none',
              display: 'block'
            }}
            title="PDF Preview"
            loading="lazy"
            onLoad={() => console.log('PDF loaded successfully')}
            onError={() => console.error('PDF failed to load')}
          />
          
          {/* Loading overlay */}
          {isLoading && (
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '1200px', // Match container height
              minHeight: '800px',
              background: 'rgba(255, 255, 255, 0.8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 5
            }}>
              <Loader size="lg" />
              <span style={{ marginLeft: '1rem' }}>Loading PDF...</span>
            </div>
          )}
        </div>
        
        {/* Interactive Overlay */}
        <div
          ref={overlayRef}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '1200px', // Match iframe height for proper signature placement
            minHeight: '800px',
            background: 'transparent',
            cursor: selectedSignatureType && !isDragging ? 'crosshair' : 'default',
            zIndex: 10,
            userSelect: 'none'
          }}
          onMouseDown={selectedSignatureType ? handleAddSignature : undefined}
          onMouseMove={isDragging ? handleMouseMove : (isResizing ? handleResizeMove : undefined)}
          onMouseUp={handleMouseUp}
          onContextMenu={(e) => e.preventDefault()}
        />
        
        {/* Signature Overlays */}
        {signatureOverlays}
        
        {/* Scroll Indicator */}
        <div style={{
          position: 'absolute',
          bottom: '10px',
          right: '10px',
          background: 'rgba(7, 140, 206, 0.9)',
          color: 'white',
          padding: '4px 8px',
          borderRadius: '12px',
          fontSize: '11px',
          fontWeight: 'bold',
          zIndex: 20,
          pointerEvents: 'none'
        }}>
          📜 Scroll to view full PDF
        </div>
      </div>
      
      {/* Signatures Summary */}
      {signaturePositions.length > 0 && (
        <div style={{
          marginTop: '1rem',
          padding: '1rem',
          background: 'linear-gradient(135deg, #f0f8ff 0%, #e6f7ff 100%)',
          border: '1px solid #91d5ff',
          borderRadius: '6px',
          fontSize: '13px'
        }}>
          <div style={{ fontWeight: 'bold', color: '#078ece', marginBottom: '8px' }}>
            ✅ {signaturePositions.length} Signature{signaturePositions.length > 1 ? 's' : ''} Placed:
          </div>
          {signaturePositions.map((sig, index) => (
            <div key={sig.id} style={{ color: '#666', marginBottom: '4px' }}>
              📍 Signature {index + 1}: Position ({sig.x}, {sig.y}) • Size: {sig.width}×{sig.height}px
            </div>
          ))}
          <div style={{ marginTop: '8px', fontSize: '12px', color: '#078ece' }}>
            💡 Tip: Click a signature to select it, drag to move, use corner handles to resize
          </div>
        </div>
      )}
      
      {/* Password Input Field */}
      {signaturePositions.length > 0 && (
        <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
          <div style={{ marginBottom: '0.5rem' }}>
            <strong style={{ color: '#078ece' }}>🔐 Signature Password:</strong>
          </div>
          <input
            type="password"
            placeholder="Enter signature password to sign document"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              border: '2px solid #078ece',
              borderRadius: '6px',
              fontSize: '14px',
              outline: 'none',
              transition: 'border-color 0.2s',
            }}
            onFocus={(e) => e.target.style.borderColor = '#52c41a'}
            onBlur={(e) => e.target.style.borderColor = '#078ece'}
          />
          <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
            💡 This password will be used to unlock your digital signature certificate
          </div>
        </div>
      )}

      {/* Save and Download Section */}
      {signaturePositions.length > 0 && (
        <div style={{
          marginTop: '1rem',
          padding: '1.5rem',
          background: 'linear-gradient(135deg, #f6ffed 0%, #f6ffed 100%)',
          border: '2px solid #52c41a',
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#389e0d', marginBottom: '1rem' }}>
            🎯 Ready to Save & Download
          </div>
          
          {!savedDocumentUrl ? (
            <div>
              <div style={{ fontSize: '14px', color: '#666', marginBottom: '1rem' }}>
                Your document has {signaturePositions.length} signature{signaturePositions.length > 1 ? 's' : ''} placed and is ready to be signed.
              </div>
              
              {saveError && (
                <div style={{
                  marginBottom: '1rem',
                  padding: '8px 12px',
                  background: '#fff2f0',
                  border: '1px solid #ffccc7',
                  borderRadius: '4px',
                  color: '#cf1322',
                  fontSize: '13px'
                }}>
                  ❌ Error: {saveError}
                </div>
              )}
              
              <Button
                appearance="primary"
                size="lg"
                loading={isSaving}
                disabled={!password || isSaving}
                onClick={handleSaveDocument}
                style={{
                  background: '#52c41a',
                  borderColor: '#52c41a',
                  padding: '12px 24px',
                  fontSize: '14px',
                  fontWeight: 'bold'
                }}
              >
                {isSaving 
                  ? signingProgress 
                    ? `🔄 Signing... (${signingProgress.current}/${signingProgress.total})`
                    : '🔄 Preparing Document...'
                  : '💾 Save & Process Signatures'
                }
              </Button>
              
              {!password && (
                <div style={{
                  marginTop: '0.5rem',
                  fontSize: '12px',
                  color: '#fa8c16'
                }}>
                  ⚠️ Password required to save document
                </div>
              )}
            </div>
          ) : (
            <div>
              <div style={{
                fontSize: '14px',
                color: '#389e0d',
                marginBottom: '1rem',
                fontWeight: 'bold'
              }}>
                ✅ Document successfully signed and ready for download!
              </div>
              
              <Button
                appearance="primary"
                size="lg"
                onClick={handleDownloadDocument}
                style={{
                  background: '#1890ff',
                  borderColor: '#1890ff',
                  padding: '12px 24px',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  marginRight: '12px'
                }}
              >
                📥 Download Signed PDF
              </Button>
              
              <Button
                appearance="default"
                size="lg"
                onClick={() => {
                  setSavedDocumentUrl(null);
                  setSaveError(null);
                }}
                style={{
                  padding: '12px 24px',
                  fontSize: '14px'
                }}
              >
                🔄 Process Another Document
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default React.memo(PdfSignatureViewer); 