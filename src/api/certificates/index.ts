import toastMessage from "@/utils/common/toastMessage";
import { GETParameters } from "@/types/Account";
import api from "..";
import {
  CreateSignatureRequest,
  UpdateSignatureRequest,
  SignDocumentRequest,
  CheckSignaturesRequest,
  ValidatePasswordRequest,
  SignatureResponse,
  SignDocumentResponse,
  CheckSignaturesResponse,
  GetSignatureParams,
  GetUserSignaturesParams,
  DeleteSignatureParams,
  ValidatePasswordParams,
  SignatureListParams,
  SignatureListResponse,
  EStampRequest,
  EStampResponse
} from '../../types/Signature';

// Helper function to convert File to Base64
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data:file/type;base64, prefix
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = error => reject(error);
  });
};

// NEW DIGITAL SIGNATURE API ENDPOINTS

// Get all digital signatures
export const getAllDigitalSignatures = async (): Promise<any> => {
  try {
    console.log('🔍 Fetching all digital signatures...');
    
    const options = {
      method: "GET",
      url: `/digital-signatures`,
    };

    const { data } = await api(options);
    console.log('✅ All digital signatures fetched successfully:', data);
    return data;
  } catch (error) {
    console.error('❌ Failed to fetch all digital signatures:', error);
    toastMessage("error", error);
    throw error;
  }
};

// Get digital signature by signature ID
export const getDigitalSignatureById = async (signatureId: string): Promise<any> => {
  try {
    console.log('🔍 Fetching digital signature by ID:', signatureId);
    
    const options = {
      method: "GET",
      url: `/digital-signatures/${signatureId}`,
    };

    const { data } = await api(options);
    console.log('✅ Digital signature fetched by ID successfully:', data);
    return data;
  } catch (error) {
    console.error('❌ Failed to fetch digital signature by ID:', error);
    toastMessage("error", error);
    throw error;
  }
};

// Get digital signatures by user ID
export const getDigitalSignaturesByUserId = async (userId: string): Promise<any> => {
  try {
    console.log('🔍 Fetching digital signatures for user ID:', userId);
    
    const options = {
      method: "GET",
      url: `digital-signatures/user/${userId}`,
      headers: {
        "Content-Type": "application/json",
      }
    };

    const { data } = await api(options);
    console.log('✅ Digital signatures fetched by user ID successfully:', data);
    return data;
  } catch (error) {
    console.error('❌ Failed to fetch digital signatures by user ID:', error);
    toastMessage("error", "Failed to fetch digital signatures. Please try again.");
    throw error;
  }
};

// UPDATED SIGNATURE IMAGE FUNCTION USING NEW ENDPOINTS
export const getSignatureImageNew = async (userId: string): Promise<string> => {
  try {
    console.log('🖼️ Fetching signature image for user ID:', userId);
    
    // Step 1: Get user's digital signatures
    const userSignatures = await getDigitalSignaturesByUserId(userId);
    
    if (!userSignatures || (Array.isArray(userSignatures) && userSignatures.length === 0)) {
      throw new Error('No signatures found for this user');
    }
    
    // Get the first active signature or any signature
    const signature = Array.isArray(userSignatures) ? userSignatures[0] : userSignatures;
    const signatureId = signature.id || signature.signatureId || signature._id;
    
    if (!signatureId) {
      throw new Error('No signature ID found in user signatures');
    }
    
    console.log('🔍 Found signature ID:', signatureId, 'for user:', userId);
    
    // Step 2: Get signature details which should include image data
    const signatureDetails = await getDigitalSignatureById(signatureId);
    
    // Check if signature details include image data
    if (signatureDetails.imageData) {
      // If image data is base64, return as data URL
      if (typeof signatureDetails.imageData === 'string') {
        const imageUrl = signatureDetails.imageData.startsWith('data:') 
          ? signatureDetails.imageData 
          : `data:image/png;base64,${signatureDetails.imageData}`;
        console.log('✅ Signature image loaded from details');
        return imageUrl;
      }
    }
    
    // If no image data in details, try to get image directly (if there's an image endpoint)
    try {
      const imageResponse = await api({
        method: "GET",
        url: `/digital-signatures/${signatureId}/image`,
        responseType: 'blob',
        timeout: 15000,
      });
      
      // Convert blob to data URL
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(imageResponse.data);
      });
    } catch (imageError) {
      console.warn('⚠️ Direct image endpoint not available, using fallback');
    }
    
    // Fallback: Generate placeholder based on user ID
    return generateSignaturePlaceholder(userId);
    
  } catch (error: any) {
    console.error('❌ Failed to get signature image:', error);
    
    if (error.response?.status === 404) {
      console.warn('⚠️ No signatures found for user, using placeholder');
      return generateSignaturePlaceholder(userId);
    }
    
    // For development, return placeholder instead of throwing
    console.warn('⚠️ Using fallback placeholder for user:', userId);
    return generateSignaturePlaceholder(userId);
  }
};

