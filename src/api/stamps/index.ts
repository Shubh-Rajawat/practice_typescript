import api from ".."; // Your configured Axios instance
import toastMessage from '@/utils/common/toastMessage'; // Your toast notification utility

// --- TYPE DEFINITIONS for E-Stamps ---

// Describes a single e-stamp object
interface EStamp {
  stampId: string;
  type: 'notaryStamp' | 'officialStamp'; // Add other types as needed
  userId: string;
  createdAt: string;
  expiresAt?: string; // Optional based on your API response
  // Add other relevant fields from your e-stamp object
}

// Response for getting a list of stamps for a user
interface UserEStampsResponse {
  success: boolean;
  count: number;
  stamps: EStamp[];
}

// Response for getting the details of one stamp
interface EStampDetailsResponse {
  success: boolean;
  data: EStamp;
}

// Parameters for creating a new e-stamp
interface CreateEStampParams {
  pfxFile: File;
  stampImage: File;
  password: string;
  userId: string;
  type: 'notaryStamp' | 'officialStamp';
}

// Parameters for updating an e-stamp
interface UpdateEStampParams {
  stampId: string;
  pfxFile?: File;
  stampImage?: File;
  password?: string;
}

// Parameters for stamping a PDF document
interface StampPdfParams {
  pdfDocument: File;
  password: string;
  stampId: string;
  pageNumber?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}

// Parameters for generating a new e-stamp visual
interface GenerateEStampParams {
    institutionName: string;
    fontSize: string;
    fontColor: string;
    textRadius: string;
}


// --- E-STAMP API FUNCTIONS ---

/**
 * 1. Create a new E-Stamp
 * @param params - The files and data needed to create the stamp.
 * @returns A promise that resolves to the newly created e-stamp details.
 */
