import { useState, useCallback } from 'react';
import {
  getApplicationWorkflow,
  updateApplicationWorkflowStep,
  getApplicationWithWorkflow,
  getApplicationWorkflowHistory,
  assignApplicationToUser,
  UpdateApplicationWorkflowRequest,
  ApplicationWorkflow,
  ApplicationWorkflowStep,
} from '../api/applications';
import { getMyReviewQueueApplication } from '@/api/notaries';
import { getStorage } from '@/utils/storage';

// Hook for fetching application workflow
export const useApplicationWorkflow = (applicationId?: string) => {
  const [workflow, setWorkflow] = useState<ApplicationWorkflow | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const fetchWorkflow = useCallback(async (id?: string) => {
    const targetId = id || applicationId;
    if (!targetId) return;

    setLoading(true);
    setError(null);
    try {
      const data = await getApplicationWorkflow(targetId);
      setWorkflow(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [applicationId]);

  return {
    workflow,
    loading,
    error,
    fetchWorkflow,
    refetch: () => fetchWorkflow(applicationId),
  };
};

// Hook for updating application workflow step
export const useUpdateApplicationWorkflowStep = () => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateError, setUpdateError] = useState<any>(null);

  const updateWorkflowStep = async (request: UpdateApplicationWorkflowRequest) => {
    setIsUpdating(true);
    setUpdateError(null);
    try {
      const result = await updateApplicationWorkflowStep(request);
      return result;
    } catch (error) {
      setUpdateError(error);
      throw error;
    } finally {
      setIsUpdating(false);
    }
  };

  return {
    updateWorkflowStep,
    isUpdating,
    updateError,
  };
};

// Hook for fetching application with workflow details
export const useApplicationWithWorkflow = (applicationId?: string) => {
  const [application, setApplication] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const fetchApplication = useCallback(async (id?: string) => {
    const targetId = id || applicationId;
    if (!targetId) return;

    setLoading(true);
    setError(null);
    try {
      const data = await getApplicationWithWorkflow(targetId);
      setApplication(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [applicationId]);

  return {
    application,
    loading,
    error,
    fetchApplication,
    refetch: () => fetchApplication(applicationId),
  };
};

// Hook for workflow history
export const useApplicationWorkflowHistory = (applicationId?: string) => {
  const [history, setHistory] = useState<ApplicationWorkflowStep[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const fetchHistory = useCallback(async (id?: string) => {
    const targetId = id || applicationId;
    if (!targetId) return;

    setLoading(true);
    setError(null);
    try {
      const data = await getApplicationWorkflowHistory(targetId);
      setHistory(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [applicationId]);

  return {
    history,
    loading,
    error,
    fetchHistory,
    refetch: () => fetchHistory(applicationId),
  };
};

// Hook for assigning applications
export const useAssignApplication = () => {
  const [isAssigning, setIsAssigning] = useState(false);
  const [assignError, setAssignError] = useState<any>(null);

  const assignApplication = async (
    applicationId: string, 
    assignedTo: string, 
    comment?: string
  ) => {
    setIsAssigning(true);
    setAssignError(null);
    try {
      const result = await assignApplicationToUser(applicationId, assignedTo, comment);
      return result;
    } catch (error) {
      setAssignError(error);
      throw error;
    } finally {
      setIsAssigning(false);
    }
  };

  return {
    assignApplication,
    isAssigning,
    assignError,
  };
};

// Comprehensive hook that combines multiple workflow operations
export const useApplicationWorkflowManager = (applicationId?: string) => {
  const {
    workflow,
    loading: workflowLoading,
    error: workflowError,
    fetchWorkflow
  } = useApplicationWorkflow(applicationId);

  const {
    updateWorkflowStep,
    isUpdating,
    updateError
  } = useUpdateApplicationWorkflowStep();

  const {
    history,
    loading: historyLoading,
    error: historyError,
    fetchHistory
  } = useApplicationWorkflowHistory(applicationId);

  const {
    assignApplication,
    isAssigning,
    assignError
  } = useAssignApplication();

  // Combined loading state
  const loading = workflowLoading || historyLoading;

  // Combined error state
  const error = workflowError || historyError || updateError || assignError;

  // Update workflow step and refresh data
  const updateStepAndRefresh = async (request: UpdateApplicationWorkflowRequest) => {
    const result = await updateWorkflowStep(request);
    // Refresh workflow and history after update
    if (applicationId) {
      await fetchWorkflow(applicationId);
      await fetchHistory(applicationId);
    }
    return result;
  };

  // Assign and refresh
  const assignAndRefresh = async (assignedTo: string, comment?: string) => {
    if (!applicationId) throw new Error('Application ID is required');
    
    const result = await assignApplication(applicationId, assignedTo, comment);
    // Refresh data after assignment
    await fetchWorkflow(applicationId);
    await fetchHistory(applicationId);
    return result;
  };

  return {
    // Data
    workflow,
    history,
    
    // Loading states
    loading,
    isUpdating,
    isAssigning,
    
    // Error states
    error,
    
    // Actions
    updateStepAndRefresh,
    assignAndRefresh,
    fetchWorkflow,
    fetchHistory,
    
    // Raw actions
    updateWorkflowStep,
    assignApplication,
  };
}; 

export const useMyReviewQueue = (roleId: any) => {
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);
  const fetch = async () => {
    if (!roleId) {
      const user = await getStorage();
      roleId = user?.user?.role?.roleId || null;
    }
    if (!roleId) {
      console.log("Role ID is required to fetch review queue applications.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await getMyReviewQueueApplication(roleId);
      setApplications(data);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    applications,
    loading,
    error,
    fetch,
    refetch: () => fetch(roleId),
  };

}