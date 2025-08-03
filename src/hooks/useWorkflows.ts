import { useState, useEffect } from 'react';
import { fetchNotaryWorkflows, fetchNotaryApplicationWorkflow, updateNotaryApplicationWorkflow,addWorkflowSteps,removeWorkflowSteps, } from '@/api/notaries';
// Define workflow step interface
// In useWorkflows.ts
interface WorkflowStep {
  id?: number;
  stepId?: string;
  stepOrder: number;
  stepName: string;
  stepType: 'initial' | 'intermediate' | 'final' | 'regular_review' | 'final_confirmation' | 'legal_document_review';
  description?: string;
  roleId: string;  // Changed from roleId?: string to roleId: string
  role?: {
    id: number;
    name: string;
  };
  canRequestAction?: boolean;
  canReject?: boolean;
}

// Define workflow interface
interface Workflow {
  id: number;
  name: string;
  description?: string;
  isActive?: boolean;
  updatedAt?: string | Date;
  steps: WorkflowStep[];
}

// Define role interface
interface WorkflowRole {
  id: string;
  name: string;
  description?: string;
}

export const useFetchWorkflows = () => {
  const [loading, setLoading] = useState(false);
  const [workflows, setWorkflows] = useState([]);
  const [error, setError] = useState<Error | null>(null);

  const fetchWorkflows = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchNotaryWorkflows();
      setWorkflows(data);
    } catch (err) {
      setError(err as Error);
      console.error('Error fetching workflows:', err);
    } finally {
      setLoading(false);
    }
  };

  return {
    workflows,
    loading,
    error,
    fetchWorkflows
  };
};

// Hook for managing notary application workflow
export const useNotaryApplicationWorkflow = () => {
  const [workflow, setWorkflow] = useState<Workflow | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchWorkflow = async () => {
    try {
      setLoading(true);
      const data = await fetchNotaryApplicationWorkflow();
      setWorkflow(data);
    } catch (err) {
      console.error('Error fetching notary application workflow:', err);
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkflow();
  }, []);

  return {
    workflow,
    loading,
    error,
    refetch: fetchWorkflow
  };
};

// Hook for updating workflow
export const useUpdateWorkflow = () => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const updateWorkflow = async (workflowData: { steps: WorkflowStep[] }) => {
    try {
      setIsUpdating(true);
      setError(null);
      const result = await updateNotaryApplicationWorkflow(workflowData);
      return result;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setIsUpdating(false);
    }
  };

  return {
    updateWorkflow,
    isUpdating,
    error
  };
};

// Hook for managing workflow roles
export const useWorkflowRoles = () => {
  const [roles, setRoles] = useState<WorkflowRole[]>([
    { id: "1", name: "Applicant" },
    { id: "2", name: "Document Verifier" },
    { id: "3", name: "Background Checker" },
    { id: "4", name: "Legal Reviewer" },
    { id: "5", name: "Final Approver" }
  ]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  // In a real application, you would fetch roles from an API
  // For now, we're using mock data
  useEffect(() => {
    // Mock API call
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, []);

  return {
    roles,
    loading,
    error
  };
};

// Hook for managing workflow steps
export const useWorkflowStepManagement = (initialSteps: WorkflowStep[]) => {
  const [steps, setSteps] = useState<WorkflowStep[]>(initialSteps);

  const stepTypes = [
    'initial',
    'intermediate',
    'final',
    'regular_review',
    'final_confirmation',
    'legal_document_review'
  ];

  const addStep = (step: Partial<WorkflowStep>) => {
    setSteps(prev => [...prev, {
      ...step,
      stepOrder: prev.length,
      stepId: `step-${Date.now()}`
    } as WorkflowStep]);
  };

  const updateStep = (index: number, updatedStep: Partial<WorkflowStep>) => {
    setSteps(prev => prev.map((step, i) => 
      i === index ? { ...step, ...updatedStep } : step
    ));
  };

  const removeStep = (index: number) => {
    setSteps(prev => prev.filter((_, i) => i !== index).map((step, i) => ({
      ...step,
      stepOrder: i
    })));
  };

  const moveStepUp = (index: number) => {
    if (index <= 0) return;
    setSteps(prev => {
      const newSteps = [...prev];
      [newSteps[index - 1], newSteps[index]] = [newSteps[index], newSteps[index - 1]];
      return newSteps.map((step, i) => ({ ...step, stepOrder: i }));
    });
  };

  const moveStepDown = (index: number) => {
    if (index >= steps.length - 1) return;
    setSteps(prev => {
      const newSteps = [...prev];
      [newSteps[index], newSteps[index + 1]] = [newSteps[index + 1], newSteps[index]];
      return newSteps.map((step, i) => ({ ...step, stepOrder: i }));
    });
  };

  const resetSteps = (newSteps: WorkflowStep[]) => {
    setSteps(newSteps);
  };

  return {
    steps,
    addStep,
    updateStep,
    removeStep,
    moveStepUp,
    moveStepDown,
    resetSteps,
    stepTypes
  };
}; 

// Add these to the existing hooks file

export const useAddWorkflowSteps = () => {
  const [isAdding, setIsAdding] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const addSteps = async (steps: WorkflowStep[]) => {
    try {
      setIsAdding(true);
      setError(null);
      const result = await addWorkflowSteps(steps);
      return result;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setIsAdding(false);
    }
  };

  return {
    addSteps,
    isAdding,
    error
  };
};

export const useRemoveWorkflowSteps = () => {
  const [isRemoving, setIsRemoving] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const removeSteps = async (stepIds: string[]) => {
    console.log("Removing steps with IDs:", stepIds);
    try {
      setIsRemoving(true);
      setError(null);
      const result = await removeWorkflowSteps({steps:stepIds});
      return result;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setIsRemoving(false);
    }
  };

  return {
    removeSteps,
    isRemoving,
    error
  };
};