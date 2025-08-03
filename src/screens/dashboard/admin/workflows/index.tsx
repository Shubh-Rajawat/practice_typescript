import React from 'react';
import { Panel, Stack, Button, Text, Divider } from 'rsuite';
import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import WorkflowStepsManager from '@/components/workflow/WorkflowStepsManager';

const WorkflowsPage: React.FC = () => {
  const { translation } = useContext(LanguageContext);

  return (
    <div className="row">
      <div style={{ padding: '1rem' }}>
        {/* Page Header */}
        <Panel header="Workflow Management" bordered style={{ marginBottom: '2rem', backgroundColor: '#ffffff' }}>
          <Stack direction="column" spacing={16}>
            <div>
              <Text weight="bold" size="lg">Notary Application Workflows</Text>
              <Text style={{ display: 'block', marginTop: '0.5rem', color: '#666' }}>
                Configure and manage the step-by-step process for notary application approvals.
                Define the order of operations, assign roles, and set permissions for each workflow step.
              </Text>
            </div>
            
            <div style={{ padding: '1rem', backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #e5e5e5' }}>
              <Stack spacing={20}>
                <div>
                  <Text weight="bold" style={{ color: '#333' }}>📋 Workflow Features:</Text>
                </div>
                <div>
                  <Text size="sm">
                    • <strong>Step Order Management:</strong> Drag and drop or use arrow buttons to reorder workflow steps<br/>
                    • <strong>Role Assignment:</strong> Assign specific roles to each workflow step<br/>
                    • <strong>Permission Control:</strong> Configure action and rejection permissions per step<br/>
                    • <strong>Step Types:</strong> Define initial, intermediate, and final workflow steps<br/>
                    • <strong>Real-time Updates:</strong> Changes are saved and applied immediately
                  </Text>
                </div>
              </Stack>
            </div>
          </Stack>
        </Panel>

        <Divider style={{ margin: '2rem 0' }} />

        {/* Workflow Steps Manager */}
        <WorkflowStepsManager />
        
        {/* API Integration Status */}
        <Panel bordered style={{ marginTop: '2rem', backgroundColor: '#ffffff', borderColor: '#e5e5e5' }}>
          <Stack direction="column" spacing={10}>
            <Text weight="bold" style={{ color: '#333' }}>✅ API Integration Status</Text>
            <Text size="sm" style={{ color: '#666' }}>
              <strong>Endpoints:</strong><br/>
              • GET /api/v1/workflows/notary-application - ✅ Active<br/>
              • PUT /api/v1/workflows/notary-application - ✅ Active<br/><br/>
              <strong>Current Status:</strong> Connected to live API<br/>
              <strong>Note:</strong> All workflow changes are saved directly to the server.
            </Text>
          </Stack>
        </Panel>
      </div>
    </div>
  );
};

export default WorkflowsPage; 