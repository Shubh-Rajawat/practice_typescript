import { useState, useEffect, useCallback } from 'react';
import { 
  SignatureResponse, 
  SignatureListParams, 
  SignatureListResponse, 
  SignatureStats,
  SignatureFormData,
  SignDocumentFormData,
  CheckSignaturesFormData,
  EStampRequest 
} from '../types/Signature';
import {
  getSignaturesList,
  createSignature,
  updateSignature,
  deleteSignature,
  getSignature,
  getUserSignatures,
  validateSignaturePassword,
  signDocument,
  checkSignatures,
  checkSignatureHealth,
  createEStamp,
  getEStamp,
  getSignatureDetails
} from '../api/certificates';

// Hook for fetching signatures with stats
export const useFetchSignatures = (params: SignatureListParams) => {
  const [signatures, setSignatures] = useState<SignatureResponse[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [stats, setStats] = useState<SignatureStats>({
    total: 0,
    personal: 0,
    official: 0,
    role: 0,
    active: 0
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getSignaturesList(params);
      setSignatures(response.signatures);
      setTotalCount(response.totalCount);
      setTotalPages(response.totalPages);
      setCurrentPage(response.currentPage);
      setStats(response.stats);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchData();
  }, []);

  return {
    signatures,
    totalCount,
    totalPages,
    currentPage,
    stats,
    loading,
    error,
    refetch: fetchData,
  };
};

// Hook for signature actions (CRUD operations)
export const useSignatureActions = () => {
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isValidatingPassword, setIsValidatingPassword] = useState(false);
  const [isSigningDocument, setIsSigningDocument] = useState(false);
  const [isCheckingSignatures, setIsCheckingSignatures] = useState(false);
  
  const [createError, setCreateError] = useState<any>(null);
  const [updateError, setUpdateError] = useState<any>(null);
  const [deleteError, setDeleteError] = useState<any>(null);
  const [validatePasswordError, setValidatePasswordError] = useState<any>(null);
  const [signDocumentError, setSignDocumentError] = useState<any>(null);
  const [checkSignaturesError, setCheckSignaturesError] = useState<any>(null);
  
  const [signDocumentResult, setSignDocumentResult] = useState<any>(null);
  const [checkSignaturesResult, setCheckSignaturesResult] = useState<any>(null);
  const [validatePasswordResult, setValidatePasswordResult] = useState<any>(null);

  const handleCreateSignature = async (data: {
    pfxFile: File;
    signatureImage: File;
    password: string;
    userId: string;
    type: 'personal' | 'officialRole';
  }) => {
    setIsCreating(true);
    setCreateError(null);
    try {
      const result = await createSignature(data);
      return result;
    } catch (error) {
      setCreateError(error);
      throw error;
    } finally {
      setIsCreating(false);
    }
  };

  const handleUpdateSignature = async (signatureId: string, data: {
    pfxFile: string;
    signatureImage: string;
    password: string;
  }) => {
    setIsUpdating(true);
    setUpdateError(null);
    try {
      const result = await updateSignature(signatureId, data);
      return result;
    } catch (error) {
      setUpdateError(error);
      throw error;
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDeleteSignature = async (params: { signatureId: string }) => {
    setIsDeleting(true);
    setDeleteError(null);
    try {
      await deleteSignature(params);
    } catch (error) {
      setDeleteError(error);
      throw error;
    } finally {
      setIsDeleting(false);
    }
  };

  const handleValidatePassword = async (signatureId: string, password: string) => {
    setIsValidatingPassword(true);
    setValidatePasswordError(null);
    try {
      const result = await validateSignaturePassword(signatureId, password);
      setValidatePasswordResult(result);
      return result;
    } catch (error) {
      setValidatePasswordError(error);
      throw error;
    } finally {
      setIsValidatingPassword(false);
    }
  };

  const handleSignDocument = async (data: {
    pdfDocument: File;
    password: string;
    signatureId: string;
    pageNumber: number;
    x: number;
    y: number;
    width: number;
    height: number;
  }) => {
    setIsSigningDocument(true);
    setSignDocumentError(null);
    try {
      const result = await signDocument(data);
      setSignDocumentResult(result);
      return result;
    } catch (error) {
      setSignDocumentError(error);
      throw error;
    } finally {
      setIsSigningDocument(false);
    }
  };

  const handleCheckSignatures = async (pdfDocument: File) => {
    setIsCheckingSignatures(true);
    setCheckSignaturesError(null);
    try {
      const result = await checkSignatures(pdfDocument);
      setCheckSignaturesResult(result);
      return result;
    } catch (error) {
      setCheckSignaturesError(error);
      throw error;
    } finally {
      setIsCheckingSignatures(false);
    }
  };

  return {
    createSignature: handleCreateSignature,
    updateSignature: handleUpdateSignature,
    deleteSignature: handleDeleteSignature,
    validatePassword: handleValidatePassword,
    signDocument: handleSignDocument,
    checkSignatures: handleCheckSignatures,
    isCreating,
    isUpdating,
    isDeleting,
    isValidatingPassword,
    isSigningDocument,
    isCheckingSignatures,
    createError,
    updateError,
    deleteError,
    validatePasswordError,
    signDocumentError,
    checkSignaturesError,
    signDocumentResult,
    checkSignaturesResult,
    validatePasswordResult,
  };
};

// Hook for managing single signature details using digital-signatures API
export const useSignatureDetailsAPI = (signatureId: string | null) => {
  const [signatureDetails, setSignatureDetails] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const fetchSignatureDetails = useCallback(async () => {
    if (!signatureId) return;
    
    setLoading(true);
    setError(null);
    try {
      const response = await getSignatureDetails(signatureId);
      setSignatureDetails(response);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [signatureId]);

  useEffect(() => {
    fetchSignatureDetails();
  }, [fetchSignatureDetails]);

  return {
    signatureDetails,
    loading,
    error,
    refetch: fetchSignatureDetails,
  };
};

// Hook for managing single signature details
export const useSignatureDetails = (signatureId: string | null) => {
  const [signature, setSignature] = useState<SignatureResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const fetchSignature = useCallback(async () => {
    if (!signatureId) return;
    
    setLoading(true);
    setError(null);
    try {
      const response = await getSignature({ signatureId });
      setSignature(response);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [signatureId]);

  useEffect(() => {
    fetchSignature();
  }, []);

  return {
    signature,
    loading,
    error,
    refetch: fetchSignature,
  };
};

// Hook for managing user signatures
export const useUserSignatures = (userId: string | null) => {
  const [signatures, setSignatures] = useState<SignatureResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const fetchUserSignatures = useCallback(async () => {
    if (!userId) return;
    
    setLoading(true);
    setError(null);
    try {
      const response = await getUserSignatures({ userId });
      setSignatures(response);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchUserSignatures();
  }, []);

  return {
    signatures,
    loading,
    error,
    refetch: fetchUserSignatures,
  };
};

// Hook for signature health monitoring
export const useSignatureHealth = () => {
  const [health, setHealth] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);

  const checkHealth = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await checkSignatureHealth();
      setHealth(response);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkHealth();
    // Check health every 30 seconds
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  return {
    health,
    loading,
    error,
    refetch: checkHealth,
  };
};

// Hook for e-stamp operations
export const useEStampActions = () => {
  const [isCreating, setIsCreating] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [eStamps, setEStamps] = useState<any[]>([]);
  const [createError, setCreateError] = useState<any>(null);
  const [loadError, setLoadError] = useState<any>(null);

  // Load stamps from localStorage on initialization
  useEffect(() => {
    const loadStoredStamps = () => {
      try {
        const storedStamps = localStorage.getItem('eStamps');
        if (storedStamps) {
          const parsedStamps = JSON.parse(storedStamps);
          console.log('📦 Loaded stamps from localStorage:', parsedStamps);
          setEStamps(parsedStamps);
        }
      } catch (error) {
        console.error('Failed to load stamps from localStorage:', error);
      }
    };

    loadStoredStamps();
  }, []);

  // Save stamps to localStorage whenever eStamps changes
  const saveStampsToStorage = useCallback((stamps: any[]) => {
    try {
      localStorage.setItem('eStamps', JSON.stringify(stamps));
      console.log('💾 Saved stamps to localStorage:', stamps);
    } catch (error) {
      console.error('Failed to save stamps to localStorage:', error);
    }
  }, []);

  const handleCreateEStamp = async (data: EStampRequest) => {
    setIsCreating(true);
    setCreateError(null);
    try {
      const result = await createEStamp(data);
      
      // Add the new stamp to the local list
      const newStamps = [...eStamps, result];
      setEStamps(newStamps);
      saveStampsToStorage(newStamps);
      
      console.log('✅ Stamp created and added to list:', result);
      return result;
    } catch (error) {
      setCreateError(error);
      throw error;
    } finally {
      setIsCreating(false);
    }
  };

  const fetchEStamps = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      // Try to get from API first
      const response = await getEStamp();
      const apiStamps = Array.isArray(response) ? response : [];
      
      // If API returns data, use it; otherwise keep local storage data
      if (apiStamps.length > 0) {
        setEStamps(apiStamps);
        saveStampsToStorage(apiStamps);
      }
      // If no API data and no local stamps, eStamps remains as is (from localStorage)
    } catch (err) {
      console.log('⚠️ API fetch failed, using local storage data');
      setLoadError(err);
    } finally {
      setIsLoading(false);
    }
  }, [saveStampsToStorage]);

  // Clear all stamps (for testing/development)
  const clearEStamps = useCallback(() => {
    setEStamps([]);
    localStorage.removeItem('eStamps');
    console.log('🗑️ Cleared all stamps');
  }, []);

  return {
    createEStamp: handleCreateEStamp,
    eStamps,
    isCreating,
    isLoading,
    createError,
    loadError,
    refetch: fetchEStamps,
    clearEStamps,
  };
};

// Hook for signature form management
export const useSignatureForm = () => {
  const [formData, setFormData] = useState<SignatureFormData>({
    pfxFile: null,
    signatureImage: null,
    password: '',
    type: 'personal',
  });

  const validateForm = (): boolean => {
    if (!formData.pfxFile) return false;
    if (!formData.signatureImage) return false;
    if (!formData.password.trim()) return false;
    if (!formData.type) return false;
    return true;
  };

  const resetForm = () => {
    setFormData({
      pfxFile: null,
      signatureImage: null,
      password: '',
      type: 'personal',
    });
  };

  return {
    formData,
    setFormData,
    validateForm,
    resetForm,
  };
};

// Hook for sign document form management
export const useSignDocumentForm = () => {
  const [formData, setFormData] = useState<SignDocumentFormData>({
    pdfDocument: null,
    password: '',
    signatureId: '',
    pageNumber: 1,
    x: 100,
    y: 100,
    width: 200,
    height: 100,
  });

  const validateForm = (): boolean => {
    if (!formData.pdfDocument) return false;
    if (!formData.password.trim()) return false;
    if (!formData.signatureId) return false;
    if (formData.pageNumber < 1) return false;
    return true;
  };

  const resetForm = () => {
    setFormData({
      pdfDocument: null,
      password: '',
      signatureId: '',
      pageNumber: 1,
      x: 100,
      y: 100,
      width: 200,
      height: 100,
    });
  };

  return {
    formData,
    setFormData,
    validateForm,
    resetForm,
  };
};

// Hook for check signatures form management
export const useCheckSignaturesForm = () => {
  const [formData, setFormData] = useState<CheckSignaturesFormData>({
    pdfDocument: null,
  });

  const validateForm = (): boolean => {
    return !!formData.pdfDocument;
  };

  const resetForm = () => {
    setFormData({
      pdfDocument: null,
    });
  };

  return {
    formData,
    setFormData,
    validateForm,
    resetForm,
  };
}; 