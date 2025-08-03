import { getDigitalSignaturesByUserId } from "@/api/certificates";
import { getEStampsByUser } from "@/api/stamps";
import Button from "@/components/button";
import DocumentSigner from "@/components/DocumentSign";
import Icon from "@/components/icon";
import { LanguageContext } from "@/context/LanguageContext";
import toastMessage from "@/utils/common/toastMessage";
import { getStorage } from "@/utils/storage";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ButtonToolbar, Stack, Text, Modal, Input, Message } from "rsuite";
import StackItem from "rsuite/esm/Stack/StackItem";

function AppointmentAction({ data, refetch }: { data: any; refetch: () => void }) {
  const { translation } = useContext(LanguageContext);
  const [isAccepted, setAccepted] = useState(false);
  const [user, setUser] = useState<any>();
  const [modalOpen, setModalOpen] = useState(false);
  const [showSignModal, setShowSignModal] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [signatures, setSignatures] = useState<any>([]);
  const [stamps, setStamps] = useState<any>([]);
  const navigate = useNavigate();

  const formatDateTime = (dateInput: string) => {
    const date = new Date(dateInput);
    const pad = (n: any) => String(n).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  };

  const fetchSignatures = async (loggedInUser:any) => {
    // Check for user ID in both root and nested user object
    const userId = loggedInUser?.userId ?? ""
    if (!userId) {
      return;
    }

    setLoading(true);
    
    try {
      const response = await getDigitalSignaturesByUserId(loggedInUser?.userId);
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
          name:  loggedInUser?.username || 'Unknown',
          isActive: sig.status === 'active' || sig.isActive === true,
          createdAt: sig.createdAt || sig.created || new Date().toISOString(),
          status: sig.status || (sig.isActive ? 'active' : 'inactive'),
        };
      }).filter((sig: any) => sig.id); // Filter out any signatures without IDs

      setSignatures(signatures);

      if (signatures.length === 0) {
        console.warn('No valid signatures found in response');
      }
    } catch (error: any) {
      console.error('Failed to fetch signatures:', error);
      toastMessage('error', error.message || 'Failed to fetch signatures');
    } finally {
      setLoading(false);
    }
  };

  const fetchStamps = async (loggedInUser:any) => {
    // Check for user ID in both root and nested user object
    const userId = loggedInUser?.userId ?? "";
    if (!userId) {
      return;
    }

    setLoading(true);

    try {
      const response = await getEStampsByUser(loggedInUser?.userId);
      console.log("Full API Response:", response); // Log the full response

      // Handle different response structures
      let stampsData = response.stamps;
      console.log("stamps Data:", stampsData); // Log the stamps data
      // Ensure we're working with an array
      const stampsArray = Array.isArray(stampsData)
        ? stampsData
        : [stampsData];

      // Map the data
      const stamps = stampsArray
        .map((sig: any) => {
          

          // Extract ID from various possible locations
          const id = sig.stampId || sig._stampId || sig.signatureId;
          if (!id) {
            console.warn("Signature missing ID:", sig);
          }

          return {
            id: sig.stampId,
            type: sig.type || "Unknown",
            userName: loggedInUser?.username || "Unknown",
            isActive: sig.status === "active" || sig.isActive === true,
            createdAt: sig.createdAt || sig.created || new Date().toISOString(),
            status: sig.status || (sig.isActive ? "active" : "inactive"),
            image:
              sig.image || sig.signatureImage || sig.imageData || sig.imageUrl,
          };
        })
        .filter((sig: any) => sig.id); // Filter out any stamps without IDs

      console.log(stamps);
      setStamps(stamps);

      if (stamps.length === 0) {
        console.warn("No valid stamps found in response");
      }
    } catch (error: any) {
      console.error("Failed to fetch stamps:", error);
      toastMessage("error", error.message || "Failed to fetch stamps");
    } finally {
      setLoading(false);
    }
  };

  const closeSignatureModal = () => {
    setShowSignModal(false);
    refetch();
  }

  const getLabel = (state: string): string => {
    const stateLabels: Record<string, string> = {
      DOSSIER_CREATED: "Create dossier",
      DOSSIER_ASSIGNED: "Assign dossier",
      DOSSIER_UNDER_REVIEW: "Undergoing review",
      ADDITIONAL_INFO_REQUESTED: "Request for action",
      DOSSIER_UPDATED: "Update dossier",
      APPOINTMENT_CONFIRMED: "Confirm appointment",
      SESSION_IN_PROGRESS: "Start session",
      IDENTITY_VERIFIED: "Verify identity",
      DOCUMENTS_SIGNED: "Sign document",
      NOTARIZATION_COMPLETED: "Complete notarization",
      DOSSIER_REJECTED: "Reject dossier",
      DOSSIER_ABANDONED: "Abandon dossier",
      DOSSIER_REASSIGNED: "Reassign dossier",
      APPOINTMENT_RESCHEDULED: "Reschedule appointment",
      APPOINTMENT_CANCELLED: "Cancel appointment",
      SESSION_FAILED: "Session failed",
      IDENTITY_VERIFICATION_FAILED: "Verification failed",
    };
    return stateLabels[state] || state.toLowerCase().replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase());
  };

  useEffect(() => {
    const getUser = async () => {
      const user = await getStorage();
      setUser(user);
      fetchSignatures(user?.user);
      fetchStamps(user?.user)
    };
    getUser();
  }, []);

  const handleActionClick = (action: string) => {
    setSelectedAction(action);
    if(action === 'DOCUMENTS_SIGNED'){
      setShowSignModal(true)
    }else{
      setModalOpen(true);
    }
  };

  const handleTransition = async () => {
    if (!data?.dossier_id || !selectedAction) return;
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`https://minijust.nss.api.dev.huzalabs.com/api/v1/dossiers/${data.dossier_id}/transition`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          next_state: selectedAction,
          notes: notes.trim() || "",
        }),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Transition failed");
      refetch();
      toastMessage('success',`Transition to '${selectedAction?.toLowerCase().replace(/_/g, " ").replace(/^\w/, (c) => c.toUpperCase())}' done`)
      setModalOpen(false);
    } catch (err: any) {
      setMessage(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack>
      <StackItem grow={1}>
        <div className="appointment-view">
          <Icon name="calendar_month" />
          <div className="appointment-info">
            <Text>{translation.scheduled_appointment}</Text>
            <Text muted>{formatDateTime(data?.appointment_date)}</Text>
          </div>
          {!isAccepted && (
            <ButtonToolbar>
              {data?.next_transitions?.map((action: string) => (
                <Button
                key={action}
                text={getLabel(action)}
                onClick={() => handleActionClick(action)}
                color={`${action === 'DOSSIER_REJECTED' ? 'red' : ''}`}
              />
              ))}
            </ButtonToolbar>
          )}
        </div>
      </StackItem>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <Modal.Header>
          <Modal.Title>{getLabel(selectedAction)}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Text>Optional notes:</Text>
          <Input
            as="textarea"
            rows={3}
            value={notes}
            onChange={(val) => setNotes(val)}
          />
          {message && <Message type="info">{message}</Message>}
        </Modal.Body>
        <Modal.Footer>
          <Button text="Cancel" appearance="ghost" onClick={() => setModalOpen(false)} />
          <Button
            text="Send"
            loading={loading}
            onClick={handleTransition}
          />
        </Modal.Footer>
      </Modal>

      <Modal
        open={showSignModal} onClose={() => setShowSignModal(false)} size="80%"
      >
        <DocumentSigner closeSignatureModal={closeSignatureModal} availableSignatures={signatures} availableStamps={stamps} dossierId={data?.dossier_id} pdfUrl={`https://minijust.nss.api.dev.huzalabs.com/api/v1/documents/${data?.document?.documentId}/preview`}/>
      </Modal>
    </Stack>
  );
}

export default AppointmentAction;