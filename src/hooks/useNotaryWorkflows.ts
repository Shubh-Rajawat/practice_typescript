import { useState, useEffect } from 'react';
import { fetchNotaryWorkflows } from '@/api/notaries';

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

export const useNotaryWorkflows = () => {
  const [workflows, setWorkflows] = useState<WorkflowStep[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetchNotaryWorkflows();
      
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
      console.error("Error fetching workflows:", err);
      setError(err.message || "Failed to fetch workflow data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    workflows,
    loading,
    error,
    refetch: fetchData
  };
}; 