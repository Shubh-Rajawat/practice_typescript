import React, { useEffect, useState } from "react";
import { Panel, Table, Button, Message, Loader } from "rsuite";
import { fetchNotaryWorkflows } from "@/api/notaries";
import { getStorage, checkStorageHealth, clearStorageAndRedirectToLogin } from "@/utils/storage";
import { isTokenExpired } from "@/utils/common/isTokenExpired";

interface WorkflowStep {
  id: number;
  stepId: string;
  stepOrder: number;
  stepName: string;
  stepType: string;
  description: string;
  canRequestAction: boolean;
  canReject: boolean;
  createdAt: string;
  updatedAt: string;
  role: {
    id: number;
    roleId: string;
    name: string;
    description: string;
    roleType: string;
    isSystem: boolean;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
  };
}

interface WorkflowData {
  id: number;
  workflowId: string;
  name: string;
  description: string;
  type: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  steps: WorkflowStep[];
}

const { Column, HeaderCell, Cell } = Table;

const NotaryWorkflows: React.FC = () => {
  const [workflowData, setWorkflowData] = useState<WorkflowData | null>(null);
  const [workflows, setWorkflows] = useState<WorkflowStep[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [debugInfo, setDebugInfo] = useState<any>(null);

  // Token debugging and health check
  useEffect(() => {
    const performHealthCheck = async () => {
      try {
        console.log("🔍 Performing storage and token health check...");
        
        const storage = await getStorage();
        const isHealthy = await checkStorageHealth();
        
        const debug = {
          storageExists: !!storage,
          hasAccessToken: !!storage?.accessToken,
          tokenLength: storage?.accessToken?.length || 0,
          tokenParts: storage?.accessToken?.split('.').length || 0,
          tokenExpired: storage?.accessToken ? isTokenExpired(storage.accessToken) : null,
          storageHealthy: isHealthy,
          userInfo: storage?.user ? {
            email: storage.user.email,
            role: storage.user.role,
            userId: storage.user.userId || storage.user._id
          } : null,
          timestamp: new Date().toISOString()
        };
        
        console.log("🔍 Debug Info:", debug);
        setDebugInfo(debug);
        
        // Only show error if there's corrupted data, not missing data
        if (!isHealthy && storage?.accessToken && storage.accessToken.length > 0) {
          console.warn("⚠️ Storage health check failed - token may be corrupted");
          setError("Token validation failed. Please check console for details.");
        }
        
      } catch (error) {
        console.error("❌ Health check failed:", error);
        setDebugInfo({ error: error instanceof Error ? error.message : "Unknown error" });
      }
    };

    performHealthCheck();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        console.log("🔍 Fetching notary workflows...");
        console.log("🔧 Environment check:", {
          nodeEnv: process.env.VITE_NODE_ENV,
          apiKey: process.env.VITE_API_KEY ? "Present" : "Missing",
          apiSecret: process.env.VITE_API_SECRET_KEY ? "Present" : "Missing"
        });
        
        const response = await fetchNotaryWorkflows();
        
        console.log("✅ Workflows API Response:", response);
        
        // Handle the new API response structure
        if (response && response.steps && Array.isArray(response.steps)) {
          setWorkflowData(response);
          // Sort steps by stepOrder
          const sortedSteps = response.steps.sort((a: WorkflowStep, b: WorkflowStep) => a.stepOrder - b.stepOrder);
          setWorkflows(sortedSteps);
          console.log("📊 Set workflows from response.steps:", sortedSteps.length);
        } else if (Array.isArray(response)) {
          // Fallback for array response
          const sortedSteps = response.sort((a: WorkflowStep, b: WorkflowStep) => a.stepOrder - b.stepOrder);
          setWorkflows(sortedSteps);
          console.log("📊 Set workflows from array:", sortedSteps.length);
        } else {
          console.warn("⚠️ Unexpected response format:", response);
          setWorkflows([]);
        }
        
      } catch (err) {
        console.error("❌ Error fetching workflows:", err);
        console.error("❌ Error details:", {
          message: err instanceof Error ? err.message : "Unknown error",
          name: err instanceof Error ? err.name : "Unknown",
          stack: err instanceof Error ? err.stack : "No stack trace"
        });
        
        // Check if it's a token-related error
        const errorMessage = err instanceof Error ? err.message : "Unknown error";
        if (errorMessage.includes("token") || errorMessage.includes("Token") || errorMessage.includes("JWT")) {
          setError(`Authentication error: ${errorMessage}. Click "Clear Storage" if issue persists.`);
        } else {
          setError(err instanceof Error ? err.message : "Failed to load workflows. Please check API configuration.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Calculate statistics
  const stats = {
    total: workflows.length,
    canRequest: workflows.filter(w => w.canRequestAction).length,
    canReject: workflows.filter(w => w.canReject).length,
    systemSteps: workflows.filter(w => w.role?.isSystem).length
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleClearStorage = async () => {
    if (window.confirm("This will clear all stored data and redirect to login. Continue?")) {
      await clearStorageAndRedirectToLogin();
    }
  };

  // Group steps by stepOrder for better visualization
  const groupedSteps = workflows.reduce((acc, step) => {
    const order = step.stepOrder;
    if (!acc[order]) {
      acc[order] = [];
    }
    acc[order].push(step);
    return acc;
  }, {} as Record<number, WorkflowStep[]>);

  const stepOrders = Object.keys(groupedSteps).map(Number).sort((a, b) => a - b);

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0D47A1 0%, #0056b3 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ textAlign: 'center', color: 'white' }}>
          <Loader size="lg" />
          <div style={{ marginTop: '16px', fontSize: '18px' }}>Loading workflows...</div>
          {debugInfo && (
            <div style={{ 
              marginTop: '16px', 
              fontSize: '12px', 
              background: 'rgba(0,0,0,0.3)', 
              padding: '8px', 
              borderRadius: '4px',
              textAlign: 'left'
            }}>
              <div>Debug Info:</div>
              <div>Storage: {debugInfo.storageExists ? "✅" : "❌"}</div>
              <div>Token: {debugInfo.hasAccessToken ? "✅" : "❌"} ({debugInfo.tokenParts}/3 parts)</div>
              <div>Healthy: {debugInfo.storageHealthy ? "✅" : "❌"}</div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0D47A1 0%, #0056b3 100%)'
    }}>
      {/* Header Section */}
      <div style={{ 
        background: 'linear-gradient(135deg, rgba(8, 142, 206, 0.95), rgba(0, 86, 179, 0.95))',
        padding: '40px 32px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            padding: '32px',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <div>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'white', marginBottom: '8px' }}>
                📋 {workflowData?.name || 'Notary Application Workflows'}
              </div>
              <div style={{ fontSize: '16px', color: 'rgba(255, 255, 255, 0.9)', marginBottom: '24px' }}>
                {workflowData?.description || 'Manage and monitor notary application workflow processes'}
              </div>

              {/* Debug Information Panel - Only show when there's an actual error */}
              {debugInfo && debugInfo.error && (
                <div style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  padding: '16px',
                  marginBottom: '24px',
                  fontSize: '12px',
                  fontFamily: 'monospace'
                }}>
                  <div style={{ color: 'white', marginBottom: '8px', fontWeight: 'bold' }}>🔍 Debug Information:</div>
                  <div style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                    Storage: {debugInfo.storageExists ? "✅ Present" : "❌ Missing"} | 
                    Token: {debugInfo.hasAccessToken ? "✅ Present" : "❌ Missing"} | 
                    Parts: {debugInfo.tokenParts}/3 | 
                    Expired: {debugInfo.tokenExpired ? "❌ Yes" : "✅ No"} | 
                    Healthy: {debugInfo.storageHealthy ? "✅ Yes" : "❌ No"}
                  </div>
                  {!debugInfo.storageHealthy && (
                    <Button 
                      size="xs" 
                      color="red" 
                      appearance="primary"
                      style={{ marginTop: '8px' }}
                      onClick={handleClearStorage}
                    >
                      Clear Storage & Restart
                    </Button>
                  )}
                </div>
              )}

              {/* Statistics Cards */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '16px',
                marginTop: '24px'
              }}>
                <div style={{
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1))',
                  borderRadius: '16px',
                  padding: '20px',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)'
                }}>
                  <div style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.8)', marginBottom: '8px' }}>📋</div>
                  <div style={{ fontSize: '28px', fontWeight: 'bold', color: 'white', marginBottom: '4px' }}>
                    {stats.total}
                  </div>
                  <div style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.9)' }}>
                    Total Steps
                  </div>
                </div>

                <div style={{
                  background: 'linear-gradient(135deg, rgba(40, 167, 69, 0.3), rgba(40, 167, 69, 0.1))',
                  borderRadius: '16px',
                  padding: '20px',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(40, 167, 69, 0.3)'
                }}>
                  <div style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.8)', marginBottom: '8px' }}>✅</div>
                  <div style={{ fontSize: '28px', fontWeight: 'bold', color: 'white', marginBottom: '4px' }}>
                    {stats.canRequest}
                  </div>
                  <div style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.9)' }}>
                    Can Request
                  </div>
                </div>

                <div style={{
                  background: 'linear-gradient(135deg, rgba(220, 53, 69, 0.3), rgba(220, 53, 69, 0.1))',
                  borderRadius: '16px',
                  padding: '20px',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(220, 53, 69, 0.3)'
                }}>
                  <div style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.8)', marginBottom: '8px' }}>❌</div>
                  <div style={{ fontSize: '28px', fontWeight: 'bold', color: 'white', marginBottom: '4px' }}>
                    {stats.canReject}
                  </div>
                  <div style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.9)' }}>
                    Can Reject
                  </div>
                </div>

                <div style={{
                  background: 'linear-gradient(135deg, rgba(255, 193, 7, 0.3), rgba(255, 193, 7, 0.1))',
                  borderRadius: '16px',
                  padding: '20px',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 193, 7, 0.3)'
                }}>
                  <div style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.8)', marginBottom: '8px' }}>⚙️</div>
                  <div style={{ fontSize: '28px', fontWeight: 'bold', color: 'white', marginBottom: '4px' }}>
                    {stats.systemSteps}
                  </div>
                  <div style={{ fontSize: '14px', color: 'rgba(255, 255, 255, 0.9)' }}>
                    System Steps
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div style={{ padding: '32px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {error && (
            <Message type="error" style={{ marginBottom: '20px' }}>
              {error}
              {error.includes("Authentication error") && (
                <Button 
                  size="sm" 
                  color="red" 
                  appearance="primary"
                  style={{ marginLeft: '10px' }}
                  onClick={handleClearStorage}
                >
                  Clear Storage
                </Button>
              )}
            </Message>
          )}

          {workflows.length === 0 ? (
            <Panel style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '12px'
            }}>
              <div style={{
                textAlign: 'center',
                padding: '60px 20px',
                color: 'rgba(255, 255, 255, 0.8)'
              }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📋</div>
                <h3 style={{ margin: '0 0 8px 0', color: 'white' }}>No Workflows Found</h3>
                <p style={{ margin: 0, fontSize: '14px' }}>
                  No workflow steps are currently configured for notary applications.
                </p>
              </div>
            </Panel>
          ) : (
            <>
              {/* Workflow Timeline View */}
              <Panel 
                header={
                  <div style={{ 
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
                    margin: '-16px -20px 16px -20px',
                    padding: '20px',
                    borderTopLeftRadius: '6px',
                    borderTopRightRadius: '6px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                  }}>
                    <h3 style={{ margin: 0, color: 'white', fontSize: '20px', fontWeight: '600' }}>
                      🔄 Workflow Steps Timeline ({workflows.length} steps)
                    </h3>
                  </div>
                }
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '12px',
                  marginBottom: '32px'
                }}
              >
                <div style={{ padding: '20px' }}>
                  {stepOrders.map((order, index) => (
                    <div key={order} style={{ position: 'relative', marginBottom: index < stepOrders.length - 1 ? '40px' : '0' }}>
                      {/* Step Order Header */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: '20px'
                      }}>
                        <div style={{
                          background: 'linear-gradient(135deg, #0D47A1, #0056b3)',
                          color: 'white',
                          borderRadius: '50%',
                          width: '48px',
                          height: '48px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '18px',
                          fontWeight: 'bold',
                          marginRight: '16px',
                          boxShadow: '0 4px 12px rgba(8, 142, 206, 0.3)'
                        }}>
                          {order}
                        </div>
                        <div>
                          <div style={{ color: 'white', fontSize: '18px', fontWeight: '600' }}>
                            Step {order}
                          </div>
                          <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '14px' }}>
                            {groupedSteps[order].length} process{groupedSteps[order].length > 1 ? 'es' : ''}
                          </div>
                        </div>
                      </div>

                      {/* Steps in this order */}
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                        gap: '16px',
                        marginLeft: '64px'
                      }}>
                        {groupedSteps[order].map((step) => (
                          <div key={step.id} style={{
                            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
                            borderRadius: '12px',
                            padding: '20px',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            backdropFilter: 'blur(10px)'
                          }}>
                            <div style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'flex-start',
                              marginBottom: '12px'
                            }}>
                              <div style={{
                                color: 'white',
                                fontSize: '16px',
                                fontWeight: '600',
                                lineHeight: '1.3'
                              }}>
                                {step.stepName}
                              </div>
                              <div style={{
                                background: step.stepType === 'initial' ? 'rgba(40, 167, 69, 0.2)' :
                                          step.stepType === 'final_confirmation' ? 'rgba(220, 53, 69, 0.2)' :
                                          step.stepType === 'legal_document_review' ? 'rgba(255, 193, 7, 0.2)' :
                                          'rgba(108, 117, 125, 0.2)',
                                color: step.stepType === 'initial' ? '#28a745' :
                                       step.stepType === 'final_confirmation' ? '#dc3545' :
                                       step.stepType === 'legal_document_review' ? '#fb8500' :
                                       '#6c757d',
                                padding: '4px 8px',
                                borderRadius: '6px',
                                fontSize: '12px',
                                fontWeight: '500',
                                textTransform: 'capitalize',
                                border: `1px solid ${
                                  step.stepType === 'initial' ? 'rgba(40, 167, 69, 0.3)' :
                                  step.stepType === 'final_confirmation' ? 'rgba(220, 53, 69, 0.3)' :
                                  step.stepType === 'legal_document_review' ? 'rgba(255, 193, 7, 0.3)' :
                                  'rgba(108, 117, 125, 0.3)'
                                }`,
                                whiteSpace: 'nowrap'
                              }}>
                                {step.stepType.replace(/_/g, ' ')}
                              </div>
                            </div>

                            <div style={{
                              color: 'rgba(255, 255, 255, 0.8)',
                              fontSize: '14px',
                              marginBottom: '16px',
                              lineHeight: '1.4'
                            }}>
                              {step.description || 'No description provided'}
                            </div>

                            <div style={{
                              display: 'flex',
                              gap: '8px',
                              marginBottom: '12px',
                              flexWrap: 'wrap'
                            }}>
                              <span style={{
                                padding: '4px 8px',
                                borderRadius: '12px',
                                fontSize: '12px',
                                fontWeight: '500',
                                background: step.canRequestAction 
                                  ? 'rgba(40, 167, 69, 0.2)' 
                                  : 'rgba(108, 117, 125, 0.2)',
                                color: step.canRequestAction ? '#28a745' : '#6c757d',
                                border: `1px solid ${step.canRequestAction ? 'rgba(40, 167, 69, 0.3)' : 'rgba(108, 117, 125, 0.3)'}`
                              }}>
                                {step.canRequestAction ? '✅ Can Request' : '❌ No Request'}
                              </span>
                              
                              <span style={{
                                padding: '4px 8px',
                                borderRadius: '12px',
                                fontSize: '12px',
                                fontWeight: '500',
                                background: step.canReject 
                                  ? 'rgba(220, 53, 69, 0.2)' 
                                  : 'rgba(108, 117, 125, 0.2)',
                                color: step.canReject ? '#dc3545' : '#6c757d',
                                border: `1px solid ${step.canReject ? 'rgba(220, 53, 69, 0.3)' : 'rgba(108, 117, 125, 0.3)'}`
                              }}>
                                {step.canReject ? '✅ Can Reject' : '❌ No Reject'}
                              </span>
                            </div>

                            <div style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                              paddingTop: '12px'
                            }}>
                              <div style={{
                                color: 'rgba(255, 255, 255, 0.9)',
                                fontSize: '13px',
                                fontWeight: '500'
                              }}>
                                👤 {step.role?.name || 'N/A'}
                              </div>
                              <div style={{
                                padding: '4px 8px',
                                borderRadius: '12px',
                                fontSize: '12px',
                                fontWeight: '500',
                                background: step.role?.isSystem 
                                  ? 'rgba(255, 193, 7, 0.2)' 
                                  : 'rgba(108, 117, 125, 0.2)',
                                color: step.role?.isSystem ? '#fb8500' : '#6c757d',
                                border: `1px solid ${step.role?.isSystem ? 'rgba(255, 193, 7, 0.3)' : 'rgba(108, 117, 125, 0.3)'}`
                              }}>
                                {step.role?.isSystem ? '⚙️ System' : '👤 Manual'}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Connection line to next step */}
                      {index < stepOrders.length - 1 && (
                        <div style={{
                          position: 'absolute',
                          left: '23px',
                          top: '48px',
                          width: '2px',
                          height: '40px',
                          background: 'linear-gradient(to bottom, rgba(8, 142, 206, 0.5), rgba(8, 142, 206, 0.2))',
                          zIndex: 0
                        }} />
                      )}
                    </div>
                  ))}
                </div>
              </Panel>

              {/* Detailed Table View */}
              <Panel 
                header={
                  <div style={{ 
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
                    margin: '-16px -20px 16px -20px',
                    padding: '20px',
                    borderTopLeftRadius: '6px',
                    borderTopRightRadius: '6px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                  }}>
                    <h3 style={{ margin: 0, color: 'white', fontSize: '20px', fontWeight: '600' }}>
                      📊 Detailed Workflow Table
                    </h3>
                  </div>
                }
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '12px'
                }}
              >
                <div style={{ 
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '8px',
                  overflow: 'hidden'
                }}>
                  <Table
                    data={workflows}
                    height={600}
                    style={{ background: 'transparent' }}
                    headerHeight={50}
                    rowHeight={60}
                  >
                    <Column width={80} align="center" fixed>
                      <HeaderCell style={{ background: 'rgba(8, 142, 206, 0.1)', color: 'white', fontWeight: '600' }}>
                        Order
                      </HeaderCell>
                      <Cell style={{ color: 'white' }} dataKey="stepOrder" />
                    </Column>

                    <Column width={200} flexGrow={1}>
                      <HeaderCell style={{ background: 'rgba(8, 142, 206, 0.1)', color: 'white', fontWeight: '600' }}>
                        Step Name
                      </HeaderCell>
                      <Cell style={{ color: 'white', fontWeight: '500' }} dataKey="stepName" />
                    </Column>

                    <Column width={120}>
                      <HeaderCell style={{ background: 'rgba(8, 142, 206, 0.1)', color: 'white', fontWeight: '600' }}>
                        Type
                      </HeaderCell>
                      <Cell style={{ color: 'rgba(255, 255, 255, 0.8)' }} dataKey="stepType" />
                    </Column>

                    <Column width={250} flexGrow={2}>
                      <HeaderCell style={{ background: 'rgba(8, 142, 206, 0.1)', color: 'white', fontWeight: '600' }}>
                        Description
                      </HeaderCell>
                      <Cell style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                        {(rowData: WorkflowStep) => (
                          <div style={{ 
                            whiteSpace: 'normal', 
                            wordWrap: 'break-word',
                            lineHeight: '1.4',
                            fontSize: '13px'
                          }}>
                            {rowData.description}
                          </div>
                        )}
                      </Cell>
                    </Column>

                    <Column width={180}>
                      <HeaderCell style={{ background: 'rgba(8, 142, 206, 0.1)', color: 'white', fontWeight: '600' }}>
                        Assigned Role
                      </HeaderCell>
                      <Cell style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                        {(rowData: WorkflowStep) => rowData.role?.name || 'N/A'}
                      </Cell>
                    </Column>

                    <Column width={100} align="center">
                      <HeaderCell style={{ background: 'rgba(8, 142, 206, 0.1)', color: 'white', fontWeight: '600' }}>
                        Can Request
                      </HeaderCell>
                      <Cell style={{ color: 'white' }}>
                        {(rowData: WorkflowStep) => (
                          <span style={{
                            padding: '4px 8px',
                            borderRadius: '12px',
                            fontSize: '12px',
                            fontWeight: '500',
                            background: rowData.canRequestAction 
                              ? 'rgba(40, 167, 69, 0.2)' 
                              : 'rgba(108, 117, 125, 0.2)',
                            color: rowData.canRequestAction ? '#28a745' : '#6c757d',
                            border: `1px solid ${rowData.canRequestAction ? 'rgba(40, 167, 69, 0.3)' : 'rgba(108, 117, 125, 0.3)'}`
                          }}>
                            {rowData.canRequestAction ? '✅ Yes' : '❌ No'}
                          </span>
                        )}
                      </Cell>
                    </Column>

                    <Column width={100} align="center">
                      <HeaderCell style={{ background: 'rgba(8, 142, 206, 0.1)', color: 'white', fontWeight: '600' }}>
                        Can Reject
                      </HeaderCell>
                      <Cell style={{ color: 'white' }}>
                        {(rowData: WorkflowStep) => (
                          <span style={{
                            padding: '4px 8px',
                            borderRadius: '12px',
                            fontSize: '12px',
                            fontWeight: '500',
                            background: rowData.canReject 
                              ? 'rgba(220, 53, 69, 0.2)' 
                              : 'rgba(108, 117, 125, 0.2)',
                            color: rowData.canReject ? '#dc3545' : '#6c757d',
                            border: `1px solid ${rowData.canReject ? 'rgba(220, 53, 69, 0.3)' : 'rgba(108, 117, 125, 0.3)'}`
                          }}>
                            {rowData.canReject ? '✅ Yes' : '❌ No'}
                          </span>
                        )}
                      </Cell>
                    </Column>

                    <Column width={150}>
                      <HeaderCell style={{ background: 'rgba(8, 142, 206, 0.1)', color: 'white', fontWeight: '600' }}>
                        Created
                      </HeaderCell>
                      <Cell style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '12px' }}>
                        {(rowData: WorkflowStep) => formatDate(rowData.createdAt)}
                      </Cell>
                    </Column>

                    <Column width={150}>
                      <HeaderCell style={{ background: 'rgba(8, 142, 206, 0.1)', color: 'white', fontWeight: '600' }}>
                        Updated
                      </HeaderCell>
                      <Cell style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '12px' }}>
                        {(rowData: WorkflowStep) => formatDate(rowData.updatedAt)}
                      </Cell>
                    </Column>

                    <Column width={100} align="center">
                      <HeaderCell style={{ background: 'rgba(8, 142, 206, 0.1)', color: 'white', fontWeight: '600' }}>
                        System Step
                      </HeaderCell>
                      <Cell style={{ color: 'white' }}>
                        {(rowData: WorkflowStep) => (
                          <span style={{
                            padding: '4px 8px',
                            borderRadius: '12px',
                            fontSize: '12px',
                            fontWeight: '500',
                            background: rowData.role?.isSystem 
                              ? 'rgba(255, 193, 7, 0.2)' 
                              : 'rgba(108, 117, 125, 0.2)',
                            color: rowData.role?.isSystem ? '#fb8500' : '#6c757d',
                            border: `1px solid ${rowData.role?.isSystem ? 'rgba(255, 193, 7, 0.3)' : 'rgba(108, 117, 125, 0.3)'}`
                          }}>
                            {rowData.role?.isSystem ? '⚙️ Yes' : '👤 No'}
                          </span>
                        )}
                      </Cell>
                    </Column>

                    <Column width={100} align="center">
                      <HeaderCell style={{ background: 'rgba(8, 142, 206, 0.1)', color: 'white', fontWeight: '600' }}>
                        Active
                      </HeaderCell>
                      <Cell style={{ color: 'white' }}>
                        {(rowData: WorkflowStep) => (
                          <span style={{
                            padding: '4px 8px',
                            borderRadius: '12px',
                            fontSize: '12px',
                            fontWeight: '500',
                            background: rowData.role?.isActive 
                              ? 'rgba(40, 167, 69, 0.2)' 
                              : 'rgba(220, 53, 69, 0.2)',
                            color: rowData.role?.isActive ? '#28a745' : '#dc3545',
                            border: `1px solid ${rowData.role?.isActive ? 'rgba(40, 167, 69, 0.3)' : 'rgba(220, 53, 69, 0.3)'}`
                          }}>
                            {rowData.role?.isActive ? '✅ Yes' : '❌ No'}
                          </span>
                        )}
                      </Cell>
                    </Column>
                  </Table>
                </div>
              </Panel>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotaryWorkflows; 