import React, { useState, useEffect } from "react";
import { Panel, Button, Input, Message, Divider } from "rsuite";
import { useEStampActions } from "../../../../../hooks/useCertificates";
import { EStampFormData } from "../../../../../types/Signature";
import { toast } from "react-toastify";
import StampsFilters from "./filters";
import moment from "moment";
import StampsList from "./list";
import AddSignature from "./add";
import EditSignature from "./edit";
import SignatureImageViewer from "./modal/signatureImage";
import SignatureDelete from "./modal/signatureDelete";
import DocumentStamp from "@/components/DocumentStamp";
import { getEStampImage, getEStampsByUser } from "@/api/stamps";
import { getStorage } from "@/utils/storage";
import toastMessage from "@/utils/common/toastMessage";
import Modal from "@/components/Modal";

const DigitalStamps: React.FC = () => {
  const { createEStamp, eStamps, isCreating, isLoading, createError, refetch } =
    useEStampActions();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any[]>([]); // Initialize as empty array
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showSignModal, setShowSignModal] = useState(false);

  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedSignatureId, setSelectedSignatureId] = useState<string | null>(
    null,
  );

  const [selectedSignature, setSelectedSignature] = useState<any>(null);

  const [formData, setFormData] = useState<EStampFormData>({
    institutionName: "",
    fontSize: "24",
    fontColor: "#000000",
    textRadius: "120",
  });
  const [formErrors, setFormErrors] = useState<Partial<EStampFormData>>({});

  useEffect(() => {
    const getUserInfo = async () => {
      try {
        const userData = await getStorage();
        setUser(userData?.user || userData); // Handle both nested and direct user data
      } catch (error) {
        console.error("Failed to get user info:", error);
        toastMessage("error", "Failed to get user information");
      }
    };
    getUserInfo();
  }, []);

  const validateForm = (): boolean => {
    const errors: Partial<EStampFormData> = {};

    if (!formData.institutionName.trim()) {
      errors.institutionName = "Institution name is required";
    }

    if (
      !formData.fontSize ||
      parseInt(formData.fontSize) < 8 ||
      parseInt(formData.fontSize) > 72
    ) {
      errors.fontSize = "Font size must be between 8 and 72";
    }

    if (!formData.fontColor) {
      errors.fontColor = "Font color is required";
    }

    if (
      !formData.textRadius ||
      parseInt(formData.textRadius) < 0 ||
      parseInt(formData.textRadius) > 200
    ) {
      errors.textRadius = "Text radius must be between 0 and 200";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const fetchData = async () => {
    // Check for user ID in both root and nested user object
    const userId = user?.userId ?? "";
    if (!userId) {
      setError("No user ID found. Please log in again.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await getEStampsByUser(user?.userId);
      console.log("Full API Response:", response); // Log the full response

      // Handle different response structures
      let signaturesData = response.stamps;
      console.log("Signatures Data:", signaturesData); // Log the signatures data
      // Ensure we're working with an array
      const signaturesArray = Array.isArray(signaturesData)
        ? signaturesData
        : [signaturesData];

      // Map the data
      const signatures = signaturesArray
        .map((sig: any) => {
          

          // Extract ID from various possible locations
          const id = sig.stampId || sig._stampId || sig.signatureId;
          if (!id) {
            console.warn("Signature missing ID:", sig);
          }

          return {
            id: sig.stampId,
            type: sig.type || "Unknown",
            userName: user?.username || "Unknown",
            isActive: sig.status === "active" || sig.isActive === true,
            createdAt: sig.createdAt || sig.created || new Date().toISOString(),
            status: sig.status || (sig.isActive ? "active" : "inactive"),
            image:
              sig.image || sig.signatureImage || sig.imageData || sig.imageUrl,
          };
        })
        .filter((sig: any) => sig.id); // Filter out any signatures without IDs

      setData(signatures);
      setError(null);

      if (signatures.length === 0) {
        console.warn("No valid signatures found in response");
      }
    } catch (error: any) {
      console.error("Failed to fetch signatures:", error);
      setError(error.message || "Failed to fetch signatures");
      toastMessage("error", error.message || "Failed to fetch signatures");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      console.log("Fetching data for user:", user);
      fetchData();
    }
  }, [user]);

  const handleCreateStamp = async () => {
    if (!validateForm()) return;

    try {
      await createEStamp(formData);
      toast.success("E-stamp created successfully!");
      setShowCreateModal(false);
      resetForm();
    } catch (error: any) {
      toast.error(error.message || "Failed to create e-stamp");
    }
  };

  const resetForm = () => {
    setFormData({
      institutionName: "",
      fontSize: "24",
      fontColor: "#000000",
      textRadius: "120",
    });
    setFormErrors({});
  };

  const handleCloseModal = () => {
    setShowCreateModal(false);
    resetForm();
  };

  // Professional stamp preview that closely matches API-generated stamps
  const renderEnhancedPreview = () => {
    if (!formData.institutionName.trim()) {
      return (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "150px",
            color: "#999",
            fontSize: "14px",
          }}
        >
          Enter institution name to see preview
        </div>
      );
    }

    const fontSize = Math.max(
      8,
      Math.min(parseInt(formData.fontSize) || 24, 72),
    );
    const textRadius = Math.max(
      0,
      Math.min(parseInt(formData.textRadius) || 120, 200),
    );
    const scaledRadius = Math.max(60, Math.min(textRadius * 0.8, 120)); // Scale for preview

    // Calculate dynamic sizing based on text length
    const institutionName = formData.institutionName.toUpperCase();
    const nameLength = institutionName.length;
    const dynamicFontSize = Math.max(
      10,
      Math.min(fontSize * 0.8, 120 / nameLength + 4),
    );

    return (
      <div
        style={{
          position: "relative",
          width: "240px",
          height: "240px",
          margin: "0 auto",
          borderRadius: "50%",
          border: `6px solid ${formData.fontColor}`,
          background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)",
          boxShadow: `
          0 8px 24px rgba(0,0,0,0.12),
          inset 0 1px 0 rgba(255,255,255,0.8),
          inset 0 0 20px rgba(${
            formData.fontColor
              .slice(1)
              .match(/.{2}/g)
              ?.map((x) => parseInt(x, 16))
              .join(",") || "0,0,0"
          }, 0.05)
        `,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {/* Outer decorative border with official look */}
        <div
          style={{
            position: "absolute",
            width: "226px",
            height: "226px",
            borderRadius: "50%",
            border: `3px solid ${formData.fontColor}`,
            top: "1px",
            left: "1px",
            background: `conic-gradient(from 0deg, ${formData.fontColor}20, transparent, ${formData.fontColor}20)`,
          }}
        />

        {/* Inner security ring */}
        <div
          style={{
            position: "absolute",
            width: "200px",
            height: "200px",
            borderRadius: "50%",
            border: `2px dashed ${formData.fontColor}60`,
            top: "14px",
            left: "14px",
          }}
        />

        {/* Main text area */}
        <svg
          width="240"
          height="240"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <defs>
            {/* Path for curved text */}
            <path
              id="top-curve"
              d={`M 120, 120 m -${scaledRadius}, 0 a ${scaledRadius},${scaledRadius} 0 1,1 ${scaledRadius * 2},0`}
            />
            <path
              id="bottom-curve"
              d={`M 120, 120 m ${scaledRadius}, 0 a ${scaledRadius},${scaledRadius} 0 1,1 -${scaledRadius * 2},0`}
            />

            {/* Gradient for professional look */}
            <linearGradient
              id="textGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop
                offset="0%"
                style={{ stopColor: formData.fontColor, stopOpacity: 1 }}
              />
              <stop
                offset="100%"
                style={{ stopColor: formData.fontColor, stopOpacity: 0.8 }}
              />
            </linearGradient>
          </defs>

          {/* Institution name on top curve */}
          <text
            fontSize={`${dynamicFontSize}px`}
            fill="url(#textGradient)"
            fontWeight="bold"
            fontFamily="Times New Roman, serif"
            textAnchor="middle"
            letterSpacing="1px"
          >
            <textPath href="#top-curve" startOffset="50%">
              {institutionName}
            </textPath>
          </text>

          {/* Additional text on bottom curve */}
          <text
            fontSize={`${Math.max(8, dynamicFontSize * 0.7)}px`}
            fill={formData.fontColor}
            fontWeight="600"
            fontFamily="Arial, sans-serif"
            textAnchor="middle"
            letterSpacing="2px"
          >
            <textPath href="#bottom-curve" startOffset="50%">
              OFFICIAL SEAL
            </textPath>
          </text>
        </svg>

        {/* Central emblem - professional government-style */}
        <div
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            border: `4px solid ${formData.fontColor}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: `
            radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8), transparent 50%),
            linear-gradient(135deg, ${formData.fontColor}15, ${formData.fontColor}25)
          `,
            fontSize: "12px",
            fontWeight: "bold",
            color: formData.fontColor,
            textAlign: "center",
            lineHeight: "1.1",
            boxShadow: `
            inset 0 2px 4px rgba(255,255,255,0.3),
            inset 0 -2px 4px rgba(0,0,0,0.1),
            0 0 15px ${formData.fontColor}30
          `,
          }}
        >
          {/* Government/Official symbol */}
          <div style={{ fontSize: "24px", marginBottom: "2px" }}>⚖️</div>
          <div style={{ fontSize: "8px", fontFamily: "Arial, sans-serif" }}>
            {new Date().getFullYear()}
          </div>
        </div>

        {/* Security pattern overlay */}
        <div
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            background: `
            repeating-conic-gradient(
              from 0deg at 50% 50%,
              transparent 0deg,
              ${formData.fontColor}08 2deg,
              transparent 4deg
            )
          `,
            opacity: 0.6,
            pointerEvents: "none",
          }}
        />
      </div>
    );
  };


  // Debug logging
  console.log("🏷️ eStamps from hook:", eStamps);
  console.log("🏷️ eStamps length:", eStamps?.length);
  console.log("🏷️ isLoading:", isLoading);

  // Format stamps data for display
  const sampleData =
    eStamps && eStamps.length > 0
      ? eStamps.map((stamp: any) => ({
          id: stamp.id || stamp.stampId,
          institutionName: `${stamp.institutionName}`,
          fontSize: stamp.fontSize,
          fontColor: stamp.fontColor,
          textRadius: stamp.textRadius,
          stampImage: stamp.stampImage || "",
          downloadLink: stamp.downloadLink || "",
          createdAt: stamp.createdAt
            ? moment(stamp.createdAt).format("lll")
            : moment().format("lll"),
        }))
      : [];

    const handleViewSignature = (signatureId: string) => {
      console.log("signature",{signatureId})
      setSelectedSignatureId(signatureId);
      setShowImageModal(true);
    };
  
    const handleSignDocument = (signatureId: string) => {
      const selectedSignature = data.find(sig => sig.id === signatureId);
      console.log("Signing document with signature ID:", signatureId);
      setSelectedSignatureId(signatureId);
      setShowSignModal(true);
      //{ label: s.name, value: s.id })
      selectedSignature && setSelectedSignature({
        name: selectedSignature.type || 'Unknown',
        id: selectedSignature.id,
      });
    }
   
    const handleSignDownload = async (signatureId: string, fileName: string) => {
      try {
        const imageBlob:Blob = await getEStampImage(signatureId); // should be a Blob
        const objectUrl = URL.createObjectURL(imageBlob);
  
        const link = document.createElement('a');
        link.href = objectUrl;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
  
        // Optional: revoke the object URL after download
        setTimeout(() => {
          URL.revokeObjectURL(objectUrl);
        }, 1000);
      } catch (error) {
        toastMessage('error', 'Failed to download signature image');
        console.error(error);
      }
    };
  
    const handleEditSignature = (signatureId: string) => {
      const selectedSignature = data.find(sig => sig.id === signatureId);
      if (selectedSignature) {
        setSelectedSignatureId(signatureId);
        setShowEditModal(true);
        setSelectedSignature({
          name: selectedSignature.type || 'Unknown',
          id: selectedSignature.id,
        });
      } else {
        toastMessage('error', 'Signature not found for editing');
        console.error('Signature not found:', signatureId);
      }
    };
  
    const handleDeleteSignature = (signatureId: string) => {
      setSelectedSignatureId(signatureId);
      setShowDeleteModal(true);
    };
  

  return (
    <div className="p-0">
      {/* Filters */}
      <StampsFilters
        data={sampleData}
        loading={isLoading}
        fetchData={refetch}
        setShowCreateModal={setShowCreateModal}
      />

      {/* Stamps List */}
      <StampsList
        data={data}
        totalPages={1}
        loading={isLoading}
        fetchData={refetch}
        onViewSignature={handleViewSignature}
        onSignDocument={handleSignDocument}
        handleSignDownload={handleSignDownload}
        handleEditSignature={handleEditSignature}
        handleDeleteSignature={handleDeleteSignature}
      />

      <Modal
        show={showCreateModal}
        handleClose={() => setShowCreateModal(false)}
        size="lg"
      >
        <AddSignature
          handleClose={() => setShowCreateModal(false)}
          getData={fetchData}
          generateStamp={createEStamp}
          isCreating={isCreating}
        />
      </Modal>

      <Modal
        show={showEditModal}
        handleClose={() => setShowEditModal(false)}
        size="lg"
      >
        {selectedSignatureId && (
          <EditSignature
            signatureId={selectedSignatureId}
            handleClose={() => setShowEditModal(false)}
            getData={fetchData}
          />
        )}
      </Modal>

      <Modal
        show={showImageModal}
        handleClose={() => setShowImageModal(false)}
        size="sm"
      >
        {selectedSignatureId && (
          <SignatureImageViewer signatureId={selectedSignatureId} />
        )}
      </Modal>
      <Modal
        show={showDeleteModal}
        handleClose={() => setShowDeleteModal(false)}
        size="lg"
      >
        {selectedSignatureId && (
          <SignatureDelete
            signatureId={selectedSignatureId}
            handleClose={() => setShowDeleteModal(false)}
            getData={fetchData}
          />
        )}
      </Modal>
      <Modal
        show={showSignModal}
        handleClose={() => setShowSignModal(false)}
        size="lg"
      >
        <DocumentStamp availableSignatures={[selectedSignature]} />
      </Modal>
    </div>
  );
};

// Add CSS animation for loading spinner
const style = document.createElement("style");
style.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);

export default DigitalStamps;
