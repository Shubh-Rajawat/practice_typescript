import toastMessage from "@/utils/common/toastMessage";
import api from "..";

// Types for workflow steps
export interface WorkflowStep {
  id?: number;
  stepId?: string;
  stepOrder: number;
  stepName: string;
  stepType: 'initial' | 'intermediate' | 'final' | 'regular_review' | 'final_confirmation' | 'legal_document_review';
  roleId: string;
  description?: string | null; // Make it optional and allow null
  canRequestAction: boolean;
  canReject: boolean;
  role?: {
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

export interface WorkflowData {
  steps: WorkflowStep[];
}

export interface NotaryApplicationWorkflow {
  id?: number;
  workflowId?: string;
  name: string;
  description?: string | null; // Make it consistent with WorkflowStep
  type?: string;
  isActive: boolean;
  steps: WorkflowStep[];
  createdAt?: string;
  updatedAt?: string;
}

// Unified API functions
export const workflowAPI = {
  // Get notary application workflow
  getWorkflow: async (): Promise<NotaryApplicationWorkflow> => {
    try {
      const options = {
        method: "GET",
        url: `/workflows/notary-application`,
      };

      const { data } = await api(options);
      
      return {
        ...data,
        steps: data.steps.map((step: any) => ({
          ...step,
          roleId: step.role?.roleId || step.role?.id || 'unknown',
          description: step.description ?? null // Ensure null instead of undefined
        }))
      };
    } catch (error) {
      toastMessage("error", "Failed to fetch workflow data");
      throw error;
    }
  },

  // Update entire workflow
  updateWorkflow: async (workflowData: WorkflowData): Promise<NotaryApplicationWorkflow> => {
    try {
      const options = {
        method: "PUT",
        url: `/workflows/notary-application`,
        data: {
          ...workflowData,
          steps: workflowData.steps.map(step => ({
            ...step,
            description: step.description ?? null // Ensure null instead of undefined
          }))
        },
      };

      const { data } = await api(options);
      
      toastMessage("success", "Workflow updated successfully");
      return {
        ...data,
        steps: data.steps.map((step: any) => ({
          ...step,
          roleId: step.role?.roleId || step.role?.id || 'unknown',
          description: step.description ?? null
        }))
      };
    } catch (error) {
      toastMessage("error", "Failed to update workflow");
      throw error;
    }
  },

  // Add steps to workflow
  addSteps: async (steps: WorkflowStep[]): Promise<NotaryApplicationWorkflow> => {
    try {
      const options = {
        method: 'POST',
        url: '/workflows/notary-application/add-steps',
        data: { 
          steps: steps.map(step => ({
            ...step,
            description: step.description ?? null
          }))
        },
      };

      const { data } = await api(options);
      toastMessage("success", "Steps added successfully");
      
      return {
        ...data,
        steps: data.steps.map((step: any) => ({
          ...step,
          roleId: step.role?.roleId || step.role?.id || 'unknown',
          description: step.description ?? null
        })),
      };
    } catch (error) {
      toastMessage("error", "Failed to add steps");
      throw error;
    }
  },

  // Remove steps from workflow
  removeSteps: async (stepIds: string[]): Promise<NotaryApplicationWorkflow> => {
    try {
      const options = {
        method: 'POST',
        url: '/workflows/notary-application/remove-steps',
        data: { stepIds },
      };

      const { data } = await api(options);
      toastMessage("success", "Steps removed successfully");
      
      return {
        ...data,
        steps: data.steps.map((step: any) => ({
          ...step,
          roleId: step.role?.roleId || step.role?.id || 'unknown',
          description: step.description ?? null
        })),
      };
    } catch (error) {
      toastMessage("error", "Failed to remove steps");
      throw error;
    }
  },

  // Get available roles
  getRoles: async (): Promise<{ id: string; name: string; description: string }[]> => {
    try {
      // First try to get roles from the workflow data
      try {
        const workflow = await workflowAPI.getWorkflow();
        const rolesFromWorkflow = workflow.steps
          .filter(step => step.role)
          .map(step => ({
            id: step.role!.roleId,
            name: step.role!.name,
            description: step.role!.description
          }))
          .filter((role, index, self) => 
            index === self.findIndex(r => r.id === role.id)
          );

        if (rolesFromWorkflow.length > 0) {
          return rolesFromWorkflow;
        }
      } catch (workflowError) {
        console.warn('Could not load roles from workflow, using fallback');
      }

      // Fallback roles
      return [
        { id: '710d5fcc-9be2-4863-a112-95313fd9c848', name: 'E-Notary Administrator', description: 'Administrator for notarization services' },
        { id: 'applicant', name: 'Applicant', description: 'Person applying for notary license' },
        { id: 'admin', name: 'Administrator', description: 'System administrator' },
        { id: 'investigator', name: 'Investigator', description: 'Background check specialist' },
        { id: 'legal_officer', name: 'Legal Officer', description: 'Legal compliance reviewer' },
        { id: 'supervisor', name: 'Supervisor', description: 'Department supervisor' },
        { id: 'registrar', name: 'Registrar', description: 'License registration officer' },
        { id: 'notary_admin', name: 'Notary Admin', description: 'Notary administration staff' }
      ];
    } catch (error) {
      throw error;
    }
  },

  // Get step types
  getStepTypes: (): string[] => {
    return ['initial', 'intermediate', 'final', 'regular_review', 'final_confirmation', 'legal_document_review'];
  }
};