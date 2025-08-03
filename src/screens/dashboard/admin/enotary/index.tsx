import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Panel, Stack, Badge, Loader, Divider } from 'rsuite';
import Button from '@/components/button';
import { useNotaryApplicationWorkflow } from '@/hooks/useWorkflows';
import './styles.css';

const ENotaryAdmin: React.FC = () => {
  const navigate = useNavigate();
  const { workflow, loading, error } = useNotaryApplicationWorkflow();

  const getWorkflowStatus = () => {
    if (loading) return <Loader size="sm" />;
    if (error) return <Badge content="Error" color="red" />;
    if (!workflow) return <Badge content="Not Configured" color="yellow" />;
    return <Badge content={workflow.isActive ? 'Active' : 'Inactive'} color={workflow.isActive ? 'green' : 'red'} />;
  };
 
  return (
    <div className="enotary-admin-container">
      <Panel bordered>
        <div className="enotary-admin-header">
          <h2>E-Notary Administration</h2>
          <p className="text-muted">Manage workflows and notary applications</p>
        </div>

        <div className="enotary-admin-grid">
          {/* Workflow Management Card */}
          <Panel bordered className="feature-card">
            <Stack direction="column" spacing={20}>
              <div className="feature-icon">
                <i className="rs-icon rs-icon-flow" style={{ fontSize: '48px', color: '#3498ff' }}></i>
              </div>
              <div className="feature-content">
                <h3>Workflow Management</h3>
                <p>Configure and manage notary application workflows and approval steps</p>
                <div className="workflow-status">
                  <small>Current Status: {getWorkflowStatus()}</small>
                </div>
                {workflow && (
                  <div className="workflow-info">
                    <small>
                      Active workflow: {workflow.name}
                      <br />
                      Total steps: {workflow.steps.length}
                    </small>
                  </div>
                )}
              </div>
              <Button
                text="Workflow Management"
                appearance="primary"
                size="lg"
                block
                onClick={() => navigate('/dashboard/enotary/workflows')}
                startIcon="account_tree"
              />
            </Stack>
          </Panel>

          {/* Notary Applications Card */}
          <Panel bordered className="feature-card">
            <Stack direction="column" spacing={20}>
              <div className="feature-icon">
                <i className="rs-icon rs-icon-peoples" style={{ fontSize: '48px', color: '#00b5ad' }}></i>
              </div>
              <div className="feature-content">
                <h3>Notary Applications</h3>
                <p>Review and process notary applications and manage approvals</p>
                <div className="application-stats">
                  <Stack direction="row" spacing={10} alignItems="center"> 
                    <Badge content="New" color="red">{workflow ? workflow.totalApplications : 0}</Badge>
                    <Badge content="In Review" color="yellow">{workflow ? workflow.pendingApplications : 0}</Badge>
                    <Badge content="Approved" color="green">{workflow ? workflow.approvedApplications : 0}</Badge>
                  </Stack>
                </div>
              </div>
              <Button
                text="Manage Applications"
                appearance="primary"
                color="cyan"
                size="lg"
                block
                onClick={() => navigate('/dashboard/enotary/notary_applications')}
                startIcon="description"
              />
            </Stack>
          </Panel>
        </div>

        <Divider />

        <div className="quick-actions">
          <h4>Quick Actions</h4>
          <Stack spacing={10} wrap>
            <Button
              text="System Settings"
              appearance="ghost"
              onClick={() => navigate('/dashboard/settings')}
              startIcon="settings"
            />
          </Stack>
        </div>
      </Panel>
    </div>
  );
};

export default ENotaryAdmin; 