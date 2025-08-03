import React, { useEffect, useState } from "react";
import { Panel, Table, Button, Message, Loader } from "rsuite";
import { fetchNotaryWorkflows } from "@/api/notaries";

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
  steps?: WorkflowStep[];
  [key: string]: any;
}

const { Column, HeaderCell, Cell } = Table;

const NotaryWorkflows: React.FC = () => {
  const [workflows, setWorkflows] = useState<WorkflowStep[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        console.log("🔍 Fetching notary workflows...");
        const response = await fetchNotaryWorkflows();
        
        console.log("✅ Workflows API Response:", response);
        
        // Handle different response structures
        if (Array.isArray(response)) {
          setWorkflows(response);
        } else if (response && response.steps && Array.isArray(response.steps)) {
          setWorkflows(response.steps);
        } else if (response) {
          // If it's an object, try to extract workflow steps or convert to array
          const workflowArray = Object.values(response).filter(item => 
            typeof item === 'object' && item !== null
          );
          setWorkflows(workflowArray as WorkflowStep[]);
        } else {
          setWorkflows([]);
        }
        
      } catch (err: any) {
        console.error("❌ Error fetching workflows:", err);
        setError(err.message || "Failed to fetch workflow data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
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

  const getStepTypeColor = (stepType: string) => {
    switch (stepType?.toLowerCase()) {
      case 'initial':
        return '#1976d2';
      case 'review':
        return '#f57c00';
      case 'final_confirmation':
        return '#388e3c';
      case 'approval':
        return '#2e7d32';
      case 'rejection':
        return '#d32f2f';
      default:
        return '#666';
    }
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '400px' 
      }}>
        <Loader size="lg" content="Loading workflows..." />
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '24px' }}>
        <Message type="error" showIcon>
          <strong>Error:</strong> {error}
        </Message>
      </div>
    );
  }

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
              📋 Notary Application Workflows
            </h1>
            <p style={{ 
              margin: '8px 0 0 0', 
              fontSize: '16px',
              opacity: 0.9
            }}>
              Manage and monitor workflow configurations for notary applications
            </p>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.2)',
            borderRadius: '12px',
            padding: '16px',
            textAlign: 'center',
            backdropFilter: 'blur(10px)'
          }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
              {workflows.length}
            </div>
            <div style={{ fontSize: '14px', opacity: 0.9 }}>
              Total Steps
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Main Content */}
      <Panel 
        bordered 
        header={
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
            padding: '16px',
            borderRadius: '12px 12px 0 0',
            borderBottom: '3px solid #0D47A1'
          }}>
            <div>
              <h3 style={{ 
                margin: 0, 
                color: '#0D47A1',
                fontSize: '20px',
                fontWeight: 'bold'
              }}>
                🔄 Workflow Steps Configuration
              </h3>
              <p style={{ 
                margin: '4px 0 0 0', 
                color: '#666',
                fontSize: '14px'
              }}>
                View and manage the complete workflow process
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{
                background: workflows.length > 0 ? '#d4edda' : '#f8d7da',
                color: workflows.length > 0 ? '#155724' : '#721c24',
                padding: '8px 16px',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: 'bold'
              }}>
                {workflows.length > 0 ? '✅ Active' : '⚠️ No Data'}
              </div>
              <Button 
                appearance="primary" 
                size="sm"
                onClick={() => window.location.reload()}
                style={{
                  background: '#0D47A1',
                  borderColor: '#0D47A1',
                  borderRadius: '8px'
                }}
              >
                🔄 Refresh
              </Button>
            </div>
          </div>
        }
        style={{ 
          background: '#fff',
          borderRadius: '16px',
          boxShadow: '0 12px 40px rgba(0,0,0,0.1)',
          border: 'none',
          overflow: 'hidden'
        }}
      >
        {workflows.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            padding: '60px',
            background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
            borderRadius: '12px',
            margin: '20px'
          }}>
            <div style={{ 
              fontSize: '64px', 
              marginBottom: '16px',
              opacity: 0.6
            }}>
              📋
            </div>
            <h4 style={{ 
              color: '#495057',
              marginBottom: '8px',
              fontSize: '20px'
            }}>
              No Workflow Steps Found
            </h4>
            <p style={{ 
              color: '#6c757d',
              fontSize: '16px',
              maxWidth: '400px',
              margin: '0 auto',
              lineHeight: '1.5'
            }}>
              There are currently no workflow configurations available. 
              The system will automatically load workflows when they become available.
            </p>
            <Button 
              appearance="primary" 
              onClick={() => window.location.reload()}
              style={{
                marginTop: '24px',
                background: '#0D47A1',
                borderColor: '#0D47A1',
                borderRadius: '8px',
                padding: '12px 24px'
              }}
            >
              🔄 Refresh Data
            </Button>
          </div>
        ) : (
          <div style={{ padding: '20px' }}>
            <Table
              data={workflows}
              autoHeight
              bordered
              cellBordered
              style={{ 
                marginTop: '0px',
                borderRadius: '12px',
                overflow: 'hidden',
                border: '1px solid #e9ecef'
              }}
            >
            <Column width={80} align="center" fixed>
              <HeaderCell style={{ background: '#f8f9fa', fontWeight: 'bold' }}>
                Order
              </HeaderCell>
              <Cell dataKey="stepOrder" />
            </Column>

            <Column width={200} resizable>
              <HeaderCell style={{ background: '#f8f9fa', fontWeight: 'bold' }}>
                Step Name
              </HeaderCell>
              <Cell dataKey="stepName" />
            </Column>

            <Column width={150} resizable>
              <HeaderCell style={{ background: '#f8f9fa', fontWeight: 'bold' }}>
                Step Type
              </HeaderCell>
              <Cell>
                {(rowData: WorkflowStep) => (
                  <span style={{ 
                    color: getStepTypeColor(rowData.stepType),
                    fontWeight: 'bold',
                    textTransform: 'capitalize'
                  }}>
                    {rowData.stepType?.replace('_', ' ') || 'N/A'}
                  </span>
                )}
              </Cell>
            </Column>

            <Column width={300} resizable>
              <HeaderCell style={{ background: '#f8f9fa', fontWeight: 'bold' }}>
                Description
              </HeaderCell>
              <Cell dataKey="description" />
            </Column>

            <Column width={200} resizable>
              <HeaderCell style={{ background: '#f8f9fa', fontWeight: 'bold' }}>
                Assigned Role
              </HeaderCell>
              <Cell>
                {(rowData: WorkflowStep) => rowData.role?.name || 'N/A'}
              </Cell>
            </Column>

            <Column width={120} align="center">
              <HeaderCell style={{ background: '#f8f9fa', fontWeight: 'bold' }}>
                Can Request
              </HeaderCell>
              <Cell>
                {(rowData: WorkflowStep) => (
                  <span style={{ 
                    color: rowData.canRequestAction ? 'green' : 'red',
                    fontWeight: 'bold'
                  }}>
                    {rowData.canRequestAction ? '✓ Yes' : '✗ No'}
                  </span>
                )}
              </Cell>
            </Column>

            <Column width={120} align="center">
              <HeaderCell style={{ background: '#f8f9fa', fontWeight: 'bold' }}>
                Can Reject
              </HeaderCell>
              <Cell>
                {(rowData: WorkflowStep) => (
                  <span style={{ 
                    color: rowData.canReject ? 'green' : 'red',
                    fontWeight: 'bold'
                  }}>
                    {rowData.canReject ? '✓ Yes' : '✗ No'}
                  </span>
                )}
              </Cell>
            </Column>

            <Column width={150} resizable>
              <HeaderCell style={{ background: '#f8f9fa', fontWeight: 'bold' }}>
                Created Date
              </HeaderCell>
              <Cell>
                {(rowData: WorkflowStep) => formatDate(rowData.createdAt)}
              </Cell>
            </Column>

            <Column width={150} resizable>
              <HeaderCell style={{ background: '#f8f9fa', fontWeight: 'bold' }}>
                Updated Date
              </HeaderCell>
              <Cell>
                {(rowData: WorkflowStep) => formatDate(rowData.updatedAt)}
              </Cell>
            </Column>

            <Column width={120} align="center">
              <HeaderCell style={{ background: '#f8f9fa', fontWeight: 'bold' }}>
                System Step
              </HeaderCell>
              <Cell>
                {(rowData: WorkflowStep) => (
                  <span style={{ 
                    color: rowData.role?.isSystem ? '#1976d2' : '#666',
                    fontWeight: 'bold'
                  }}>
                    {rowData.role?.isSystem ? '✓ Yes' : '✗ No'}
                  </span>
                )}
              </Cell>
            </Column>

            <Column width={120} align="center">
              <HeaderCell style={{ background: '#f8f9fa', fontWeight: 'bold' }}>
                Active
              </HeaderCell>
              <Cell>
                {(rowData: WorkflowStep) => (
                  <span style={{ 
                    color: rowData.role?.isActive ? 'green' : 'red',
                    fontWeight: 'bold'
                  }}>
                    {rowData.role?.isActive ? '✓ Yes' : '✗ No'}
                  </span>
                )}
              </Cell>
            </Column>
          </Table>
          </div>
        )}

        {/* Enhanced Summary Statistics */}
        {workflows.length > 0 && (
          <div style={{ 
            marginTop: '24px',
            padding: '24px',
            background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
            borderRadius: '16px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
            border: '1px solid #dee2e6'
          }}>
            <h4 style={{
              color: '#0D47A1',
              marginBottom: '20px',
              fontSize: '18px',
              fontWeight: 'bold',
              textAlign: 'center'
            }}>
              📊 Workflow Statistics Overview
            </h4>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '20px'
            }}>
            <div style={{
              background: 'linear-gradient(135deg, #0D47A1 0%, #0fa8e8 100%)',
              padding: '20px',
              borderRadius: '12px',
              textAlign: 'center',
              color: 'white',
              boxShadow: '0 4px 16px rgba(8, 142, 206, 0.3)'
            }}>
              <div style={{ fontSize: '12px', opacity: 0.9, marginBottom: '8px' }}>📋</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '4px' }}>
                {workflows.length}
              </div>
              <div style={{ fontSize: '14px', opacity: 0.9 }}>
                Total Steps
              </div>
            </div>
            
            <div style={{
              background: 'linear-gradient(135deg, #28a745 0%, #34ce57 100%)',
              padding: '20px',
              borderRadius: '12px',
              textAlign: 'center',
              color: 'white',
              boxShadow: '0 4px 16px rgba(40, 167, 69, 0.3)'
            }}>
              <div style={{ fontSize: '12px', opacity: 0.9, marginBottom: '8px' }}>✅</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '4px' }}>
                {workflows.filter(w => w.canRequestAction).length}
              </div>
              <div style={{ fontSize: '14px', opacity: 0.9 }}>
                Request Actions
              </div>
            </div>
            
            <div style={{
              background: 'linear-gradient(135deg, #dc3545 0%, #e85563 100%)',
              padding: '20px',
              borderRadius: '12px',
              textAlign: 'center',
              color: 'white',
              boxShadow: '0 4px 16px rgba(220, 53, 69, 0.3)'
            }}>
              <div style={{ fontSize: '12px', opacity: 0.9, marginBottom: '8px' }}>❌</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '4px' }}>
                {workflows.filter(w => w.canReject).length}
              </div>
              <div style={{ fontSize: '14px', opacity: 0.9 }}>
                Reject Options
              </div>
            </div>
            
            <div style={{
              background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
              padding: '20px',
              borderRadius: '12px',
              textAlign: 'center',
              color: 'white',
              boxShadow: '0 4px 16px rgba(25, 118, 210, 0.3)'
            }}>
              <div style={{ fontSize: '12px', opacity: 0.9, marginBottom: '8px' }}>⚙️</div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '4px' }}>
                {workflows.filter(w => w.role?.isSystem).length}
              </div>
              <div style={{ fontSize: '14px', opacity: 0.9 }}>
                System Steps
              </div>
            </div>
          </div>
        )}
      </Panel>
    </div>
  );
};

export default NotaryWorkflows; 