import React, { useState, useEffect } from "react";
import CertificatesFilters from "./filters";
import CertificatesList from "./list";
import { getDigitalSignaturesByUserId } from "@/api/certificates";
import { getSignatureImage } from "@/api/certificate";
import { getStorage } from "@/utils/storage";
import toastMessage from "@/utils/common/toastMessage";
import AddSignature from "./add";
import Modal from "@/components/Modal";
import SignatureImageViewer from "./modal/signatureImage";
import DocumentSigner from "@/components/DocumentSign";
import EditSignature from "./edit";
import SignatureDelete from "./modal/signatureDelete";

function DigitalCertificates() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any[]>([]); // Initialize as empty array
  const [user, setUser] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showSignModal, setShowSignModal] = useState(false);

  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedSignatureId, setSelectedSignatureId] = useState<string | null>(null);
  
  const [selectedSignature, setSelectedSignature] = useState<any>(null);
  useEffect(() => {
    const getUserInfo = async () => {
      try {
        const userData = await getStorage();
        setUser(userData?.user || userData); // Handle both nested and direct user data
      } catch (error) {
        console.error('Failed to get user info:', error);
        toastMessage('error', 'Failed to get user information');
      }
    };
    getUserInfo();
  }, []);

  const fetchData = async () => {
    // Check for user ID in both root and nested user object
    const userId = user?.userId ?? ""
    if (!userId) {
      setError('No user ID found. Please log in again.');
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const response = await getDigitalSignaturesByUserId(user?.userId);
      console.log('Full API Response:', response); // Log the full response

      // Handle different response structures
      let signaturesData = response;
      if (response.data) {
        signaturesData = response.data;
      }
      if (response.signatures) {
        signaturesData = response.signatures;
      }

      // Ensure we're working with an array
      const signaturesArray = Array.isArray(signaturesData) ? signaturesData : [signaturesData];
      
      // Map the data
      const signatures = signaturesArray.map((sig: any) => {
        console.log('Individual signature data:', sig); // Log each signature
        
        // Extract ID from various possible locations
        const id = sig.id || sig._id || sig.signatureId;
        if (!id) {
          console.warn('Signature missing ID:', sig);
        }

        return {
          id: id,
          type: sig.type || sig.signatureType || 'Unknown',
          userName:  user?.username || 'Unknown',
          isActive: sig.status === 'active' || sig.isActive === true,
          createdAt: sig.createdAt || sig.created || new Date().toISOString(),
          status: sig.status || (sig.isActive ? 'active' : 'inactive'),
          image: sig.image || sig.signatureImage || sig.imageData || sig.imageUrl
        };
      }).filter((sig: any) => sig.id); // Filter out any signatures without IDs

      setData(signatures);
      setError(null);

      if (signatures.length === 0) {
        console.warn('No valid signatures found in response');
      }
    } catch (error: any) {
      console.error('Failed to fetch signatures:', error);
      setError(error.message || 'Failed to fetch signatures');
      toastMessage('error', error.message || 'Failed to fetch signatures');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      console.log('Fetching data for user:', user);
      fetchData();
    }
  }, [user]);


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
      const imageBlob:Blob = await getSignatureImage(signatureId); // should be a Blob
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
        name: selectedSignature.userName || 'Unknown',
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
    <div className="certificates-container">
      <CertificatesFilters
        data={data}
        loading={loading}
        fetchData={fetchData}
        setShowCreateModal={setShowCreateModal}
      />
      <CertificatesList
        data={data}
        loading={loading}
        totalPages={Math.ceil(data.length / 10)}
        fetchData={fetchData}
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
        />
      </Modal>

      <Modal
        show={showEditModal}
        handleClose={() => setShowEditModal(false)}
        size="lg"
      >
         {selectedSignatureId && (<EditSignature
          signatureId={selectedSignatureId}
          handleClose={() => setShowEditModal(false)}
          getData={fetchData}
        />)}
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
        <DocumentSigner  
          availableSignatures={[selectedSignature]}
        />
      </Modal>
    </div>
  );
}

export default DigitalCertificates;