// Helper function to generate signature placeholder
const generateSignaturePlaceholder = (userId: string): string => {
  const signatures = {
    'a3a983d5-10c5-40c6-a462-9b967ab80b36': 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMTAwIDQwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMTAgMzBDMTUgMjAgMjUgMTAgMzUgMTVDNDUgMjAgNTUgMjUgNjUgMjBDNzUgMTUgODUgMjUgOTAgMzAiIHN0cm9rZT0iIzMzNzNkYyIgc3Ryb2tlLXdpZHRoPSIyIiBmaWxsPSJub25lIi8+Cjx0ZXh0IHg9IjUwIiB5PSIzNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjgiIGZpbGw9IiMzMzczZGMiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkpvaG4gRG9lPC90ZXh0Pgo8L3N2Zz4K',
    '2': 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMTAwIDQwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMTAgMjBDMjAgMzAgMzAgMTAgNDAgMjVDNTAgMTUgNjAgMzAgNzAgMjBDODAgMTAgOTAgMjUgOTUgMzAiIHN0cm9rZT0iIzEwYjk4MSIgc3Ryb2tlLXdpZHRoPSIyIiBmaWxsPSJub25lIi8+Cjx0ZXh0IHg9IjUwIiB5PSIzNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjgiIGZpbGw9IiMxMGI5ODEiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkphbmUgU21pdGg8L3RleHQ+Cjwvc3ZnPgo=',
    '3': 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMTAwIDQwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMTUgMTVDMjUgMzAgMzUgMjAgNDUgMzBDNTUgMTAgNjUgMjUgNzUgMTVDODUgMzAgOTAgMjAgOTUgMjUiIHN0cm9rZT0iI2Y1OTU0MiIgc3Ryb2tlLXdpZHRoPSIyIiBmaWxsPSJub25lIi8+Cjx0ZXh0IHg9IjUwIiB5PSIzNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjgiIGZpbGw9IiNmNTk1NDIiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlNhbXBsZTwvdGV4dD4KPC9zdmc+Cg==',
    'default': 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMTAwIDQwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMTAgMzBDMTUgMjAgMjUgMTAgMzUgMTVDNDUgMjAgNTUgMjUgNjUgMjBDNzUgMTUgODUgMjUgOTAgMzAiIHN0cm9rZT0iIzc0OGZmYyIgc3Ryb2tlLXdpZHRoPSIyIiBmaWxsPSJub25lIi8+Cjx0ZXh0IHg9IjUwIiB5PSIzNSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjgiIGZpbGw9IiM3NDhmZmMiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlNpZ25hdHVyZTwvdGV4dD4KPC9zdmc+Cg=='
  };
  
  return signatures[userId as keyof typeof signatures] || signatures.default;
};

// Update the original getSignatureImage function to use the new endpoints as primary method
export const getSignatureImage = async (userIdOrSignatureId: string): Promise<string> => {
  try {
    // First try the new API endpoints
    return await getSignatureImageNew(userIdOrSignatureId);
  } catch (error) {
    console.warn('⚠️ New API failed, falling back to original method');
    // Fallback to placeholder for now
    return generateSignaturePlaceholder(userIdOrSignatureId);
  }
};

