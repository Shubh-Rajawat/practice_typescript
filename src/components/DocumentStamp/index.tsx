"use client";
import React, { useState, useEffect, useRef } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';

import { Loader, Button, Message, toaster, Steps, SelectPicker, Input, InputGroup } from 'rsuite';
import { VscFilePdf } from 'react-icons/vsc';

// --- Import your API function and a component to display the signature image ---
import { signPdfDocument } from '@/api/stamps';
import SignatureImage from '@/components/SignatureImage';

// --- PDF.js worker setup ---
// FIX: This URL points to the ES Module version of the worker (.mjs), which is recommended
// to resolve loading issues with modern bundlers like the one in Next.js 14.
// pdfjs.GlobalWorkerOptions.workerSrc = `http://localhost:5173/pdf.worker.min.mjs`;
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/legacy/build/pdf.worker.min.mjs`;

// --- TYPE DEFINITIONS ---
interface SignaturePlacement {
  signatureId: string;
  pageNumber: number;
  x: number; // Stored as PDF points
  y: number; // Stored as PDF points
  width: number; // Stored as PDF points
  height: number; // Stored as PDF points
}

interface DocumentSignerProps {
  // pdfFile prop is removed, component will manage its own file state.
  availableSignatures: Array<{ id: string; name: string; type: string }>;
}

// --- THE MAIN SIGNING COMPONENT ---
const DocumentSigner: React.FC<DocumentSignerProps> = ({ availableSignatures }) => {
  // Internal state for the PDF file
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Step management
  const [step, setStep] = useState(0); // 0: Upload, 1: Select, 2: Place, 3: Sign

  // PDF and selection state
  const [numPages, setNumPages] = useState<number>(0);
  const [selectedSignatureId, setSelectedSignatureId] = useState<string>('');
  const [selectedPage, setSelectedPage] = useState<number>(1);
  const [placement, setPlacement] = useState<SignaturePlacement | null>(null);
  const [password, setPassword] = useState('');
  
  // API call state
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [signedPdfUrl, setSignedPdfUrl] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<any>(null); // State to hold the loaded page object

  // Reset state if the PDF file changes
  useEffect(() => {
    if (pdfFile) {
      setStep(1); // Move to selection step once file is available
    } else {
      setStep(0); // Go back to upload step if file is removed
    }
    setNumPages(0);
    setPlacement(null);
    setSignedPdfUrl(null);
    setError(null);
    setCurrentPage(null); // Reset current page as well
  }, [pdfFile]);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setError(null); // Clear previous errors on successful load
  };
  
  const onPageLoadSuccess = (page: any) => {
    setCurrentPage(page);
  };
  
  // --- Improved Error Handler for PDF Loading ---
  const onDocumentLoadError = (error: Error) => {
      console.error('PDF Load Error:', error);
      setError(`Failed to load PDF: ${error.message}`);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.files && event.target.files[0]) {
          const file = event.target.files[0];
          if (file.type === "application/pdf") {
              setPdfFile(file);
          } else {
              toaster.push(<Message type="error">Please upload a valid PDF file.</Message>)
          }
      }
  }

  // --- Step 2: Handler for page and signature selection ---
  const handleSelectionComplete = () => {
    if (!selectedSignatureId || !selectedPage) {
      toaster.push(<Message type="warning">Please select a EStamp and a page number.</Message>);
      return;
    }
    setStep(2); // Move to placement step
  };

  // --- Step 3: Handler for placing the signature ---
  const handlePlaceSignature = async (event: React.MouseEvent<HTMLDivElement>) => {
    const overlay = event.currentTarget;
    const rect = overlay.getBoundingClientRect();
    
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;

    if (!pdfFile) return;
    const pdfDoc = await pdfjs.getDocument(URL.createObjectURL(pdfFile)).promise;
    const page = await pdfDoc.getPage(selectedPage);
    const viewport = page.getViewport({ scale: 1 });

    const scaleX = viewport.width / rect.width;
    const scaleY = viewport.height / rect.height;

    const signatureWidthInPoints = 150;
    const signatureHeightInPoints = 80;

    setPlacement({
      signatureId: selectedSignatureId,
      pageNumber: selectedPage,
      x: clickX * scaleX - (signatureWidthInPoints / 2),
      y: viewport.height - (clickY * scaleY) - (signatureHeightInPoints / 2),
      width: signatureWidthInPoints,
      height: signatureHeightInPoints,
    });
    
    setStep(3);
  };

  // --- Step 4: Handler for the final API call ---
  const handleSignDocument = async () => {
    if (!pdfFile || !placement || !password) {
      toaster.push(<Message type="warning">Missing required information to sign.</Message>);
      return;
    }

    setIsSaving(true);
    setError(null);

    try {
      const signedBlob = await signPdfDocument({
        pdfDocument: pdfFile,
        password,
        ...placement,
      });

      const finalUrl = URL.createObjectURL(signedBlob);
      setSignedPdfUrl(finalUrl);
      toaster.push(<Message type="success">Document signed successfully!</Message>);
      setStep(4);

    } catch (err: any) {
      setError(err.message || 'An unknown error occurred during signing.');
      toaster.push(<Message type="error">{err.message || 'Signing failed.'}</Message>);
    } finally {
      setIsSaving(false);
    }
  };
  
  const startOver = () => {
      setPdfFile(null); // This will trigger the useEffect to reset everything
  }

  // --- RENDER LOGIC ---

  const renderStepContent = () => {
    switch (step) {
      case 0:
        return (
            <div style={{ padding: '20px 0' }}>
                <div 
                    onClick={() => fileInputRef.current?.click()}
                    style={{
                        border: '2px dashed #a0a0a0',
                        borderRadius: '8px',
                        padding: '40px',
                        textAlign: 'center',
                        cursor: 'pointer',
                        backgroundColor: '#f9f9f9'
                    }}
                >
                    <input type="file" ref={fileInputRef} onChange={handleFileChange} style={{ display: 'none' }} accept=".pdf" />
                    <VscFilePdf size={40} color="#d32f2f" />
                    <p style={{ marginTop: '10px', color: '#666' }}>Click to select a PDF file</p>
                </div>
            </div>
        );

      case 1:
        return (
          <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-end' }}>
            <div style={{ flex: 1 }}>
              <label>Select EStamp</label>
              <SelectPicker
                data={availableSignatures.map(s => ({ label: s.name, value: s.id }))}
                value={selectedSignatureId}
                onChange={value => setSelectedSignatureId(value || '')}
                block
                style={{ marginTop: '5px' }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <label>Select Page Number</label>
              <SelectPicker
                data={Array.from(new Array(numPages), (el, index) => ({ label: `Page ${index + 1}`, value: index + 1 }))}
                value={selectedPage}
                onChange={value => setSelectedPage(value || 1)}
                block
                style={{ marginTop: '5px' }}
              />
            </div>
            <Button appearance="primary" onClick={handleSelectionComplete} disabled={!selectedSignatureId}>
              Next: Place EStamp
            </Button>
          </div>
        );

      case 2:
        return (
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <Message type="info">Click anywhere on the page below to place your selected EStamp.</Message>
            <Button onClick={() => setStep(1)}>Back to Selection</Button>
          </div>
        );

      case 3:
         return (
          <div style={{display: 'flex', gap: '20px', alignItems: 'flex-end'}}>
            <div style={{ flex: 1 }}>
                <label>Enter Password</label>
                <InputGroup style={{ marginTop: '5px' }}>
                    <InputGroup.Addon>🔑</InputGroup.Addon>
                    <Input
                        type="password"
                        value={password}
                        onChange={setPassword}
                        placeholder="Stamp Password"
                    />
                </InputGroup>
            </div>
            <Button appearance="primary" color="green" onClick={handleSignDocument} loading={isSaving} disabled={!password}>
              Sign Document
            </Button>
            <Button onClick={() => setStep(2)}>Change Placement</Button>
          </div>
        );
        
      case 4:
        return (
            <div style={{display: 'flex', gap: '20px', alignItems: 'center'}}>
                <Message type="success" style={{flex: 1}}>Your document has been successfully stamp.</Message>
                <a 
                  // href={signedPdfUrl!} 
                  // download={`signed-${pdfFile?.name}`}
                >
                    <Button appearance="primary" color="blue" onClick={() => signedPdfUrl && window.open(signedPdfUrl, '_blank')}>View Stamp PDF</Button>
                </a>
                <Button onClick={startOver}>Stamp Another Document</Button>
            </div>
        )

      default:
        return null;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '20px', height: '90vh' }}>
      {/* Top Panel: Controls */}
      <div>
        <Steps current={step}>
          <Steps.Item title="Upload" />
          <Steps.Item title="Select & Place" />
          <Steps.Item title="Stamp" />
          <Steps.Item title="Done" />
        </Steps>
        <div style={{ marginTop: '20px', padding: '20px', background: '#f7f9fa', borderRadius: '8px' }}>
            {renderStepContent()}
            {error && step < 4 && <Message type="error" style={{ marginTop: '10px' }}>{error}</Message>}
        </div>
      </div>

      {/* Bottom Panel: PDF Viewer */}
      <div style={{ flex: 1, border: '1px solid #ccc', background: '#f0f0f0', overflowY: 'auto' }}>
        {pdfFile ? (
            <Document
                file={pdfFile}
                onLoadSuccess={onDocumentLoadSuccess}
                onLoadError={onDocumentLoadError}
                loading={<Loader center size="lg" content="Loading PDF..." />}
                error={error ? <Message type="error" style={{ margin: '20px' }}>{error}</Message> : <Message type="error" style={{ margin: '20px' }}>Failed to load PDF file.</Message>}
            >
                <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
                    <Page
                    pageNumber={selectedPage}
                    renderAnnotationLayer={false}
                    renderTextLayer={false}
                    onLoadSuccess={onPageLoadSuccess}
                    key={`page_${selectedPage}`} 
                    />
                    {(step === 2 || step === 3) && (
                    <div
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', cursor: step === 2 ? 'crosshair' : 'default' }}
                        onClick={step === 2 ? handlePlaceSignature : undefined}
                    >
                        {placement && step === 3 && currentPage && (
                        <div
                            style={{
                                position: 'absolute',
                                left: `${(placement.x / currentPage.getViewport({ scale: 1 }).width) * 100}%`,
                                top: `${((currentPage.getViewport({ scale: 1 }).height - placement.y - placement.height) / currentPage.getViewport({ scale: 1 }).height) * 100}%`,
                                width: `${(placement.width / currentPage.getViewport({ scale: 1 }).width) * 100}%`,
                                height: `${(placement.height / currentPage.getViewport({ scale: 1 }).height) * 100}%`,
                                border: '2px dashed #2563eb',
                                background: 'rgba(37, 99, 235, 0.1)'
                            }}
                        >
                            <SignatureImage signatureId={placement.signatureId} />
                        </div>
                        )}
                    </div>
                    )}
                </div>
            </Document>
        ) : (
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#888'}}>
                <p className="text-center" >PDF Preview will appear here once uploaded.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default DocumentSigner;
