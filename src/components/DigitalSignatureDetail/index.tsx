import React, { useEffect, useState } from "react";
import { Panel, FlexboxGrid, Text, Badge, Avatar, Loader, Message } from "rsuite";
import { DocPass, UserInfo, Calendar, Shield } from "@rsuite/icons";
import { getAllDigitalSignatures, getDigitalSignaturesByUserId, getSignatureImage } from "@/api/certificates";

interface DigitalSignatureDetailProps {
  userId?: string;
  signatureId?: string;
  showTitle?: boolean;
  size?: "small" | "medium" | "large";
}

interface DigitalSignature {
  id: string;
  userId: string;
  certificateId: string;
  signatureImagePath: string;
  status: string;
  type: string;
  createdAt: string;
  updatedAt: string;
  certificate?: {
    id: string;
    name: string;
    type: string;
    status: string;
    holderName: string;
    holderEmail: string;
    issuedDate: string;
    expiryDate: string;
  };
}

const DigitalSignatureDetail: React.FC<DigitalSignatureDetailProps> = ({
  userId,
  signatureId,
  showTitle = true,
  size = "medium"
}) => {
  const [signatures, setSignatures] = useState<DigitalSignature[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [signatureImages, setSignatureImages] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    const fetchSignatures = async () => {
      try {
        setLoading(true);
        setError(null);
        
        let fetchedSignatures: DigitalSignature[] = [];
        
        if (signatureId) {
          // Fetch specific signature - would need getDigitalSignatureById implementation
          // For now, fetch all and filter
          const allSignatures = await getAllDigitalSignatures();
          fetchedSignatures = allSignatures.filter((sig: DigitalSignature) => sig.id === signatureId);
        } else if (userId) {
          fetchedSignatures = await getDigitalSignaturesByUserId(userId);
        } else {
          fetchedSignatures = await getAllDigitalSignatures();
        }
        
        setSignatures(fetchedSignatures);
        
        // Fetch signature images
        const imagePromises = fetchedSignatures.map(async (signature) => {
          try {
            if (signature.signatureImagePath) {
              const imageUrl = await getSignatureImage(signature.signatureImagePath);
              return { id: signature.id, imageUrl };
            }
          } catch (err) {
            console.warn(`Failed to load signature image for ${signature.id}`);
          }
          return { id: signature.id, imageUrl: null };
        });
        
        const imageResults = await Promise.all(imagePromises);
        const imageMap = imageResults.reduce((acc, { id, imageUrl }) => {
          if (imageUrl) acc[id] = imageUrl;
          return acc;
        }, {} as { [key: string]: string });
        
        setSignatureImages(imageMap);
      } catch (err) {
        console.error("Failed to fetch signatures:", err);
        setError("Failed to load signature details");
      } finally {
        setLoading(false);
      }
    };

    fetchSignatures();
  }, [userId, signatureId]);

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "active": return "green";
      case "pending": return "orange";
      case "expired": return "red";
      case "revoked": return "violet";
      default: return "blue";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type?.toLowerCase()) {
      case "ssl": return "blue";
      case "code_signing": return "violet";
      case "email": return "blue";
      case "document": return "orange";
      default: return "blue";
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return dateString;
    }
  };

  if (loading) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <Loader size="lg" content="Loading signature details..." />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "1rem" }}>
        <Message type="error" header="Error">
          {error}
        </Message>
      </div>
    );
  }

  if (signatures.length === 0) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <Avatar size="lg" style={{ background: "#f5f5f5", color: "#999" }}>
          <DocPass />
        </Avatar>
        <Text style={{ display: "block", marginTop: "1rem", color: "#999" }}>
          No digital signatures found
        </Text>
      </div>
    );
  }

  const containerPadding = size === "small" ? "0.5rem" : size === "large" ? "1.5rem" : "1rem";
  const titleSize = size === "small" ? "16px" : size === "large" ? "20px" : "18px";

  return (
    <div style={{ padding: containerPadding }}>
      {showTitle && (
        <div style={{ marginBottom: "1.5rem", textAlign: "center" }}>
          <Text style={{ fontSize: titleSize, fontWeight: "bold", color: "#333" }}>
            Digital Signature Details
          </Text>
          <Text style={{ fontSize: "14px", color: "#666", display: "block", marginTop: "0.5rem" }}>
            {signatures.length === 1 
              ? "Signature information and certificate details"
              : `${signatures.length} signatures found`
            }
          </Text>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {signatures.map((signature, index) => (
          <Panel 
            key={signature.id}
            bordered
            style={{
              borderRadius: "8px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              overflow: "hidden"
            }}
          >
            {/* Signature Header */}
            <div style={{
              background: "linear-gradient(135deg, #0D47A1 0%, #0A7BC4 100%)",
              color: "white",
              padding: "1rem",
              marginBottom: "1rem"
            }}>
              <FlexboxGrid justify="space-between" align="middle">
                <FlexboxGrid.Item>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <Avatar circle size="md" style={{ background: "rgba(255,255,255,0.2)" }}>
                      <DocPass />
                    </Avatar>
                    <div>
                      <Text style={{ fontSize: "16px", fontWeight: "bold", color: "white" }}>
                        {signature.certificate?.name || `Signature ${index + 1}`}
                      </Text>
                      <Text style={{ fontSize: "12px", color: "rgba(255,255,255,0.8)" }}>
                        ID: {signature.id}
                      </Text>
                    </div>
                  </div>
                </FlexboxGrid.Item>
                <FlexboxGrid.Item>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <Badge color={getStatusColor(signature.status)}>
                      {signature.status}
                    </Badge>
                    <Badge color={getTypeColor(signature.type)}>
                      {signature.type}
                    </Badge>
                  </div>
                </FlexboxGrid.Item>
              </FlexboxGrid>
            </div>

            <FlexboxGrid>
              {/* Signature Image */}
              <FlexboxGrid.Item colspan={8}>
                <div style={{ paddingRight: "1rem" }}>
                  <Text style={{ fontSize: "14px", fontWeight: "600", marginBottom: "0.5rem", color: "#333" }}>
                    Signature Image
                  </Text>
                  <div style={{
                    border: "2px dashed #e0e0e0",
                    borderRadius: "8px",
                    padding: "1rem",
                    textAlign: "center",
                    background: "#fafafa",
                    minHeight: "120px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    {signatureImages[signature.id] ? (
                      <img
                        src={signatureImages[signature.id]}
                        alt="Digital Signature"
                        style={{
                          maxWidth: "100%",
                          maxHeight: "100px",
                          objectFit: "contain",
                          border: "1px solid #e0e0e0",
                          borderRadius: "4px",
                          background: "white",
                          padding: "8px"
                        }}
                      />
                    ) : (
                      <div style={{ color: "#999", textAlign: "center" }}>
                        <DocPass style={{ fontSize: "24px", marginBottom: "8px" }} />
                        <Text style={{ fontSize: "12px" }}>
                          {signature.signatureImagePath ? "Loading signature..." : "No signature image"}
                        </Text>
                      </div>
                    )}
                  </div>
                </div>
              </FlexboxGrid.Item>

              {/* Signature Details */}
              <FlexboxGrid.Item colspan={16}>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  
                  {/* Certificate Information */}
                  {signature.certificate && (
                    <div>
                      <Text style={{ fontSize: "14px", fontWeight: "600", marginBottom: "0.5rem", color: "#333" }}>
                        Certificate Information
                      </Text>
                      <div style={{ 
                        background: "#f8f9fa", 
                        padding: "0.75rem", 
                        borderRadius: "6px",
                        border: "1px solid #e9ecef"
                      }}>
                        <FlexboxGrid>
                          <FlexboxGrid.Item colspan={12}>
                                                         <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "0.5rem" }}>
                               <UserInfo style={{ color: "#0D47A1" }} />
                               <Text style={{ fontSize: "13px", color: "#333" }}>
                                 <strong>Holder:</strong> {signature.certificate.holderName}
                               </Text>
                             </div>
                             <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                               <Shield style={{ color: "#0D47A1" }} />
                               <Text style={{ fontSize: "13px", color: "#333" }}>
                                 <strong>Type:</strong> {signature.certificate.type}
                               </Text>
                             </div>
                          </FlexboxGrid.Item>
                          <FlexboxGrid.Item colspan={12}>
                            <div style={{ marginBottom: "0.5rem" }}>
                              <Text style={{ fontSize: "13px", color: "#666" }}>
                                <strong>Email:</strong> {signature.certificate.holderEmail}
                              </Text>
                            </div>
                            <div>
                              <Text style={{ fontSize: "13px", color: "#666" }}>
                                <strong>Certificate ID:</strong> {signature.certificate.id}
                              </Text>
                            </div>
                          </FlexboxGrid.Item>
                        </FlexboxGrid>
                      </div>
                    </div>
                  )}

                  {/* Dates */}
                  <div>
                    <Text style={{ fontSize: "14px", fontWeight: "600", marginBottom: "0.5rem", color: "#333" }}>
                      Timeline
                    </Text>
                    <div style={{ display: "flex", gap: "1rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <Calendar style={{ color: "#0D47A1", fontSize: "14px" }} />
                        <Text style={{ fontSize: "12px", color: "#666" }}>
                          Created: {formatDate(signature.createdAt)}
                        </Text>
                      </div>
                      {signature.updatedAt !== signature.createdAt && (
                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <Calendar style={{ color: "#666", fontSize: "14px" }} />
                          <Text style={{ fontSize: "12px", color: "#666" }}>
                            Updated: {formatDate(signature.updatedAt)}
                          </Text>
                        </div>
                      )}
                    </div>
                    
                    {signature.certificate?.issuedDate && (
                      <div style={{ marginTop: "0.5rem", display: "flex", gap: "1rem" }}>
                        <Text style={{ fontSize: "12px", color: "#666" }}>
                          <strong>Issued:</strong> {formatDate(signature.certificate.issuedDate)}
                        </Text>
                        {signature.certificate.expiryDate && (
                          <Text style={{ fontSize: "12px", color: "#666" }}>
                            <strong>Expires:</strong> {formatDate(signature.certificate.expiryDate)}
                          </Text>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </FlexboxGrid.Item>
            </FlexboxGrid>
          </Panel>
        ))}
      </div>
    </div>
  );
};

export default DigitalSignatureDetail; 