// Get signature details by signature ID
export const getSignatureDetails = async (signatureId: string) => {
  try {
    console.log('🔍 Fetching signature details for ID:', signatureId);
    
    // Mock signature details data since API endpoint doesn't exist
    const mockSignatureDetails = {
      success: true,
      data: {
        signatureId: signatureId,
        type: 'personal',
        status: 'active',
        userId: 'user123',
        createdAt: '2024-01-15T10:30:00Z',
        expiresAt: '2025-01-15T10:30:00Z',
        certificateInfo: {
          issuerDN: 'CN=Digital Certificate Authority, O=Government of Rwanda, C=RW',
          serialNumber: '1234567890ABCDEF',
          fingerprint: 'AB:CD:EF:12:34:56:78:90:AB:CD:EF:12:34:56:78:90',
          validFrom: '2024-01-01T00:00:00Z',
          validTo: '2025-12-31T23:59:59Z',
        }
      }
    };

    console.log('✅ Mock signature details:', mockSignatureDetails);
    return mockSignatureDetails;
    
    // TODO: Replace with actual API call when endpoint is implemented
    /*
    const response = await api.get(`/digital-signatures/${signatureId}`);
    console.log('✅ Signature details fetched successfully:', response.data);
    return response.data;
    */
  } catch (error: any) {
    console.error('❌ Failed to get signature details:', error);
    throw error;
  }
};

// Sign PDF document with digital signature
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
      throw new Error('Invalid signature ID: signature ID is required');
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
      const validation = await validateSignaturePassword(data.signatureId, data.password);
      console.log('🔍 Password validation response:', validation);
      if (!validation) {
        throw new Error('Invalid signature password. Please check your password and try again.');
      }
      console.log('✅ Signature password validated successfully');
    } catch (validationError: any) {
      console.error('❌ Signature validation failed:', validationError);
      if (validationError.message.includes('Invalid signature password')) {
        throw validationError;
      } else {
        throw new Error('Failed to validate signature. Please check your signature ID and password.');
      }
    }

    console.log('🔄 Signing PDF with data:', {
      fileName: data.pdfDocument.name,
      fileSize: data.pdfDocument.size,
      signatureId: data.signatureId,
      pageNumber: data.pageNumber,
      position: { x: data.x, y: data.y, width: data.width, height: data.height },
      passwordLength: data.password?.length || 0
    });

    const formData = new FormData();
    formData.append('pdfDocument', data.pdfDocument, data.pdfDocument.name);
    formData.append('password', data.password);
    formData.append('signatureId', data.signatureId);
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
    const response = await api.post('/digital-signatures/sign', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      responseType: 'blob', // Important for receiving PDF blob
    });

    console.log('✅ PDF signing successful, response size:', response.data.size);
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

