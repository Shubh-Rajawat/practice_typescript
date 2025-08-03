// Types for workflow management
export interface WorkflowStep {
  id: string;
  name: string;
  description?: string;
  status: 'pending' | 'in_progress' | 'completed' | 'rejected';
  order: number;
  assignedTo?: string;
  completedAt?: string;
  rejectionReason?: string;
}

export interface Workflow {
  id: string;
  title: string;
  description?: string;
  status: 'active' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
  steps: WorkflowStep[];
  currentStep?: number;
  notaryId?: string;
  requestId?: string;
  documentId?: string;
}

export type WorkflowListResponse = {
  workflows: Workflow[];
  total: number;
  page: number;
  limit: number;
};

export interface NotaryApplicationWorkflow {
  id?: string;
  name: string;
  description: string;
  isActive: boolean;
  steps: WorkflowStep[];
  createdAt?: string;
  updatedAt?: string;
}

export interface WorkflowRole {
  id: string;
  name: string;
  description: string;
}

export interface WorkflowStepFormData {
  stepName: string;
  stepType: 'initial' | 'intermediate' | 'final';
  roleId: string;
  description: string;
  canRequestAction: boolean;
  canReject: boolean;
} 