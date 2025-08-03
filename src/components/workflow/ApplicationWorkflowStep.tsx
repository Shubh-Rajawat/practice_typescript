import React, { useState, useEffect, useContext } from 'react';
import { SelectPicker, Button, Panel, Tag, Timeline, Modal, Loader, Steps } from 'rsuite';
import { LanguageContext } from '@/context/LanguageContext';
import { useNotaryApplicationWorkflow } from '@/hooks/useWorkflows';
import Icon from '@/components/icon';
import toastMessage from '@/utils/common/toastMessage';

interface ApplicationWorkflowStepProps {
  application: any;
  onStepChange?: (applicationId: string, newStep: any) => void;
  onClose?: () => void;
}

interface WorkflowStepHistory {
  stepName: string;
  stepType: string;
  roleName: string;
  timestamp: string;
  comment?: string;
  changedBy?: string;
}

const ApplicationWorkflowStep: React.FC<ApplicationWorkflowStepProps> = ({
  application,
  onStepChange,
  onClose
}) => {
  const { translation } = useContext(LanguageContext);
  const { workflow, loading } = useNotaryApplicationWorkflow();
  
  const [selectedStepId, setSelectedStepId] = useState<string>('');
  const [comment, setComment] = useState<string>('');
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const [stepHistory, setStepHistory] = useState<WorkflowStepHistory[]>([]);

  // Current step from application data
  const [currentStepOrder, setCurrentStepOrder] = useState<number>(
    application?.workflow?.currentStepOrder || 0
  );

  useEffect(() => {
    // Initialize with real workflow history from application data
    if (application?.workflow?.stepHistory) {
      setStepHistory(application.workflow.stepHistory);
    } else {
      // Fallback to mock data if no workflow history exists
      setStepHistory([
        {
          stepName: "Application Submitted",
          stepType: "initial",
          roleName: "Applicant",
          timestamp: new Date(application?.applicationDate || Date.now()).toISOString(),
          comment: "Application submitted for review",
          changedBy: `${application?.firstName} ${application?.lastName}`
        }
      ]);
    }
    
    // Set current step order from application workflow data
    if (application?.workflow?.currentStepOrder !== undefined) {
      setCurrentStepOrder(application.workflow.currentStepOrder);
    }
  }, [application]);

  const getCurrentStep = () => {
    if (!workflow?.steps) return null;
    return workflow.steps.find(step => step.stepOrder === currentStepOrder) || workflow.steps[0];
  };

  const getNextPossibleSteps = () => {
    if (!workflow?.steps) return [];
    const currentStep = getCurrentStep();
    if (!currentStep) return workflow.steps;
    
    // Return all steps that come after current step (or same step for re-assignment)
    return workflow.steps.filter(step => step.stepOrder >= currentStep.stepOrder);
  };

  const getStepSelectData = () => {
    return getNextPossibleSteps().map(step => ({
      label: `${step.stepOrder + 1}. ${step.stepName} (${step.role?.name || 'Unknown Role'})`,
      value: step.stepId || step.id?.toString() || step.stepOrder.toString()
    }));
  };

  const handleStepChange = async () => {
    if (!selectedStepId) {
      toastMessage("error", "Please select a workflow step");
      return;
    }

    const selectedStep = workflow?.steps.find(
      step => (step.stepId || step.id?.toString() || step.stepOrder.toString()) === selectedStepId
    );

    if (!selectedStep) {
      toastMessage("error", "Invalid step selected");
      return;
    }

    setIsUpdating(true);
    
    try {
      // Simulate API call - in real app this would call the backend
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update current step
      setCurrentStepOrder(selectedStep.stepOrder);
      
      // Add to history
      const newHistoryEntry: WorkflowStepHistory = {
        stepName: selectedStep.stepName,
        stepType: selectedStep.stepType,
        roleName: selectedStep.role?.name || 'Unknown Role',
        timestamp: new Date().toISOString(),
        comment: comment || `Moved to ${selectedStep.stepName}`,
        changedBy: "Current User" // In real app, get from auth context
      };
      
      setStepHistory(prev => [...prev, newHistoryEntry]);
      
      // Update application status based on step type
      let newStatus = application.status;
      if (selectedStep.stepType === 'initial') {
        newStatus = 'pending_review';
      } else if (selectedStep.stepType === 'intermediate') {
        newStatus = 'pending_review';
      } else if (selectedStep.stepType === 'final') {
        newStatus = 'approved';
      }
      
      // Call parent callback if provided
      if (onStepChange) {
        onStepChange(application.id || application.email, {
          ...selectedStep,
          status: newStatus,
          comment: comment
        });
      }
      
      toastMessage("success", `Application moved to ${selectedStep.stepName}`);
      setComment('');
      setSelectedStepId('');
      setShowConfirmModal(false);
      
    } catch (error) {
      toastMessage("error", "Failed to update workflow step");
    } finally {
      setIsUpdating(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'approved': return 'green';
      case 'rejected': return 'red';
      case 'pending_review': return 'orange';
      case 'request_for_action': return 'yellow';
      default: return 'blue';
    }
  };

  const currentStep = getCurrentStep();

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center p-4">
        <Loader size="md" content="Loading workflow..." />
      </div>
    );
  }

  return (
    <div className="workflow-step-manager">
      {/* Header Section */}
      <div className="bg-light p-3 border-bottom mb-4">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0 d-flex align-items-center">
            <Icon name="account_tree" />
            Workflow Management
          </h5>
          <Tag color={getStatusColor(application.status)}>
            {application.status?.replace(/_/g, ' ').toUpperCase()}
          </Tag>
        </div>
      </div>

      {/* Current Step Info */}
      <Panel header="Current Workflow Step" className="mb-4" bordered>
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <h6 className="text-primary mb-1">
              {currentStep ? `Step ${currentStep.stepOrder + 1}: ${currentStep.stepName}` : 'No Step Assigned'}
            </h6>
            <small className="text-muted">
              {currentStep ? `Assigned to: ${currentStep.role?.name || 'Unknown Role'}` : 'Please assign a workflow step'}
            </small>
            {currentStep?.description && (
              <p className="mt-2 mb-0 text-muted small">{currentStep.description}</p>
            )}
          </div>
          <div className="text-end">
            <Icon name="radio_button_checked" />
          </div>
        </div>
      </Panel>

      {/* Workflow Progress Steps */}
      {workflow?.steps && workflow.steps.length > 0 && (
        <Panel header="Workflow Progress" className="mb-4" bordered>
          <Steps current={currentStepOrder} vertical={false} className="mb-3">
            {workflow.steps.map((step, index) => (
              <Steps.Item 
                key={step.id || index}
                title={step.stepName}
                description={step.role?.name}
                status={
                  index < currentStepOrder ? 'finish' : 
                  index === currentStepOrder ? 'process' : 
                  'wait'
                }
              />
            ))}
          </Steps>
        </Panel>
      )}

      {/* Change Workflow Step Section */}
      <Panel header="Change Workflow Step" className="mb-4" bordered>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label textBold">Select New Step *</label>
            <SelectPicker
              data={getStepSelectData()}
              value={selectedStepId}
              onChange={(value) => setSelectedStepId(value || '')}
              placeholder="Choose workflow step..."
              block
              cleanable={false}
              searchable
            />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label textBold">Comment (Optional)</label>
            <input
              type="text"
              className="form-control"
              placeholder="Add a comment about this step change..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </div>
        </div>
        
        <div className="d-flex justify-content-end gap-2 mt-3">
          <Button 
            appearance="subtle" 
            onClick={() => {
              setSelectedStepId('');
              setComment('');
            }}
          >
            Reset
          </Button>
          <Button 
            appearance="primary"
            style={{ backgroundColor: '#0D47A1', borderColor: '#0D47A1' }}
            onClick={() => setShowConfirmModal(true)}
            disabled={!selectedStepId}
            startIcon={<Icon name="swap_horiz" />}
          >
            Change Step
          </Button>
        </div>
      </Panel>

      {/* Step History Timeline */}
      <Panel header="Step History" bordered>
        <Timeline className="mt-2">
          {stepHistory.map((entry, index) => (
            <Timeline.Item 
              key={index}
              dot={<Icon name="check_circle" />}
            >
              <div className="mb-2">
                <strong className="text-primary">{entry.stepName}</strong>
                <small className="text-muted ms-2">
                  ({entry.roleName})
                </small>
              </div>
              <p className="mb-1 small">{entry.comment}</p>
              <small className="text-muted">
                {new Date(entry.timestamp).toLocaleString()} • {entry.changedBy}
              </small>
            </Timeline.Item>
          ))}
        </Timeline>
      </Panel>

      {/* Confirmation Modal */}
      <Modal 
        open={showConfirmModal} 
        onClose={() => setShowConfirmModal(false)}
        size="sm"
      >
        <Modal.Header>
          <Modal.Title>Confirm Step Change</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedStepId && workflow?.steps && (
            <div>
              <p>Are you sure you want to move this application to:</p>
              <div className="bg-light p-3 rounded">
                <strong>
                  {workflow.steps.find(step => 
                    (step.stepId || step.id?.toString() || step.stepOrder.toString()) === selectedStepId
                  )?.stepName}
                </strong>
              </div>
              {comment && (
                <div className="mt-3">
                  <label className="form-label small textBold">Comment:</label>
                  <p className="text-muted small">{comment}</p>
                </div>
              )}
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button 
            onClick={() => setShowConfirmModal(false)} 
            appearance="subtle"
          >
            Cancel
          </Button>
          <Button 
            onClick={handleStepChange}
            appearance="primary"
            style={{ backgroundColor: '#0D47A1', borderColor: '#0D47A1' }}
            loading={isUpdating}
          >
            Confirm Change
          </Button>
        </Modal.Footer>
      </Modal>

      <style>{`
        .workflow-step-manager .rs-panel {
          border: 1px solid #e5e5e5;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        
        .workflow-step-manager .rs-panel-header {
          background: #f8f9fa;
          border-bottom: 1px solid #e5e5e5;
          font-weight: 600;
          color: #333;
        }
        
        .workflow-step-manager .rs-timeline-item-dot {
          border-color: #0D47A1;
        }
        
        .workflow-step-manager .rs-steps-item-finish .rs-steps-item-icon {
          background-color: #0D47A1;
          border-color: #0D47A1;
        }
        
        .workflow-step-manager .rs-steps-item-process .rs-steps-item-icon {
          border-color: #0D47A1;
          color: #0D47A1;
        }
      `}</style>
    </div>
  );
};

export default ApplicationWorkflowStep; 