export const createEStamp = async (params: CreateEStampParams): Promise<EStampDetailsResponse> => {
  const formData = new FormData();
  formData.append('pfxFile', params.pfxFile);
  formData.append('stampImage', params.stampImage);
  formData.append('password', params.password);
  formData.append('userId', params.userId);
  formData.append('type', params.type);

  try {
    const response = await api.post('/e-stamps', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    toastMessage('success', 'E-Stamp created successfully!');
    return response.data;
  } catch (error: any) {
    toastMessage('error', 'Failed to create e-stamp.');
    throw error;
  }
};

/**
 * 2. Get E-Stamp by ID
 * @param stampId - The unique ID of the e-stamp to fetch.
 * @returns A promise that resolves to the e-stamp's details.
 */
export const getEStampById = async (stampId: string): Promise<EStampDetailsResponse> => {
  try {
    const response = await api.get(`/e-stamps/${stampId}`);
    return response.data;
  } catch (error: any) {
    toastMessage('error', 'Failed to fetch e-stamp details.');
    throw error;
  }
};

/**
 * 3. Update E-Stamp
 * @param params - The stamp ID and optional files for the update.
 * @returns A promise that resolves to the API confirmation response.
 */
export const updateEStamp = async (params: UpdateEStampParams): Promise<EStampDetailsResponse> => {
  const { stampId, pfxFile, stampImage, password } = params;
  const formData = new FormData();
  if (pfxFile) formData.append('pfxFile', pfxFile);
  if (stampImage) formData.append('stampImage', stampImage);
  if (password) formData.append('password', password);

  try {
    const response = await api.put(`/e-stamps/${stampId}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    toastMessage('success', 'E-Stamp updated successfully!');
    return response.data;
  } catch (error: any) {
    toastMessage('error', 'Failed to update e-stamp.');
    throw error;
  }
};

/**
 * 4. Delete E-Stamp
 * @param stampId - The ID of the e-stamp to delete.
 */
export const deleteEStamp = async (stampId: string): Promise<void> => {
  try {
    await api.delete(`/e-stamps/${stampId}`);
    toastMessage('success', 'E-Stamp deleted successfully.');
  } catch (error: any) {
    toastMessage('error', 'Failed to delete e-stamp.');
    throw error;
  }
};

/**
 * 5. Stamp a PDF Document
 * @param params - The document, stamp details, and placement coordinates.
 * @returns A promise that resolves to a Blob of the stamped PDF.
 */
export const stampPdfDocument = async (params: StampPdfParams): Promise<Blob> => {
  const formData = new FormData();
  formData.append('pdfDocument', params.pdfDocument);
  formData.append('password', params.password);
  formData.append('stampId', params.stampId);
  if (params.pageNumber) formData.append('pageNumber', String(params.pageNumber));
  if (params.x) formData.append('x', String(params.x));
  if (params.y) formData.append('y', String(params.y));
  if (params.width) formData.append('width', String(params.width));
  if (params.height) formData.append('height', String(params.height));

  try {
    const response = await api.post('/e-stamps/stamp', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      responseType: 'blob',
    });
    return response.data;
  } catch (error: any) {
    toastMessage('error', 'Failed to stamp the document.');
    throw error;
  }
};

/**
 * 6. Check Stamps in a PDF
 * @param pdfDocument - The PDF file to check.
 * @returns A promise that resolves to the stamp validation results.
 */
export const checkPdfStamps = async (pdfDocument: File): Promise<any> => {
  const formData = new FormData();
  formData.append('pdfDocument', pdfDocument);

  try {
    const response = await api.post('/e-stamps/check', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (error: any) {
    toastMessage('error', 'Failed to check PDF for stamps.');
    throw error;
  }
};

/**
 * 7. Validate E-Stamp Password
 * @param stampId - The ID of the stamp to validate.
 * @param password - The password to check.
 * @returns A promise that resolves to true if the password is valid.
 */
export const validateEStampPassword = async (stampId: string, password: string): Promise<boolean> => {
  try {
    const response = await api.post(`/e-stamps/${stampId}/validate-password`, {
      password,
    });
    return response.data.valid;
  } catch (error: any) {
    toastMessage('error', 'Invalid password.');
    throw error;
  }
};

/**
 * 8. Get All E-Stamps for a User
 * @param userId - The ID of the user whose stamps to fetch.
 * @returns A promise that resolves to the user's stamps response.
 */
export const getEStampsByUser = async (userId: string): Promise<UserEStampsResponse> => {
  try {
    const response = await api.get(`/e-stamps/user/${userId}`);
    console.log("response",{response})
    return response.data;
  } catch (error: any) {
    toastMessage('error', 'Failed to fetch user e-stamps.');
    throw error;
  }
};

/**
 * 9. Get E-Stamp Image
 * @param stampId - The ID of the stamp whose image to fetch.
 * @returns A promise that resolves to a Blob of the stamp image.
 */
export const getEStampImage = async (stampId: string): Promise<Blob> => {
  try {
    const response = await api.get(`/e-stamps/${stampId}/image`, {
      responseType: 'blob',
    });
    return response.data;
  } catch (error: any) {
    toastMessage('error', 'Failed to load stamp image.');
    throw error;
  }
};

/**
 * 10. Generate a new E-Stamp Image
 * @param params - The parameters for generating the stamp visual.
 * @returns A promise that resolves to a Blob of the generated stamp image.
 */
export const generateEStampImage = async (params: GenerateEStampParams): Promise<Blob> => {
    try {
      const response = await api.post('/e-stamps/estamp/generate', params, {
        responseType: 'blob',
      });
      return response.data;
    } catch (error: any) {
      toastMessage('error', 'Failed to generate e-stamp image.');
      throw error;
    }
  };


  export const signPdfDocument = async (data: {
    pdfDocument: File;
    password: string;
    signatureId: string;
    pageNumber: number;
    x: number;
    y: number;
    width: number;
    height: number;
  }): Promise<Blob> => {
    try {
      // Validate input parameters
      if (!data.pdfDocument || data.pdfDocument.size === 0) {
        throw new Error('Invalid PDF document: file is empty or missing');
      }
      if (!data.password || data.password.length === 0) {
        throw new Error('Invalid password: password is required');
      }
      if (!data.signatureId || data.signatureId.length === 0) {
        throw new Error('Invalid EStamp ID: stampId is required');
      }
      if (data.pageNumber < 1) {
        throw new Error('Invalid page number: must be 1 or greater');
      }
      if (data.x < 0 || data.y < 0 || data.width <= 0 || data.height <= 0) {
        throw new Error(`Invalid coordinates: x=${data.x}, y=${data.y}, width=${data.width}, height=${data.height}`);
      }
  
      // Validate signature password before attempting to sign
      console.log('🔍 Validating signature password...');
      try {
        const validation = await validateEStampPassword(data.signatureId, data.password);
        if (!validation) {
          throw new Error('Invalid stampId password. Please check your password and try again.');
        }
      } catch (validationError: any) {
        console.error('❌ Signature validation failed:', validationError);
        if (validationError.message.includes('Invalid stampId password')) {
          throw validationError;
        } else {
          throw new Error('Failed to validate stampId. Please check your stampId and password.');
        }
      }
  
      const formData = new FormData();
      formData.append('pdfDocument', data.pdfDocument, data.pdfDocument.name);
      formData.append('password', data.password);
      formData.append('stampId', data.signatureId);
      formData.append('pageNumber', data.pageNumber.toString());
      formData.append('x', data.x.toString());
      formData.append('y', data.y.toString());
      formData.append('width', data.width.toString());
      formData.append('height', data.height.toString());
  
      // Debug FormData contents
      console.log('📋 FormData contents:');
      for (let [key, value] of formData.entries()) {
        if (key === 'pdfDocument') {
          console.log(`  ${key}: File(${(value as File).name}, ${(value as File).size} bytes)`);
        } else {
          console.log(`  ${key}: ${value}`);
        }
      }
  
      console.log('📤 Sending request to /digital-signatures/sign endpoint');
  
      // Try the correct endpoint pattern based on other API calls
      const response = await api.post('/e-stamps/stamp', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        responseType: 'blob', // Important for receiving PDF blob
      });
  
      console.log('✅ PDF stamp successful, response size:', response.data.size);
      return response.data;
    } catch (error: any) {
      console.error('❌ Failed to sign PDF document:', error);
      
      if (error.response) {
        console.error('📋 Error details:', {
          status: error.response.status,
          statusText: error.response.statusText,
          data: error.response.data,
          headers: error.response.headers
        });
        
        // Try to get more specific error message from response
        if (error.response.data instanceof Blob) {
          try {
            const text = await error.response.data.text();
            const errorData = JSON.parse(text);
            console.error('📋 Parsed error data:', errorData);
            throw new Error(errorData.message || 'Failed to sign document');
          } catch (parseError) {
            console.error('❌ Could not parse error response');
          }
        }
      }
      
      throw new Error(error.message || 'Failed to sign PDF document');
    }
  };