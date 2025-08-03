import toastMessage from "@/utils/common/toastMessage";
import api from "..";

// Types for application workflow management
export interface ApplicationWorkflowStep {
  stepOrder: number;
  stepName: string;
  stepType: 'initial' | 'intermediate' | 'final' | 'regular_review' | 'final_confirmation' | 'legal_document_review';
  roleName: string;
  timestamp: string;
  comment?: string;
  changedBy?: string;
}

export interface ApplicationWorkflow {
  currentStepOrder: number;
  currentStepName: string;
  currentStepRole: string;
  assignedTo: string;
  lastUpdated: string;
  stepHistory: ApplicationWorkflowStep[];
}

export interface UpdateApplicationWorkflowRequest {
  applicationId: string;
  stepOrder: number;
  comment?: string;
  changedBy?: string;
}

export interface UpdateApplicationWorkflowResponse {
  success: boolean;
  message: string;
  workflow: ApplicationWorkflow;
  application: any;
}

// Get application workflow
export const getApplicationWorkflow = async (applicationId: string): Promise<ApplicationWorkflow> => {
  try {
    console.log('🔍 Fetching application workflow for:', applicationId);
    
    const options = {
      method: "GET",
      url: `/applications/${applicationId}/workflow`,
    };

    const { data } = await api(options);
    
    console.log('✅ Application workflow loaded:', data);
    return data;
  } catch (error) {
    console.error('❌ Error fetching application workflow:', error);
    toastMessage("error", "Failed to fetch application workflow");
    throw error;
  }
};

// Update application workflow step
export const updateApplicationWorkflowStep = async (
  request: UpdateApplicationWorkflowRequest
): Promise<UpdateApplicationWorkflowResponse> => {
  try {
    console.log('📝 Updating application workflow step...', request);
    
    const options = {
      method: "PUT",
      url: `/applications/${request.applicationId}/workflow/step`,
      data: {
        stepOrder: request.stepOrder,
        comment: request.comment,
        changedBy: request.changedBy,
        timestamp: new Date().toISOString()
      },
    };

    const { data } = await api(options);
    
    console.log('✅ Application workflow step updated successfully:', data);
    toastMessage("success", "Application workflow step updated successfully");
    return data;
  } catch (error) {
    console.error('❌ Error updating application workflow step:', error);
    toastMessage("error", "Failed to update application workflow step");
    throw error;
  }
};

// Get application with workflow details
export const getApplicationWithWorkflow = async (applicationId: string): Promise<any> => {
  try {
    console.log('🔍 Fetching application with workflow:', applicationId);
    
    const options = {
      method: "GET",
      url: `/applications/${applicationId}?include=workflow`,
    };

    const { data } = await api(options);
    
    console.log('✅ Application with workflow loaded:', data);
    return data;
  } catch (error) {
    console.error('❌ Error fetching application with workflow:', error);
    toastMessage("error", "Failed to fetch application details");
    throw error;
  }
};

// Bulk update workflow steps for multiple applications
export const bulkUpdateApplicationWorkflowSteps = async (
  updates: UpdateApplicationWorkflowRequest[]
): Promise<{ success: boolean; results: UpdateApplicationWorkflowResponse[] }> => {
  try {
    console.log('📝 Bulk updating application workflow steps...', updates);
    
    const options = {
      method: "PUT",
      url: `/applications/bulk/workflow/step`,
      data: { updates },
    };

    const { data } = await api(options);
    
    console.log('✅ Bulk workflow update completed:', data);
    toastMessage("success", `Successfully updated ${updates.length} application(s)`);
    return data;
  } catch (error) {
    console.error('❌ Error in bulk workflow update:', error);
    toastMessage("error", "Failed to update multiple applications");
    throw error;
  }
};

// Get workflow step history for an application
export const getApplicationWorkflowHistory = async (applicationId: string): Promise<ApplicationWorkflowStep[]> => {
  try {
    console.log('🔍 Fetching workflow history for application:', applicationId);
    
    const options = {
      method: "GET",
      url: `/applications/${applicationId}/workflow/history`,
    };

    const { data } = await api(options);
    
    console.log('✅ Workflow history loaded:', data);
    return data;
  } catch (error) {
    console.error('❌ Error fetching workflow history:', error);
    toastMessage("error", "Failed to fetch workflow history");
    throw error;
  }
};

// Get applications by workflow step
export const getApplicationsByWorkflowStep = async (stepOrder: number): Promise<any[]> => {
  try {
    console.log('🔍 Fetching applications at workflow step:', stepOrder);
    
    const options = {
      method: "GET",
      url: `/applications/workflow/step/${stepOrder}`,
    };

    const { data } = await api(options);
    
    console.log('✅ Applications at step loaded:', data);
    return data;
  } catch (error) {
    console.error('❌ Error fetching applications by step:', error);
    toastMessage("error", "Failed to fetch applications by workflow step");
    throw error;
  }
};

// Assign application to user/role
export const assignApplicationToUser = async (
  applicationId: string, 
  assignedTo: string, 
  comment?: string
): Promise<UpdateApplicationWorkflowResponse> => {
  try {
    console.log('📝 Assigning application to user...', { applicationId, assignedTo });
    
    const options = {
      method: "PUT",
      url: `/applications/${applicationId}/assign`,
      data: {
        assignedTo,
        comment: comment || `Application assigned to ${assignedTo}`,
        timestamp: new Date().toISOString()
      },
    };

    const { data } = await api(options);
    
    console.log('✅ Application assigned successfully:', data);
    toastMessage("success", "Application assigned successfully");
    return data;
  } catch (error) {
    console.error('❌ Error assigning application:', error);
    toastMessage("error", "Failed to assign application");
    throw error;
  }
}; 