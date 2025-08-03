import api from ".."; // Your configured Axios instance
import toastMessage from '@/utils/common/toastMessage'; // Your toast notification utility

// --- TYPE DEFINITIONS ---

// Describes a single digital signature object
interface Signature {
  signatureId: string;
  type: 'personal' | 'officialRole';
  status: 'active' | 'pending' | 'expired';
  userId: string;
  createdAt: string;
  expiresAt: string;
  certificateInfo: {
    issuerDN: string;
    serialNumber: string;
    validFrom: string;
    validTo: string;
    fingerprint: string;
  };
}

// Response for getting a list of signatures for a user
interface UserSignaturesResponse {
  success: boolean;
  count: number;
  signatures: Signature[];
}

// Response for getting the details of one signature
interface SignatureDetailsResponse {
  success: boolean;
  data: Signature;
}

// Parameters for the updateSignature function
interface UpdateSignatureParams {
  signatureId: string;
  pfxFile: File;
  signatureImage: File;
  password: string;
}

// Parameters for the signPdfDocument function
interface SignPdfParams {
  pdfDocument: File;
  password: string;
  signatureId: string;
  pageNumber: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

// --- API FUNCTIONS ---

/**
 * 1. Get All Signatures for a User
 * @param userId - The ID of the user whose signatures to fetch.
 * @returns A promise that resolves to the user's signatures response.
 */
export const getSignaturesByUser = async (userId: string): Promise<UserSignaturesResponse> => {
  try {
    const response = await api.get(`/digital-signatures/user/${userId}`);
    return response.data;
  } catch (error: any) {
    toastMessage('error', 'Failed to fetch user signatures.');
    throw error;
  }
};

/**
 * 2. Get Signature Details
 * @param signatureId - The unique ID of the signature to fetch.
 * @returns A promise that resolves to the signature's details.
 */
export const getSignatureDetails = async (signatureId: string): Promise<SignatureDetailsResponse> => {
  try {
    const response = await api.get(`/digital-signatures/${signatureId}`);
    return response.data;
  } catch (error: any) {
    toastMessage('error', 'Failed to fetch signature details.');
    throw error;
  }
};


export const deleteSignature = async (signatureId: string): Promise<SignatureDetailsResponse> => {
  try {
    const response = await api.delete(`/digital-signatures/${signatureId}`);
    return response.data;
  } catch (error: any) {
    toastMessage('error', 'Failed to fetch signature details.');
    throw error;
  }
};


/**
 * 3. Update Signature
 * @param params - The signature ID and files needed for the update.
 * @returns A promise that resolves to the API confirmation response.
 */
export const updateSignature = async (params: UpdateSignatureParams): Promise<SignatureDetailsResponse> => {
  const { signatureId, pfxFile, signatureImage, password } = params;
  const formData = new FormData();
  formData.append('pfxFile', pfxFile);
  formData.append('signatureImage', signatureImage);
  formData.append('password', password);

  try {
    const response = await api.put(`/digital-signatures/${signatureId}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    toastMessage('success', 'Signature updated successfully!');
    return response.data;
  } catch (error: any) {
    toastMessage('error', 'Failed to update signature.');
    throw error;
  }
};

/**
 * 4. Sign a PDF Document
 * @param params - The document, signature details, and placement coordinates.
 * @returns A promise that resolves to a Blob of the signed PDF.
 */
export const signPdfDocument = async (params: SignPdfParams): Promise<Blob> => {
  const formData = new FormData();
  formData.append('pdfDocument', params.pdfDocument);
  formData.append('password', params.password);
  formData.append('signatureId', params.signatureId);
  formData.append('pageNumber', String(params.pageNumber));
  formData.append('x', String(params.x));
  formData.append('y', String(params.y));
  formData.append('width', String(params.width));
  formData.append('height', String(params.height));

  try {
    const response = await api.post('/digital-signatures/sign', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      responseType: 'blob', // Important for receiving a file
    });
    return response.data;
  } catch (error: any) {
    toastMessage('error', 'Failed to sign the document.');
    throw error;
  }
};

/**
 * 5. Check Signatures in a PDF
 * @param pdfDocument - The PDF file to check.
 * @returns A promise that resolves to the signature validation results.
 */
export const checkPdfSignatures = async (pdfDocument: File): Promise<any> => {
  const formData = new FormData();
  formData.append('pdfDocument', pdfDocument);

  try {
    const response = await api.post('/digital-signatures/check', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  } catch (error: any) {
    toastMessage('error', 'Failed to check PDF signatures.');
    throw error;
  }
};

/**
 * 6. Validate Signature Password
 * @param signatureId - The ID of the signature to validate.
 * @param password - The password to check.
 * @returns A promise that resolves to true if the password is valid.
 */
export const validateSignaturePassword = async (signatureId: string, password: string): Promise<boolean> => {
  try {
    const response = await api.post(`/digital-signatures/${signatureId}/validate-password`, {
      password,
    });
    return response.data.valid;
  } catch (error: any) {
    toastMessage('error', 'Invalid password.');
    throw error;
  }
};

/**
 * 7. Get Signature Image
 * @param signatureId - The ID of the signature whose image to fetch.
 * @returns A promise that resolves to a Blob of the signature image.
 */
export const getSignatureImage = async (signatureId: string): Promise<Blob> => {
  try {
    const response = await api.get(`/digital-signatures/${signatureId}/image`, {
      responseType: 'blob', // Important for receiving an image
    });
    return response.data;
  } catch (error: any) {
    toastMessage('error', 'Failed to load signature image.');
    throw error;
  }
};