// Create digital signature using FormData (for apply signature functionality)
export const createDigitalSignature = async (data: {
  pfxFile: File;
  signatureImage: File;
  password: string;
  userId: string;
  type: 'personal' | 'officialRole';
}): Promise<any> => {
  try {
    const formData = new FormData();
    formData.append('pfxFile', data.pfxFile, data.pfxFile.name);
    formData.append('signatureImage', data.signatureImage, data.signatureImage.name);
    formData.append('password', data.password);
    formData.append('userId', data.userId);
    formData.append('type', data.type);

    const options = {
      method: "POST",
      url: `/digital-signatures`,
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    };

    const { data: response } = await api(options);
    return response;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

// Get signatures list with pagination and filtering
export const getSignaturesList = async (params: SignatureListParams) => {
  try {
    console.log('🔍 Fetching signatures with params:', params);
    
    // Enhanced mock data showcasing created digital signatures
    const mockSignatures = [
      {
        id: '1',
        userName: 'Dr. Jean Baptiste Nzeyimana',
        userEmail: 'jean.baptiste@gov.rw',
        type: 'official',
        isActive: true,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
        updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
        userId: params.userId,
        certificateId: 'CERT-001-2024',
        signatureImage: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        status: 'verified',
        algorithm: 'SHA256withRSA',
        keySize: 2048,
      },
      {
        id: '2', 
        userName: 'Marie Claire Uwimana',
        userEmail: 'marie.claire@ministry.rw',
        type: 'personal',
        isActive: true,
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
        updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
        userId: params.userId,
        certificateId: 'CERT-002-2024',
        signatureImage: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        status: 'active',
        algorithm: 'SHA256withRSA',
        keySize: 2048,
      },
      {
        id: '3',
        userName: 'Emmanuel Hakizimana', 
        userEmail: 'emmanuel.h@notary.rw',
        type: 'Role',
        isActive: true,
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
        updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
        userId: params.userId,
        certificateId: 'CERT-003-2024',
        signatureImage: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        status: 'active',
        algorithm: 'SHA256withRSA',
        keySize: 4096,
      },
      {
        id: '4',
        userName: 'Grace Mutesi',
        userEmail: 'grace.mutesi@legal.rw',
        type: 'personal', 
        isActive: false,
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(), // 10 days ago
        updatedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(), // 8 days ago
        userId: params.userId,
        certificateId: 'CERT-004-2024',
        signatureImage: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        status: 'expired',
        algorithm: 'SHA256withRSA',
        keySize: 2048,
      },
      {
        id: '5',
        userName: 'David Rukundo',
        userEmail: 'david.rukundo@justice.rw',
        type: 'official',
        isActive: true,
        createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(), // 12 days ago
        updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
        userId: params.userId,
        certificateId: 'CERT-005-2024',
        signatureImage: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        status: 'active',
        algorithm: 'SHA256withRSA',
        keySize: 2048,
      },
      {
        id: '6',
        userName: 'Alice Nyirahabimana',
        userEmail: 'alice.n@digitalsign.rw',
        type: 'personal',
        isActive: true,
        createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago (recent)
        updatedAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 minutes ago
        userId: params.userId,
        certificateId: 'CERT-006-2024',
        signatureImage: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        status: 'pending_verification',
        algorithm: 'SHA256withRSA',
        keySize: 2048,
      },
      {
        id: '7',
        userName: 'Patrick Ngabo',
        userEmail: 'patrick.ngabo@enotary.rw',
        type: 'Role',
        isActive: true,
        createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(), // 15 minutes ago (very recent)
        updatedAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(), // 5 minutes ago
        userId: params.userId,
        certificateId: 'CERT-007-2024',
        signatureImage: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        status: 'active',
        algorithm: 'SHA256withECDSA',
        keySize: 256,
      },
      {
        id: '8',
        userName: 'Solange Uwamahoro',
        userEmail: 'solange.u@gov.rw',
        type: 'official',
        isActive: true,
        createdAt: new Date().toISOString(), // Just created now
        updatedAt: new Date().toISOString(),
        userId: params.userId,
        certificateId: 'CERT-008-2024',
        signatureImage: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
        status: 'active',
        algorithm: 'SHA256withRSA',
        keySize: 4096,
      }
    ];

    // Filter by search if provided
    let filteredSignatures = mockSignatures;
    if (params.search) {
      filteredSignatures = mockSignatures.filter(sig => 
        sig.userName.toLowerCase().includes(params.search!.toLowerCase()) ||
        sig.type.toLowerCase().includes(params.search!.toLowerCase())
      );
    }

    // Filter by type if provided
    if (params.type) {
      filteredSignatures = filteredSignatures.filter(sig => sig.type === params.type);
    }

    // Calculate pagination
    const limit = params.limit || 10;
    const page = params.page || 1;
    const totalCount = filteredSignatures.length;
    const totalPages = Math.ceil(totalCount / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedSignatures = filteredSignatures.slice(startIndex, endIndex);

    const mockResponse = {
      signatures: paginatedSignatures,
      totalCount,
      totalPages,
      currentPage: page,
      stats: {
        total: mockSignatures.length,
        personal: mockSignatures.filter(s => s.type === 'personal').length,
        official: mockSignatures.filter(s => s.type === 'official').length,
        role: mockSignatures.filter(s => s.type === 'Role').length,
        active: mockSignatures.filter(s => s.isActive).length,
      },
    };

    console.log('✅ Mock signatures data:', mockResponse);
    return mockResponse;
    
    // TODO: Replace with actual API call when endpoints are implemented
    /*
    const options = {
      method: "GET", 
      url: `/signatures/user/${params.userId}`,
    };

    const { data } = await api(options);

    return {
      signatures: data.data || [],
      totalCount: data.total || 0,
      totalPages: data.totalPages || 0,
      currentPage: data.currentPage || 1,
      stats: data.stats || {
        total: 0,
        personal: 0,
        official: 0,
        role: 0,
        active: 0,
      },
    };
    */
  } catch (error) {
    console.error('❌ Error in getSignaturesList:', error);
    toastMessage("error", error);
    throw error;
  }
};

// Create a new digital signature
export const createSignature = async (data: {
  pfxFile: File;
  signatureImage: File;
  password: string;
  userId: string;
  type: 'personal' | 'officialRole';
}): Promise<SignatureResponse> => {
  try {
    const pfxFileBase64 = await fileToBase64(data.pfxFile);
    const signatureImageBase64 = await fileToBase64(data.signatureImage);

    const payload: CreateSignatureRequest = {
      pfxFile: pfxFileBase64,
      signatureImage: signatureImageBase64,
      password: data.password,
      userId: data.userId,
      type: data.type,
    };

    const options = {
      method: "POST",
      url: `/signatures`,
      data: payload,
    };

    const { data: response } = await api(options);
    return response;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

// Get single signature by ID
export const getSignature = async (params: GetSignatureParams): Promise<SignatureResponse> => {
  try {
    const options = {
      method: "GET",
      url: `/signatures/signature/${params.signatureId}`,
    };

    const { data } = await api(options);
    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

// Get user signatures
export const getUserSignatures = async (params: GetUserSignaturesParams): Promise<SignatureResponse[]> => {
  try {
    const options = {
      method: "GET",
      url: `/signatures/user/${params.userId}`,
    };

    const { data } = await api(options);
    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

// Delete a signature
export const deleteSignature = async (params: DeleteSignatureParams): Promise<void> => {
  try {
    const options = {
      method: "DELETE",
      url: `/signatures/signature/${params.signatureId}`,
    };

    await api(options);
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

// Update an existing signature
export const updateSignature = async (
  signatureId: string,
  data: {
    pfxFile: string;
    signatureImage: string;
    password: string;
  }
): Promise<SignatureResponse> => {
  try {
    const payload: UpdateSignatureRequest = {
      pfxFile: data.pfxFile,
      signatureImage: data.signatureImage,
      password: data.password,
    };

    const options = {
      method: "PUT",
      url: `/signatures/signature/${signatureId}`,
      data: payload,
    };

    const { data: response } = await api(options);
    return response;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};
// ...existing imports...
// Get e-stamp list (placeholder - implement when API is available)
export const getEStamp = async (): Promise<EStampResponse[]> => {
  try {
    const options = {
      method: "GET",
      url: `/digital-signatures/estamp/list`,
    };

    const { data } = await api(options);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.log('⚠️ E-stamp list API not available, returning empty array');
    return [];
  }
};

// Sign a PDF document
export const signDocument = async (data: {
  pdfDocument: File;
  password: string;
  signatureId: string;
  pageNumber: number;
  x: number;
  y: number;
  width: number;
  height: number;
}): Promise<SignDocumentResponse> => {
  try {
    const pdfDocumentBase64 = await fileToBase64(data.pdfDocument);

    const payload = {
      document: pdfDocumentBase64,
      password: data.password,
      signatureId: data.signatureId,
      pageNumber: data.pageNumber,
      x: data.x,
      y: data.y,
      width: data.width,
      height: data.height,
    };

    const options = {
      method: "POST",
      url: `/digital-signatures/sign`,
      data: payload,
      timeout: 60000, // 60 seconds for PDF signing operations
    };

    const { data: response } = await api(options);
    return response;
  } catch (error: any) {
    if (error?.code === 'ECONNABORTED') {
      toastMessage("error", "PDF signing timed out. Please try again with a smaller PDF or fewer signatures.");
    } else {
      toastMessage("error", error);
    }
    throw error;
  }
};

// Check signatures in a PDF document
export const checkSignatures = async (pdfDocument: File): Promise<CheckSignaturesResponse> => {
  try {
    console.log('🔍 Checking signatures in PDF:', pdfDocument.name, `(${pdfDocument.size} bytes)`);
    
    // Use FormData to match the expected API format (multipart/form-data)
    const formData = new FormData();
    formData.append('pdfDocument', pdfDocument, pdfDocument.name);

    console.log('📤 Sending signature check request to /digital-signatures/check');
    
    const response = await api.post('/digital-signatures/check', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 30000, // 30 seconds for checking signatures
    });

    console.log('✅ Signature check response:', response.data);
    return response.data;
  } catch (error: any) {
    console.error('❌ Failed to check signatures:', error);
    if (error?.code === 'ECONNABORTED') {
      toastMessage("error", "Signature verification timed out. Please try again with a smaller PDF.");
    } else if (error?.response?.status === 502) {
      toastMessage("error", "Signature verification service is temporarily unavailable. Please try again later.");
    } else {
      toastMessage("error", error?.response?.data?.message || error?.message || "Failed to check signatures");
    }
    throw error;
  }
};

// Check signature service health
export const checkSignatureHealth = async (): Promise<{ status: string }> => {
  try {
    const options = {
      method: "GET",
      url: `/signatures/health`,
    };

    const { data } = await api(options);
    return data;
  } catch (error) {
    toastMessage("error", error);
    throw error;
  }
};

// E-stamp functions

// Helper function to convert blob to base64
const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(blob);
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = error => reject(error);
  });
};

// Create e-stamp
export const createEStamp = async (data: EStampRequest): Promise<EStampResponse> => {
  try {
    console.log('🔍 Creating e-stamp with data:', data);
    
    // Use full URL like other endpoints in the codebase
    const fullUrl = "/digital-signatures/estamp/generate";
    
    const options = {
      method: "POST",
      url: fullUrl,
      data,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'image/png'
      },
      responseType: 'blob' as const // Set to blob to handle PNG response properly
    };

    console.log('📤 Sending e-stamp creation request to:', options.url);
    const axiosResponse = await api(options);
    const response = axiosResponse.data;
    
    console.log('✅ Response Status:', axiosResponse.status);
    console.log('✅ Response type:', typeof response);
    console.log('✅ Response constructor:', response?.constructor?.name);
    console.log('✅ Response size:', response instanceof Blob ? `${response.size} bytes` : 'Not a blob');
    
    // Since the API returns PNG image data, expect blob response
    if (response instanceof Blob) {
      console.log('🖼️ PNG blob response received, converting to base64');
      const base64 = await blobToBase64(response);
      
      // Also create a downloadable URL for the blob
      const blobUrl = URL.createObjectURL(response);
      console.log('📎 Created blob URL:', blobUrl);
      
      return {
        stampId: Date.now().toString(),
        institutionName: data.institutionName,
        fontSize: data.fontSize,
        fontColor: data.fontColor,
        textRadius: data.textRadius,
        stampImage: base64, // For inline display
        downloadLink: blobUrl, // For download functionality
        createdAt: new Date().toISOString()
      };
    }
    
    // Handle unexpected format
    console.error('❌ Expected blob response but got:', typeof response);
    console.error('❌ Response constructor:', response?.constructor?.name);
    console.error('❌ Response status:', axiosResponse.status);
    
    throw new Error(`Expected PNG blob response but got ${typeof response}. 
      Status: ${axiosResponse.status}
      This may indicate an API error or unexpected response format.`);
    
  } catch (error) {
    console.error('❌ Failed to create e-stamp:', error);
    toastMessage("error", error);
    throw error;
  }
};

// Validate signature password
export const validateSignaturePassword = async (signatureId: string, password: string): Promise<boolean> => {
  try {
    console.log('🔐 Validating signature password for ID:', signatureId);
    
    const options = {
      method: "POST",
      url: `/digital-signatures/${signatureId}/validate-password`,
      data: { password }
    };

    const { data } = await api(options);
    console.log('✅ Password validation successful');
    return data.valid;
  } catch (error) {
    console.error('❌ Password validation failed:', error);
    toastMessage("error", error);
    throw error;
  }
};

