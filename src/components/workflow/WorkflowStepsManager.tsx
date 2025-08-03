import React, { useState, useEffect } from 'react';
import {
  Panel,
  Stack,
  Button,
  Modal,
  Form,
  Input,
  SelectPicker,
  Checkbox,
  IconButton,
  Badge,
  Text,
  Divider,
  Timeline,
  Loader,
  Message,
  useToaster
} from 'rsuite';
import {
  Edit as EditIcon,
  Trash as DeleteIcon,
  ArrowUp as UpIcon,
  ArrowDown as DownIcon,
  Plus as AddIcon,
  Save as SaveIcon,
  Reload as RefreshIcon
} from '@rsuite/icons';
import { 
  useNotaryApplicationWorkflow, 
  useUpdateWorkflow, 
  useWorkflowRoles, 
  useWorkflowStepManagement,
  useAddWorkflowSteps,
  useRemoveWorkflowSteps
} from '@/hooks/useWorkflows';
import type { WorkflowStep } from '@/api/workflows'; // Import the type from API
import { useFetchRole } from '@/hooks/useRole';

// Use the imported WorkflowStep type instead of redefining it
interface StepFormData extends Omit<WorkflowStep, 'id' | 'stepId' | 'stepOrder'> {
  stepOrder?: number; // Make optional for form
}

