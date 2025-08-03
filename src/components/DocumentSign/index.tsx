"use client";
import React, { useState, useEffect, useRef } from "react";
import { Document, Page, pdfjs } from "react-pdf";

import {
  Loader,
  Button,
  Message,
  toaster,
  Steps,
  SelectPicker,
  Input,
  InputGroup,
} from "rsuite";
import { VscFilePdf } from "react-icons/vsc";

// --- Import your API function and a component to display the signature image ---
import { signPdfDocument } from "@/api/certificates";
import { signPdfDocument as stampPdfDocument } from "@/api/stamps";
import SignatureImage from "@/components/SignatureImage";
import useWindowWidth from "@/hooks/useWindowWidth";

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
  dossierId?: string;
  pdfUrl?: string;
  closeSignatureModal?: () => void;
  availableStamps?: any;
}

// --- THE MAIN SIGNING COMPONENT ---
const DocumentSigner: React.FC<DocumentSignerProps> = ({
  availableSignatures,
  dossierId,
  pdfUrl,
  closeSignatureModal,
  availableStamps,
}) => {
  // Internal state for the PDF file
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfSource, setPdfSource] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const windowWidth = useWindowWidth();

  // Step management
  const [step, setStep] = useState(0); // 0: Upload, 1: Select, 2: Place, 3: Sign

  // PDF and selection state
  const [numPages, setNumPages] = useState<number>(0);
  const [selectedSignatureId, setSelectedSignatureId] = useState<string>("");
  const [selectedPage, setSelectedPage] = useState<number>(1);
  const [placement, setPlacement] = useState<SignaturePlacement | null>(null);
  const [password, setPassword] = useState("");

  // API call state
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [signedPdfUrl, setSignedPdfUrl] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<any>(null); // State to hold the loaded page object

  const [stampPlacement, setStampPlacement] =
    useState<SignaturePlacement | null>(null);
  const [selectedStampId, setSelectedStampId] = useState<string>("");
  const [stampPassword, setStampPassword] = useState("");
  const [isStamping, setIsStamping] = useState(false);
  const [stampSignaturePassword, setStampSignaturePassword] = useState("");

  const notarizeDocument = async () => {
    if (!signedPdfUrl) {
      toaster.push(
        <Message type="warning">No signed document to submit.</Message>
      );
      return;
    }

    try {
      const response = await fetch(signedPdfUrl);
      const blob = await response.blob();
      const file = new File([blob], "signed-document.pdf", {
        type: "application/pdf",
        lastModified: Date.now(),
      });

      const formData = new FormData();
      formData.append("dossierId", dossierId || "");
      formData.append("signedDocument", file);

      const uploadResponse = await fetch(
        "https://minijust.nss.api.dev.huzalabs.com/api/v1/dossiers/notarize",
        {
          method: "POST",
          body: formData,
        }
      );

      if (closeSignatureModal) {
        closeSignatureModal();
      }

      if (!uploadResponse.ok) throw new Error("Failed to submit document");

      toaster.push(
        <Message type="success">Document submitted successfully.</Message>
      );
    } catch (err: any) {
      if (closeSignatureModal) {
        closeSignatureModal();
      }
      toaster.push(
        <Message type="error">
          {err.message || "Document submission failed."}
        </Message>
      );
    }
  };

  // Reset state if the PDF file changes
  useEffect(() => {
    if (pdfUrl) {
      setPdfSource(pdfUrl);
      setStep(1); // Skip upload
    } else {
      setPdfSource(pdfFile);
      setStep(pdfFile ? 1 : 0);
    }

    setNumPages(0);
    setPlacement(null);
    setSignedPdfUrl(null);
    setError(null);
    setCurrentPage(null);
  }, [pdfFile, pdfUrl]);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setError(null); // Clear previous errors on successful load
  };

  const onPageLoadSuccess = (page: any) => {
    setCurrentPage(page);
  };

  // --- Improved Error Handler for PDF Loading ---
  const onDocumentLoadError = (error: Error) => {
    console.error("PDF Load Error:", error);
    setError(`Failed to load PDF: ${error.message}`);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      if (file.type === "application/pdf") {
        setPdfFile(file);
      } else {
        toaster.push(
          <Message type="error">Please upload a valid PDF file.</Message>
        );
      }
    }
  };

  // --- Step 2: Handler for page and signature selection ---
  const handleSelectionComplete = () => {
    if (!selectedSignatureId || !selectedPage) {
      toaster.push(
        <Message type="warning">
          Please select a signature and a page number.
        </Message>
      );
      return;
    }
    setStep(2); // Move to placement step
  };

  // --- Step 3: Handler for placing the signature ---
  const handlePlaceSignature = async (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    if (!pdfSource) return; // ✅ Guard clause for null

    const overlay = event.currentTarget;
    const rect = overlay.getBoundingClientRect();

    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;

    let pdfData: string;
    if (typeof pdfSource === "string") {
      pdfData = pdfSource;
    } else {
      pdfData = URL.createObjectURL(pdfSource);
    }

    const pdfDoc = await pdfjs.getDocument(pdfData).promise;
    const page = await pdfDoc.getPage(selectedPage);
    const viewport = page.getViewport({ scale: 1 });

    const scaleX = viewport.width / rect.width;
    const scaleY = viewport.height / rect.height;

    const signatureWidthInPoints = 150;
    const signatureHeightInPoints = 80;

    setPlacement({
      signatureId: selectedSignatureId,
      pageNumber: selectedPage,
      x: clickX * scaleX - signatureWidthInPoints / 2,
      y: viewport.height - clickY * scaleY - signatureHeightInPoints / 2,
      width: signatureWidthInPoints,
      height: signatureHeightInPoints,
    });

    setStep(3);
  };

  const handlePlaceStamp = async (event: React.MouseEvent<HTMLDivElement>) => {
    if (!signedPdfUrl) return;

    const overlay = event.currentTarget;
    const rect = overlay.getBoundingClientRect();

    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;

    const response = await fetch(signedPdfUrl);
    const blob = await response.blob();
    const fileUrl = URL.createObjectURL(blob);

    const pdfDoc = await pdfjs.getDocument(fileUrl).promise;
    const page = await pdfDoc.getPage(selectedPage);
    const viewport = page.getViewport({ scale: 1 });

    const scaleX = viewport.width / rect.width;
    const scaleY = viewport.height / rect.height;

    const width = 150;
    const height = 80;

    setStampPlacement({
      signatureId: selectedStampId,
      pageNumber: selectedPage,
      x: clickX * scaleX - width / 2,
      y: viewport.height - clickY * scaleY - height / 2,
      width,
      height,
    });

    setStep(5); // Proceed to password step
  };

  // --- Step 4: Handler for the final API call ---
  const handleSignDocument = async () => {
    if (!pdfSource || !placement || !password) {
      toaster.push(
        <Message type="warning">Missing required information to sign.</Message>
      );
      return;
    }

    setIsSaving(true);
    setError(null);

    try {
      let pdfFileToSign: File;

      if (typeof pdfSource === "string") {
        const response = await fetch(pdfSource);
        if (!response.ok) throw new Error("Failed to download PDF from URL");
        const blob = await response.blob();
        pdfFileToSign = new File([blob], "downloaded.pdf", {
          type: "application/pdf",
          lastModified: Date.now(),
        });
      } else {
        pdfFileToSign = pdfSource;
      }

      const signedBlob = await signPdfDocument({
        pdfDocument: pdfFileToSign,
        password,
        ...placement,
      });

      const finalUrl = URL.createObjectURL(signedBlob);
      setSignedPdfUrl(finalUrl);
      toaster.push(
        <Message type="success">Document signed successfully!</Message>
      );
      if (dossierId) {
        setStep(4); // Place Stamp
      } else {
        setStep(6); // Final
      }
    } catch (err: any) {
      setError(err.message || "An unknown error occurred during signing.");
      toaster.push(
        <Message type="error">{err.message || "Signing failed."}</Message>
      );
    } finally {
      setIsSaving(false);
    }
  };

  // 6. handle stamp document
  const handleStampDocument = async () => {
    if (!signedPdfUrl || !stampPlacement || !stampPassword) {
      toaster.push(<Message type="warning">Missing stamp info.</Message>);
      return;
    }

    setIsStamping(true);
    setError(null);

    try {
      const response = await fetch(signedPdfUrl);
      const blob = await response.blob();
      const file = new File([blob], "signed.pdf", { type: "application/pdf" });

      const stampedBlob = await stampPdfDocument({
        pdfDocument: file,
        password: stampPassword,
        ...stampPlacement,
      });

      const finalUrl = URL.createObjectURL(stampedBlob);
      setSignedPdfUrl(finalUrl);
      toaster.push(
        <Message type="success">Document stamped successfully!</Message>
      );
      setStep(6); // Final step
    } catch (err: any) {
      setError(err.message || "Stamping failed.");
      toaster.push(
        <Message type="error">{err.message || "Stamping failed."}</Message>
      );
    } finally {
      setIsStamping(false);
    }
  };

  const startOver = () => {
    setPdfFile(null); // This will trigger the useEffect to reset everything
  };

  // --- RENDER LOGIC ---

  const renderStepContent = () => {
    switch (step) {
      case 0: // Upload
        return (
          <div
            style={{
              padding: "20px 0",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
            }}
          >
            <div
              onClick={() => fileInputRef.current?.click()}
              style={{
                border: "2px dashed #a0a0a0",
                borderRadius: "8px",
                padding: "40px",
                textAlign: "center",
                cursor: "pointer",
                backgroundColor: "#f9f9f9",
              }}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{ display: "none" }}
                accept=".pdf"
              />
              <VscFilePdf size={40} color="#d32f2f" />
              <p style={{ marginTop: "10px", color: "#666" }}>
                Click to select a PDF file
              </p>
            </div>
          </div>
        );

      case 1: // Select Signature/Stamp/Page
        return (
          <div style={{ display: "flex", gap: "20px", alignItems: "flex-end" }}>
            <div style={{ flex: 1 }}>
              <label>Select Signature</label>
              <SelectPicker
                data={availableSignatures.map((s) => ({
                  label: s.name,
                  value: s.id,
                }))}
                value={selectedSignatureId}
                onChange={(value) => setSelectedSignatureId(value || "")}
                block
                style={{ marginTop: "5px" }}
              />
            </div>
            {dossierId && (
              <div style={{ flex: 1 }}>
                <label>Select Stamp</label>
                <SelectPicker
                  data={availableStamps?.map((s: any) => ({
                    label: s.userName,
                    value: s.id,
                  }))}
                  value={selectedStampId}
                  onChange={(value) => setSelectedStampId(value || "")}
                  block
                />
              </div>
            )}
            <div style={{ flex: 1 }}>
              <label>Select Page Number</label>
              <SelectPicker
                data={Array.from({ length: numPages }, (_, index) => ({
                  label: `Page ${index + 1}`,
                  value: index + 1,
                }))}
                value={selectedPage}
                onChange={(value) => setSelectedPage(value || 1)}
                block
                style={{ marginTop: "5px" }}
              />
            </div>
            <Button
              appearance="primary"
              onClick={handleSelectionComplete}
              disabled={!selectedSignatureId}
            >
              Next: Place Signature
            </Button>
          </div>
        );

      case 2: // Place Signature
        return (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Message type="info">
              Click anywhere on the page below to place your selected signature.
            </Message>
            <Button onClick={() => setStep(1)}>Back to Selection</Button>
          </div>
        );

      case 3: // Signature Password
        return (
          <div style={{ display: "flex", gap: "20px", alignItems: "flex-end" }}>
            <div style={{ flex: 1 }}>
              <label>Enter Signature Password</label>
              <InputGroup style={{ marginTop: "5px" }}>
                <InputGroup.Addon>🔑</InputGroup.Addon>
                <Input
                  type="password"
                  value={password}
                  onChange={setPassword}
                  placeholder="Signature Password"
                />
              </InputGroup>
            </div>
            <Button
              appearance="primary"
              color="green"
              onClick={handleSignDocument}
              loading={isSaving}
              disabled={!password}
            >
              Sign Document
            </Button>
            <Button onClick={() => setStep(2)}>Change Placement</Button>
          </div>
        );

      case 4: // Place Stamp (if dossierId exists)
        return (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Message type="info">
              Click anywhere on the page below to place your selected stamp.
            </Message>
            <Button onClick={() => setStep(3)}>
              Back to Signature Password
            </Button>
          </div>
        );

      case 5: // Stamp Password Inputs
        return (
          <div
            style={{ display: "flex", flexDirection: "row", gap: "20px", alignItems: "flex-end" }}
          >
            <div style={{ display: "flex", gap: "20px" }}>
              <div style={{ flex: 1 }}>
                <label>Enter Stamp Password</label>
                <InputGroup style={{ marginTop: "5px" }}>
                  <InputGroup.Addon>🔏</InputGroup.Addon>
                  <Input
                    type="password"
                    value={stampPassword}
                    onChange={setStampPassword}
                    placeholder="Stamp Password"
                  />
                </InputGroup>
              </div>
            </div>

            <div style={{ display: "flex", gap: "20px" }}>
              <Button
                appearance="primary"
                color="orange"
                onClick={handleStampDocument}
                loading={isStamping}
                disabled={!stampPassword}
              >
                Apply Stamp
              </Button>
              <Button onClick={() => setStep(4)}>Change Stamp Placement</Button>
            </div>
          </div>
        );

      case 6: // Done
        return (
          <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
            <Message type="success" style={{ flex: 1 }}>
              Your document has been successfully signed
              {dossierId ? " and stamped." : "."}
            </Message>
            <a href={signedPdfUrl!} download={`signed-${pdfFile?.name}`}>
              <Button appearance="primary" color="blue">
                Download Final PDF
              </Button>
            </a>
            {dossierId ? (
              <Button
                appearance="primary"
                color="green"
                onClick={notarizeDocument}
              >
                Submit Document
              </Button>
            ) : (
              <Button onClick={startOver}>Sign Another Document</Button>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        padding: "20px",
        height: "90vh",
      }}
    >
      {/* Top Panel: Controls */}
      <div>
        <Steps current={step}>
          <Steps.Item title={`${windowWidth < 678 ? "" : "Upload"}`} />
          <Steps.Item title={`${windowWidth < 678 ? "" : "Select & Place"}`} />
          <Steps.Item title={`${windowWidth < 678 ? "" : "Place Signature"}`} />
          <Steps.Item title={`${windowWidth < 678 ? "" : "Signature Pass"}`} />
          {dossierId && <Steps.Item title={`${windowWidth < 678 ? "" : "Place Stamp"}`} />}
          {dossierId && <Steps.Item title={`${windowWidth < 678 ? "" : "Stamp Pass"}`} />}
          <Steps.Item title={`${windowWidth < 678 ? "" : "Done"}`} />
        </Steps>
        <div
          style={{
            marginTop: "20px",
            padding: "20px",
            background: "#f7f9fa",
            borderRadius: "8px",
          }}
        >
          {renderStepContent()}
          {error && step < 4 && (
            <Message type="error" style={{ marginTop: "10px" }}>
              {error}
            </Message>
          )}
        </div>
      </div>

      {/* Bottom Panel: PDF Viewer */}
      <div
        style={{
          flex: 1,
          border: "1px solid #ccc",
          background: "#f0f0f0",
          overflowY: "auto",
        }}
      >
        {pdfSource ? (
          <Document
            file={pdfSource}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={onDocumentLoadError}
            loading={<Loader center size="lg" content="Loading PDF..." />}
            error={
              error ? (
                <Message type="error" style={{ margin: "20px" }}>
                  {error}
                </Message>
              ) : (
                <Message type="error" style={{ margin: "20px" }}>
                  Failed to load PDF file.
                </Message>
              )
            }
          >
            <div
              style={{
                position: "relative",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Page
                pageNumber={selectedPage}
                renderAnnotationLayer={false}
                renderTextLayer={false}
                onLoadSuccess={onPageLoadSuccess}
                key={`page_${selectedPage}`}
              />
              {(step === 2 || step === 3 || step === 4 || step === 5) && (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    cursor: step === 2 || step === 4 ? "crosshair" : "default",
                  }}
                  onClick={(event) => {
                    if (step === 2) {
                      handlePlaceSignature(event);
                    } else if (step === 4) {
                      handlePlaceStamp(event);
                    }
                  }}
                >
                  {placement && step >=3 && currentPage && (
                    <div
                      style={{
                        position: "absolute",
                        left: `${
                          (placement.x /
                            currentPage.getViewport({ scale: 1 }).width) *
                          100
                        }%`,
                        top: `${
                          ((currentPage.getViewport({ scale: 1 }).height -
                            placement.y -
                            placement.height) /
                            currentPage.getViewport({ scale: 1 }).height) *
                          100
                        }%`,
                        width: `${
                          (placement.width /
                            currentPage.getViewport({ scale: 1 }).width) *
                          100
                        }%`,
                        height: `${
                          (placement.height /
                            currentPage.getViewport({ scale: 1 }).height) *
                          100
                        }%`,
                        border: "2px dashed #2563eb",
                        background: "rgba(37, 99, 235, 0.1)",
                      }}
                    >
                      <SignatureImage signatureId={placement.signatureId} />
                    </div>
                  )}
                  {stampPlacement && step === 5 && currentPage && (
                    <div
                      style={{
                        position: "absolute",
                        left: `${
                          (stampPlacement.x /
                            currentPage.getViewport({ scale: 1 }).width) *
                          100
                        }%`,
                        top: `${
                          ((currentPage.getViewport({ scale: 1 }).height -
                            stampPlacement.y -
                            stampPlacement.height) /
                            currentPage.getViewport({ scale: 1 }).height) *
                          100
                        }%`,
                        width: `${
                          (stampPlacement.width /
                            currentPage.getViewport({ scale: 1 }).width) *
                          100
                        }%`,
                        height: `${
                          (stampPlacement.height /
                            currentPage.getViewport({ scale: 1 }).height) *
                          100
                        }%`,
                        border: "2px dashed #f97316",
                        background: "rgba(251, 146, 60, 0.1)",
                      }}
                    >
                      <SignatureImage
                        signatureId={stampPlacement.signatureId}
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          </Document>
        ) : (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              color: "#888",
            }}
          >
            <p className="text-center">PDF Preview will appear here once uploaded.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentSigner;
