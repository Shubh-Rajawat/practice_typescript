import toastMessage from "@/utils/common/toastMessage";
import api from ".";
import { getStorage } from "@/utils/storage";

interface WorkflowStep {
  id?: number;
  stepId?: string;
  stepOrder: number;
  stepName: string;
  stepType: 'initial' | 'intermediate' | 'final' | 'regular_review' | 'final_confirmation' | 'legal_document_review';
  description?: string;
  roleId: string;  // Make this required
  role?: {
    id: number;
    name: string;
  };
  canRequestAction?: boolean;
  canReject?: boolean;
}
export const fetchNotaryApplications = async ({ page = 1, limit = 10 }) => {
  try {
    const options = {
      method: "GET",
      url: `/notary-applications?offset=${(page - 1) * limit}&limit=${limit}`,
      headers: {
        Accept: "*/*",
      },
    };
    const { data } = await api(options);
    return data;
  } catch (error) {
    throw error;
  }
};

export const fetchNotaryApplicationByApplicationId = async (applicationId: string) => {
  try {
    const options = {
      method: "GET",
      url: `/notary-applications/${applicationId}`,
      headers: {
        Accept: "*/*",
      },
    };
    const { data } = await api(options);
    return data;
  } catch (error) {
    throw error;
  }
};

export const fetchNotaryApplicationByUserId = async (userId: string) => {
  try {
    const options = {
      method: "GET",
      url: `/notary-applications/my-application/${userId}`,
      headers: {
        Accept: "*/*",
      },
    };
    const { data } = await api(options);
    return data;
  } catch (error) {
    throw error;
  }
};

interface FetchWorkflowsParams {
  notaryId?: string;
}

export const fetchNotaryWorkflows = async (params?: FetchWorkflowsParams) => {
  try {
    const url = params?.notaryId 
      ? `/notaries/${params.notaryId}/workflows`
      : '/notaries/workflows';

    const options = {
      method: "GET",
      url,
    };

    const { data } = await api(options);
    return data;
  } catch (error) {
    console.error("Failed to fetch notary workflows:", error);
    toastMessage("error", error);
    throw error;
  }
}; 

// Fetch notary application workflow
export const fetchNotaryApplicationWorkflow = async () => {
  try {
    const { data } = await api({
      method: 'GET',
      url: '/workflows/notary-application',
    });
    return data;
  } catch (error) {
    console.error('Error fetching notary application workflow:', error);
    throw error;
  }
}; 

// Update notary application workflow
export const updateNotaryApplicationWorkflow = async (workflowData: { steps: any[] }) => {
  try {
    const { data } = await api({
      method: 'PUT',
      url: '/workflows/notary-application',
      data: workflowData
    });
    return data;
  } catch (error) {
    console.error('Error updating notary application workflow:', error);
    throw error;
  }
}; 

interface ReviewApplicationParams {
  applicationId: string;
  action: 'approved' | 'rejected';
  comments: string;
  reviewerId: string;
}

/**
 * Reviews a notary application by approving or rejecting it.
 * @param params - The details for the application review.
 * @returns A promise that resolves with the server's response.
 */


export const reviewNotaryApplication = async (params: ReviewApplicationParams): Promise<any> => {
  const { applicationId, action, comments, reviewerId } = params;
  
  try {
    const payload = { action, comments, reviewerId };
    const response = await api.patch(`/notary-applications/${applicationId}/review`, payload);
    
    toastMessage('success', `Application ${action} successfully.`);
    return response.data;
  } catch (error: any) {
    const errorMessage = error.response?.data?.message || `Failed to ${action} the application.`;
    toastMessage('error', errorMessage);
    throw error;
  }
};

// Get notary application by roleId
export const getMyReviewQueueApplication = async (roleId: string) => {
  try {
    const user = await getStorage();
    const url = user?.user?.role?.roleType === "private_notary_applicant" ?
    `/notary-applications/my-application/${user?.user?.userId}` :
    `/notary-applications/my-review-queue/${roleId}` ;
    const { data } = await api({
      method: 'GET',
      url
    });
    console.log("shubhra------", user?.user?.role?.roleType);
    if(user?.user?.role?.roleType === "private_notary_applicant"){
      console.log("data------", [data]);
      return [data];
    }else{
      console.log("data------", data);
      return data;
    }
  } catch (error) {
    console.error('Error updating notary application workflow:', error);
    throw error;
  }
};
 
// Get notary application by roleId
export const updateApplicationStatus = async (params: { applicationId: string, action: string, comments: string, reviewerId: string }) => {
  try {
    const { data } = await api({
      method: 'PATCH',
      url: `/notary-applications/${params.applicationId}/review`,
      headers: {
        Accept: "*/*",
      },
      data: {
        action: params.action,
        comments: params.comments,
        reviewerId: params.reviewerId
      }
    });
    return data;
  } catch (error) {
    console.error('Error updating notary application workflow:', error);
    throw error;
  }
};


// Add these new functions to the existing API file

export const addWorkflowSteps = async (steps: WorkflowStep[]) => {
  try {
    const options = {
      method: 'PUT',
      url: '/workflows/notary-application/add-steps',
      data: { steps },
    };
    const { data } = await api(options);
    return data;
  } catch (error) {
    console.error('Error adding workflow steps:', error);
    throw error;
  }
};

export const removeWorkflowSteps = async (steps: string[]) => {
  try {
    const options = {
      method: 'PUT',
      url: '/workflows/notary-application/remove-steps',
      data: {  ...steps },
    };
    const { data } = await api(options);
    return data;
  } catch (error) {
    console.error('Error removing workflow steps:', error);
    throw error;
  }
};