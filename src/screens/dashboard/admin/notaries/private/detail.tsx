import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Panel, Button, Loader, Message } from "rsuite";
import { fetchNotaryApplicationByUserId } from "@/api/notaries";

interface NotaryApplication {
  id?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  nationalId?: string;
  status?: string;
  applicationDate?: string;
  [key: string]: any;
}

const NotaryDetail: React.FC = () => {
  console.log("🎯 NotaryDetail component is being rendered!");
  
  // Early return test
  if (process.env.NODE_ENV === 'development') {
    console.log("🎯 Development mode detected");
  }
  const { applicationId } = useParams<{ applicationId: string }>();
  const navigate = useNavigate();
  
  const [notaryData, setNotaryData] = useState<NotaryApplication | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Hardcoded superadmin ID for showcase
  const SUPERADMIN_USER_ID = "f97fcaa3-e10d-472a-84fb-3105a6a99fae";

  useEffect(() => {
    console.log("🚀 NotaryDetail component mounted!");
    console.log("🚀 URL params:", { applicationId });
    
    const fetchNotaryDetails = async () => {
      setLoading(true);
      setError(null);
      
      try {
        console.log("🔍 Page loaded - applicationId param:", applicationId);
        console.log("🔍 Fetching notary details for superadmin ID:", SUPERADMIN_USER_ID);
        console.log("🔍 API URL will be:", `https://minijust.nss.api.dev.huzalabs.com/api/v1/notary-applications/my-application/${SUPERADMIN_USER_ID}`);
        
        const response = await fetchNotaryApplicationByUserId(SUPERADMIN_USER_ID);
        
        console.log("✅ API Response received:", response);
        console.log("✅ Response type:", typeof response);
        console.log("✅ Response is array:", Array.isArray(response));
        console.log("✅ Response length:", response?.length);
        
        // The API returns an array of applications, find the one matching our applicationId
        if (Array.isArray(response) && response.length > 0) {
          const targetApplication = response.find(app => app.applicationId === applicationId);
          
          if (targetApplication) {
            console.log("✅ Found matching application:", targetApplication);
            setNotaryData(targetApplication);
          } else {
            console.log("❌ No application found with ID:", applicationId);
            console.log("Available application IDs:", response.map(app => app.applicationId));
            setError(`No application found with ID: ${applicationId}`);
          }
        } else if (response && !Array.isArray(response)) {
          // Handle single object response
          console.log("✅ Single application response:", response);
          setNotaryData(response);
        } else {
          console.log("❌ No applications found in response");
          setError("No applications found");
        }
        
      } catch (err: any) {
        console.error("❌ Error fetching notary details:", err);
        console.error("❌ Error details:", {
          message: err.message,
          status: err.status,
          response: err.response?.data
        });
        setError(err.message || "Failed to fetch notary application details");
      } finally {
        setLoading(false);
      }
    };

    fetchNotaryDetails();
  }, [applicationId]);

  const handleGoBack = () => {
    navigate("/dashboard/admin/notaries");
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '400px' 
      }}>
        <Loader size="lg" content="Loading notary details..." />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '24px' }}>
        <Message type="error" showIcon>
          <strong>Error:</strong> {error}
        </Message>
        <Button 
          appearance="primary" 
          onClick={handleGoBack}
          style={{ marginTop: '16px' }}
        >
          Go Back to List
        </Button>
      </div>
    );
  }

  if (!notaryData) {
    return (
      <div style={{ padding: '24px' }}>
        <Message type="warning" showIcon>
          No notary application data found.
        </Message>
        <Button 
          appearance="primary" 
          onClick={handleGoBack}
          style={{ marginTop: '16px' }}
        >
          Go Back to List
        </Button>
      </div>
    );
  }

  // Debug logging
  console.log("🔍 Component render - Current state:", {
    loading,
    error,
    notaryData,
    applicationId,
    SUPERADMIN_USER_ID
  });

  return (
    <div style={{ 
      padding: '24px',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      minHeight: '100vh'
    }}>
      {/* Enhanced Header */}
      <div style={{ 
        background: 'linear-gradient(135deg, #0D47A1 0%, #0fa8e8 100%)',
        borderRadius: '16px',
        padding: '24px',
        marginBottom: '24px',
        boxShadow: '0 8px 32px rgba(8, 142, 206, 0.3)',
        color: 'white'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center'
        }}>
          <div>
            <h1 style={{ 
              margin: 0, 
              fontSize: '28px',
              fontWeight: 'bold',
              textShadow: '0 2px 4px rgba(0,0,0,0.2)'
            }}>
              👤 Notary Application Details
            </h1>
            <p style={{ 
              margin: '8px 0 0 0', 
              fontSize: '16px',
              opacity: 0.9
            }}>
              Complete application information and status
            </p>
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div style={{
              background: 'rgba(255,255,255,0.2)',
              borderRadius: '12px',
              padding: '12px 16px',
              textAlign: 'center',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{ fontSize: '14px', opacity: 0.9 }}>
                Application ID
              </div>
              <div style={{ fontSize: '12px', fontWeight: 'bold' }}>
                {applicationId?.slice(0, 8)}...
              </div>
            </div>
            <Button 
              appearance="ghost" 
              onClick={handleGoBack}
              style={{
                background: 'rgba(255,255,255,0.2)',
                color: 'white',
                borderColor: 'rgba(255,255,255,0.3)',
                borderRadius: '12px',
                backdropFilter: 'blur(10px)'
              }}
            >
              ← Back to List
            </Button>
          </div>
        </div>
      </div>

      {/* Debug Info - Enhanced */}
      <div style={{ 
        background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)', 
        padding: '16px', 
        marginBottom: '24px',
        borderRadius: '12px',
        fontSize: '12px',
        fontFamily: 'monospace',
        border: '1px solid #90caf9',
        boxShadow: '0 4px 12px rgba(33, 150, 243, 0.2)'
      }}>
        <div style={{ 
          color: '#1976d2', 
          fontWeight: 'bold', 
          marginBottom: '8px',
          fontSize: '14px'
        }}>
          🔍 Debug Information
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px' }}>
          <div><strong>Loading:</strong> {String(loading)}</div>
          <div><strong>Error:</strong> {String(error)}</div>
          <div><strong>Has Data:</strong> {String(!!notaryData)}</div>
          <div><strong>Application ID:</strong> {applicationId}</div>
          <div><strong>Superadmin ID:</strong> {SUPERADMIN_USER_ID}</div>
          <div><strong>Current URL:</strong> {window.location.href}</div>
        </div>
      </div>

      {/* Enhanced Main Content */}
      <Panel 
        bordered 
        header={
          <div style={{
            background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
            padding: '20px',
            borderRadius: '12px 12px 0 0',
            borderBottom: '3px solid #0D47A1'
          }}>
            <h3 style={{ 
              margin: 0, 
              color: '#0D47A1',
              fontSize: '22px',
              fontWeight: 'bold'
            }}>
              📋 Application Information
            </h3>
            <div style={{ 
              margin: '8px 0 0 0', 
              color: '#666',
              fontSize: '14px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span>Complete notary application details and status</span>
              <div style={{
                background: notaryData?.status === 'approved' ? '#d4edda' : 
                          notaryData?.status === 'rejected' ? '#f8d7da' :
                          notaryData?.status === 'pending_review' ? '#fff3cd' : '#e2e3e5',
                color: notaryData?.status === 'approved' ? '#155724' : 
                       notaryData?.status === 'rejected' ? '#721c24' :
                       notaryData?.status === 'pending_review' ? '#856404' : '#495057',
                padding: '6px 12px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: 'bold'
              }}>
                {notaryData?.status?.replace('_', ' ').toUpperCase() || 'UNKNOWN'}
              </div>
            </div>
          </div>
        }
        style={{ 
          background: '#fff',
          borderRadius: '16px',
          boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
          border: 'none',
          overflow: 'hidden'
        }}
      >
        <div style={{ padding: '24px' }}>
          {/* Personal Information */}
          <div style={{ marginBottom: '32px' }}>
            <h5 style={{ 
              color: '#0D47A1', 
              borderBottom: '2px solid #0D47A1',
              paddingBottom: '8px',
              marginBottom: '16px'
            }}>
              Personal Information
            </h5>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '16px'
            }}>
              <div>
                <strong>First Name:</strong>
                <div style={{ color: '#666', marginTop: '4px' }}>
                  {notaryData.firstName || 'N/A'}
                </div>
              </div>
              
              <div>
                <strong>Last Name:</strong>
                <div style={{ color: '#666', marginTop: '4px' }}>
                  {notaryData.lastName || 'N/A'}
                </div>
              </div>
              
              <div>
                <strong>Email:</strong>
                <div style={{ color: '#666', marginTop: '4px' }}>
                  {notaryData.email || 'N/A'}
                </div>
              </div>
              
              <div>
                <strong>Phone Number:</strong>
                <div style={{ color: '#666', marginTop: '4px' }}>
                  {notaryData.phoneNumber || 'N/A'}
                </div>
              </div>
              
              <div>
                <strong>National ID:</strong>
                <div style={{ color: '#666', marginTop: '4px' }}>
                  {notaryData.nationalId || 'N/A'}
                </div>
              </div>
              
              <div>
                <strong>Date of Birth:</strong>
                <div style={{ color: '#666', marginTop: '4px' }}>
                  {notaryData.dateOfBirth || 'N/A'}
                </div>
              </div>
              
              <div>
                <strong>Gender:</strong>
                <div style={{ color: '#666', marginTop: '4px' }}>
                  {notaryData.gender || 'N/A'}
                </div>
              </div>
              
              <div>
                <strong>Status:</strong>
                <div style={{ 
                  color: notaryData.status === 'approved' ? 'green' : 
                        notaryData.status === 'rejected' ? 'red' :
                        notaryData.status === 'pending_review' ? 'orange' : '#666',
                  marginTop: '4px',
                  fontWeight: 'bold'
                }}>
                  {notaryData.status?.replace('_', ' ').toUpperCase() || 'N/A'}
                </div>
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div style={{ marginBottom: '32px' }}>
            <h5 style={{ 
              color: '#0D47A1', 
              borderBottom: '2px solid #0D47A1',
              paddingBottom: '8px',
              marginBottom: '16px'
            }}>
              Address Information
            </h5>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '16px'
            }}>
              <div>
                <strong>Residence:</strong>
                <div style={{ color: '#666', marginTop: '4px' }}>
                  {[notaryData.resProvince, notaryData.resDistrict, notaryData.resSector, notaryData.resCell, notaryData.resVillage]
                    .filter(Boolean).join(', ') || 'N/A'}
                </div>
              </div>
              
              <div>
                <strong>Office Location:</strong>
                <div style={{ color: '#666', marginTop: '4px' }}>
                  {[notaryData.officeProvince, notaryData.officeDistrict, notaryData.officeSector, notaryData.officeVillage]
                    .filter(Boolean).join(', ') || 'N/A'}
                </div>
              </div>
            </div>
          </div>

          {/* Application Details */}
          <div style={{ marginBottom: '32px' }}>
            <h5 style={{ 
              color: '#0D47A1', 
              borderBottom: '2px solid #0D47A1',
              paddingBottom: '8px',
              marginBottom: '16px'
            }}>
              Application Details
            </h5>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '16px'
            }}>
              <div>
                <strong>Application ID:</strong>
                <div style={{ color: '#666', marginTop: '4px' }}>
                  {notaryData.applicationId || 'N/A'}
                </div>
              </div>
              
              <div>
                <strong>Created Date:</strong>
                <div style={{ color: '#666', marginTop: '4px' }}>
                  {notaryData.createdAt ? new Date(notaryData.createdAt).toLocaleDateString() : 'N/A'}
                </div>
              </div>
              
              <div>
                <strong>Updated Date:</strong>
                <div style={{ color: '#666', marginTop: '4px' }}>
                  {notaryData.updatedAt ? new Date(notaryData.updatedAt).toLocaleDateString() : 'N/A'}
                </div>
              </div>
              
              <div>
                <strong>Current Step:</strong>
                <div style={{ color: '#666', marginTop: '4px' }}>
                  {notaryData.currentStep?.stepName || 'N/A'}
                </div>
              </div>
              
              <div>
                <strong>Review Notes:</strong>
                <div style={{ color: '#666', marginTop: '4px' }}>
                  {notaryData.reviewNotes || 'No notes'}
                </div>
              </div>
              
              <div>
                <strong>Current Step Order:</strong>
                <div style={{ color: '#666', marginTop: '4px' }}>
                  {notaryData.currentStepOrder || 'N/A'}
                </div>
              </div>
            </div>
          </div>

          {/* Applicant Information */}
          {notaryData.applicant && (
            <div style={{ marginBottom: '32px' }}>
              <h5 style={{ 
                color: '#0D47A1', 
                borderBottom: '2px solid #0D47A1',
                paddingBottom: '8px',
                marginBottom: '16px'
              }}>
                Applicant Account Details
              </h5>
              
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '16px'
              }}>
                <div>
                  <strong>Username:</strong>
                  <div style={{ color: '#666', marginTop: '4px' }}>
                    {notaryData.applicant.username || 'N/A'}
                  </div>
                </div>
                
                <div>
                  <strong>User ID:</strong>
                  <div style={{ color: '#666', marginTop: '4px' }}>
                    {notaryData.applicant.userId || 'N/A'}
                  </div>
                </div>
                
                <div>
                  <strong>Account Status:</strong>
                  <div style={{ color: '#666', marginTop: '4px' }}>
                    {notaryData.applicant.status || 'N/A'}
                  </div>
                </div>
                
                <div>
                  <strong>User Type:</strong>
                  <div style={{ color: '#666', marginTop: '4px' }}>
                    {notaryData.applicant.userType || 'N/A'}
                  </div>
                </div>
                
                <div>
                  <strong>Role:</strong>
                  <div style={{ color: '#666', marginTop: '4px' }}>
                    {notaryData.applicant.role?.name || 'N/A'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Raw Data (for debugging) */}
          <div>
            <h5 style={{ 
              color: '#0D47A1', 
              borderBottom: '2px solid #0D47A1',
              paddingBottom: '8px',
              marginBottom: '16px'
            }}>
              Raw API Response (Debug)
            </h5>
            
            <div style={{
              background: '#f8f9fa',
              border: '1px solid #e9ecef',
              borderRadius: '4px',
              padding: '16px',
              overflow: 'auto',
              maxHeight: '400px'
            }}>
              <pre style={{ 
                margin: 0, 
                fontSize: '12px',
                lineHeight: '1.4'
              }}>
                {JSON.stringify(notaryData, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
};

export default NotaryDetail; 