const WorkflowStepsManager: React.FC = () => {
  const { workflow, loading, error, refetch } = useNotaryApplicationWorkflow();
  const { updateWorkflow, isUpdating } = useUpdateWorkflow();
  const { roles : dummyRoles, loading: rolesLoading2 } = useWorkflowRoles();
  const { roles, loadingRoles : rolesLoading, fetchRolesData } = useFetchRole("dropdown");
  const { addSteps: apiAddSteps, isAdding: isAddingSteps } = useAddWorkflowSteps();
  const { removeSteps: apiRemoveSteps, isRemoving: isRemovingSteps } = useRemoveWorkflowSteps();
  const toaster = useToaster();

  const {
    steps,
    addStep,
    updateStep,
    removeStep,
    moveStepUp,
    moveStepDown,
    resetSteps,
    stepTypes,
  } = useWorkflowStepManagement(workflow?.steps || []);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingStep, setEditingStep] = useState<{ index: number; step: WorkflowStep } | null>(null);
  const [formData, setFormData] = useState<StepFormData>({
    stepName: '',
    stepType: 'intermediate',
    roleId: '',
    description: null, // Match API's expected type
    canRequestAction: true,
    canReject: true,
  });
  const [stepToBeRemoved, setStepToBeRemoved] = useState<string | null>(null);

  useEffect(() => {
    if (workflow?.steps) {
      resetSteps(workflow.steps);
    }
  }, [workflow?.steps, resetSteps]);

    const fetchRoles = (search?: string) => {
    fetchRolesData({
      offset: 0,
      limit: 1000,
      search: search || undefined,
    });
  };

   useEffect(() => {
    fetchRoles();
  }, []);


  const roleOptions = roles.map((role: any) => ({
    label: role.name,
    value: role.roleId,
  }));

  const stepTypeOptions = stepTypes.map(type => ({
    label: type.charAt(0).toUpperCase() + type.slice(1),
    value: type,
  }));

  const getRoleName = (step: WorkflowStep) => {
    if (step.role?.name) {
      return step.role.name;
    }
    const role = roles.find(r => r.id === step.roleId);
    return role ? role.name : step.roleId;
  };

  const getStepTypeColor = (stepType: string) => {
    switch (stepType) {
      case 'initial': return 'green';
      case 'intermediate': 
      case 'regular_review': return 'blue';
      case 'final': 
      case 'final_confirmation': return 'orange';
      case 'legal_document_review': return 'red';
      default: return 'violet';
    }
  };

  const handleSubmit = async () => {
    if (!formData.stepName || !formData.roleId) {
      toaster.push(<Message type="error">Please fill in all required fields</Message>, { placement: 'topCenter' });
      return;
    }

    const stepData: WorkflowStep = {
      ...formData,
      stepOrder: editingStep ? steps[editingStep.index].stepOrder : steps.length,
      description: formData.description, // Already matches API type
      stepId: editingStep ? steps[editingStep.index].stepId : undefined,
      id: editingStep ? steps[editingStep.index].id : undefined
    };

    try {
      if (editingStep) {
        const updatedSteps = [...steps];
        updatedSteps[editingStep.index] = stepData;
        await updateWorkflow({ steps: updatedSteps });
        setEditingStep(null);
      } else {
        await apiAddSteps([stepData]);
      }

      setShowAddModal(false);
      setFormData({
        stepName: '',
        stepType: 'intermediate',
        roleId: '',
        description: null,
        canRequestAction: true,
        canReject: true,
      });
      
      await refetch();

      toaster.push(
        <Message type="success">
          {editingStep ? 'Step updated successfully!' : 'Step added successfully!'}
        </Message>,
        { placement: 'topCenter' }
      );
    } catch (error) {
      toaster.push(
        <Message type="error">
          Failed to {editingStep ? 'update' : 'add'} step
        </Message>,
        { placement: 'topCenter' }
      );
    }
  };

  const handleRemoveStep = async (index: number) => {
    const step = steps[index];
    setStepToBeRemoved(step?.stepId || null);
    if (!step.stepId) {
      toaster.push(
        <Message type="error">Cannot remove step - missing stepId</Message>,
        { placement: 'topCenter' }
      );
      return;
    }

    try {
      await apiRemoveSteps([step.stepId]);
      await refetch();
      setStepToBeRemoved(null);
      toaster.push(
        <Message type="success">Step removed successfully!</Message>,
        { placement: 'topCenter' }
      );
    } catch (error) {
      toaster.push(
        <Message type="error">Failed to remove step</Message>,
        { placement: 'topCenter' }
      );
    }
  };

  const handleEditStep = (index: number, step: WorkflowStep) => {
    setFormData({
      stepName: step.stepName,
      stepType: step.stepType,
      roleId: step.roleId,
      description: step.description, // Use the value as-is from API
      canRequestAction: step.canRequestAction ?? true,
      canReject: step.canReject ?? true,
    });
    setEditingStep({ index, step });
    setShowAddModal(true);
  };

  const handleSaveWorkflow = async () => {
    try {
      await updateWorkflow({ steps });
      toaster.push(<Message type="success">Workflow updated successfully!</Message>, { placement: 'topCenter' });
      refetch();
    } catch (error) {
      toaster.push(<Message type="error">Failed to update workflow</Message>, { placement: 'topCenter' });
    }
  };

  if (loading) {
    return (
      <Panel header="Workflow Steps" bordered style={{ backgroundColor: '#ffffff' }}>
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <Loader size="lg" content="Loading workflow..." />
        </div>
      </Panel>
    );
  }

  if (error) {
    return (
      <Panel header="Workflow Steps" bordered style={{ backgroundColor: '#ffffff' }}>
        <Message type="error">
          Failed to load workflow data. Please try again.
        </Message>
      </Panel>
    );
  }
  return (
    <div>
      <Panel header="Notary Application Workflow Steps" bordered style={{ marginBottom: '1rem', backgroundColor: '#ffffff' }}>
        <Stack justifyContent="space-between" style={{ marginBottom: '1rem' }}>
          <Stack.Item>
            <Text weight="bold">Manage workflow step order and configuration</Text>
          </Stack.Item>
          <Stack.Item>
            <Stack spacing={10}>
              <Button
                appearance="ghost"
                startIcon={<RefreshIcon />}
                onClick={refetch}
                loading={loading}
              >
                Refresh
              </Button>
              <Button
                appearance="primary"
                startIcon={<AddIcon />}
                onClick={() => setShowAddModal(true)}
              >
                Add Step
              </Button>
              <Button
                appearance="primary"
                startIcon={<SaveIcon />}
                onClick={handleSaveWorkflow}
                loading={isUpdating}
                color="green"
              >
                Save Workflow
              </Button>
            </Stack>
          </Stack.Item>
        </Stack>

        {workflow && (
          <div style={{ marginBottom: '1.5rem', padding: '1rem', backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #e5e5e5' }}>
            <Stack spacing={20}>
              <div>
                <Text weight="bold">Workflow Name:</Text> {workflow.name}
              </div>
              <div>
                <Text weight="bold">Description:</Text> {workflow.description}
              </div>
              <div>
                <Text weight="bold">Status:</Text>{' '}
                <Badge content={workflow.isActive ? 'Active' : 'Inactive'} color={workflow.isActive ? 'green' : 'red'} />
              </div>
              <div>
                <Text weight="bold">Total Steps:</Text> {steps.length}
              </div>
            </Stack>
          </div>
        )}

        <Divider />

        <div style={{ marginBottom: '2rem' }}>
          <Text weight="bold" size="lg" style={{ marginBottom: '1rem', display: 'block' }}>
            Workflow Step Order
          </Text>
          <Timeline>
            {steps.map((step, index) => (
              <Timeline.Item key={index} dot={
                <div style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  backgroundColor: '#333',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '14px'
                }}>
                  {step.stepOrder}
                </div>
              }>
                <Panel bordered style={{ marginBottom: '1rem', backgroundColor: '#ffffff' }}>
                  <Stack justifyContent="space-between" alignItems="flex-start">
                    <Stack.Item grow={1}>
                      <Stack direction="column" spacing={8}>
                        <Stack spacing={10} alignItems="center">
                          <Text weight="bold" size="lg">{step.stepName}</Text>
                          <Badge content={step.stepType} color={getStepTypeColor(step.stepType)} />
                          <Badge content={getRoleName(step)} color="violet" />
                        </Stack>
                        <Text style={{ color: '#666' }}>{step.description || 'No description'}</Text>
                        <Stack spacing={15}>
                          <Text size="sm">
                            <strong>Can Request Action:</strong> {step.canRequestAction ? '✅ Yes' : '❌ No'}
                          </Text>
                          <Text size="sm">
                            <strong>Can Reject:</strong> {step.canReject ? '✅ Yes' : '❌ No'}
                          </Text>
                        </Stack>
                      </Stack>
                    </Stack.Item>
                    <Stack.Item>
                      <Stack spacing={5}>
                        <IconButton
                          icon={<UpIcon />}
                          size="sm"
                          disabled={index === 0}
                          onClick={() => moveStepUp(index)}
                          title="Move Up"
                        />
                        <IconButton
                          icon={<DownIcon />}
                          size="sm"
                          disabled={index === steps.length - 1}
                          onClick={() => moveStepDown(index)}
                          title="Move Down"
                        />
                        <IconButton
                          icon={<EditIcon />}
                          size="sm"
                          onClick={() => handleEditStep(index, step)}
                          appearance="ghost"
                          title="Edit Step"
                        />
                        <IconButton
                          icon={<DeleteIcon />}
                          size="sm"
                          color="red"
                          appearance="ghost"
                          onClick={() => handleRemoveStep(index)}
                          title="Delete Step"
                          loading={isRemovingSteps && stepToBeRemoved === step.stepId}
                        />
                      </Stack>
                    </Stack.Item>
                  </Stack>
                </Panel>
              </Timeline.Item>
            ))}
          </Timeline>
        </div>
      </Panel>

      <Modal
        open={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          setEditingStep(null);
          setFormData({
            stepName: '',
            stepType: 'intermediate',
            roleId: '',
            description: null,
            canRequestAction: true,
            canReject: true,
            stepOrder: steps.length
          });
        }}
        size="md"
      >
        <Modal.Header>
          <Modal.Title>{editingStep ? 'Edit Workflow Step' : 'Add New Workflow Step'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form fluid>
            <Form.Group>
              <Form.ControlLabel>Step Name *</Form.ControlLabel>
              <Input
                value={formData.stepName}
                onChange={(value) => setFormData(prev => ({ ...prev, stepName: value }))}
                placeholder="Enter step name"
              />
            </Form.Group>

            <Form.Group>
              <Form.ControlLabel>Step Type *</Form.ControlLabel>
              <SelectPicker
                data={stepTypeOptions}
                value={formData.stepType}
                onChange={(value) => setFormData(prev => ({ ...prev, stepType: value as any }))}
                placeholder="Select step type"
                block
              />
            </Form.Group>

            <Form.Group>
              <Form.ControlLabel>Assigned Role *</Form.ControlLabel>
              <SelectPicker
                data={roleOptions}
                value={formData.roleId}
                onChange={(value) => setFormData(prev => ({ ...prev, roleId: value as string }))}
                placeholder="Select role"
                loading={rolesLoading}
                block
              />
            </Form.Group>

            <Form.Group>
              <Form.ControlLabel>Description</Form.ControlLabel>
              <Input
                as="textarea"
                rows={3}
                value={formData.description || ''}
                onChange={(value) => setFormData(prev => ({ ...prev, description: value || null }))}
                placeholder="Enter step description"
              />
            </Form.Group>

            <Form.Group>
              <Stack spacing={20}>
                <Checkbox
                  checked={formData.canRequestAction}
                  onChange={(value, checked) => setFormData(prev => ({ ...prev, canRequestAction: checked }))}
                >
                  Can Request Action
                </Checkbox>
                <Checkbox
                  checked={formData.canReject}
                  onChange={(value, checked) => setFormData(prev => ({ ...prev, canReject: checked }))}
                >
                  Can Reject
                </Checkbox>
              </Stack>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button 
            onClick={handleSubmit} 
            appearance="primary"
            loading={isAddingSteps || isUpdating}
          >
            {editingStep ? 'Update Step' : 'Add Step'}
          </Button>
          <Button 
            onClick={() => {
              setShowAddModal(false);
              setEditingStep(null);
            }} 
            appearance="subtle"
          >
            Cancel
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default WorkflowStepsManager;