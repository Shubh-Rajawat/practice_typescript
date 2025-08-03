// Digital Signature Types based on actual API structure

export interface SignatureType {
  id: string;
  userId: string;
  type: 'personal' | 'officialRole';
  pfxFile?: string; // Base64 encoded
  signatureImage?: string; // Base64 encoded
  password?: string;
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
  userName?: string;
  userEmail?: string;
}

// API Request Types
export interface CreateSignatureRequest {
  pfxFile: string; // Base64 binary
  signatureImage: string; // Base64 binary
  password: string;
  userId: string; // UUID of logged in user
  type: 'personal' | 'officialRole';
}

export interface UpdateSignatureRequest {
  pfxFile: string; // Base64 binary
  signatureImage: string; // Base64 binary
  password: string;
}

export interface SignDocumentRequest {
  pdfDocument: string; // Base64 binary
  password: string;
  signatureId: string; // UUID of signature to use
  pageNumber: number; // Page number where signature will be placed
  x: number; // X coordinate for signature placement
  y: number; // Y coordinate for signature placement
  width: number; // Width of the signature
  height: number; // Height of the signature
}

export interface CheckSignaturesRequest {
  pdfDocument: string; // Base64 binary
}

export interface ValidatePasswordRequest {
  password: string;
}

// API Response Types
export interface SignatureResponse {
  id: string;
  userId: string;
  type: 'personal' | 'officialRole';
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
  // Additional fields that might be returned
  userName?: string;
  userEmail?: string;
  // Optional fields for API responses
  pfxFile?: string;
  signatureImage?: string;
  password?: string;
}

export interface SignDocumentResponse {
  signedDocument: string; // Base64 encoded signed PDF
  signatureInfo: {
    signatureId: string;
    pageNumber: number;
    position: {
      x: number;
      y: number;
      width: number;
      height: number;
    };
    timestamp: string;
  };
}

export interface CheckSignaturesResponse {
  signatures: Array<{
    signatureId: string;
    isValid: boolean;
    signerInfo: {
      name: string;
      email?: string;
      organization?: string;
    };
    signedAt: string;
    position: {
      page: number;
      x: number;
      y: number;
      width: number;
      height: number;
    };
  }>;
  totalSignatures: number;
}

// API Parameters
export interface GetSignatureParams {
  signatureId: string;
}

export interface GetUserSignaturesParams {
  userId: string;
}

export interface DeleteSignatureParams {
  signatureId: string;
}

export interface ValidatePasswordParams {
  signatureId: string;
}

// Form Types
export interface SignatureFormData {
  pfxFile: File | null;
  signatureImage: File | null;
  password: string;
  type: 'personal' | 'officialRole';
}

export interface SignDocumentFormData {
  pdfDocument: File | null;
  password: string;
  signatureId: string;
  pageNumber: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface CheckSignaturesFormData {
  pdfDocument: File | null;
}

// Stats Interface
export interface SignatureStats {
  total: number;
  personal: number;
  official: number;
  role: number;
  active: number;
}

// List and Filter Types
export interface SignatureListParams {
  page?: number;
  limit?: number;
  search?: string;
  type?: 'personal' | 'officialRole';
  userId?: string;
  sortBy?: 'createdAt' | 'updatedAt' | 'type';
  sortOrder?: 'asc' | 'desc';
}

export interface SignatureListResponse {
  signatures: SignatureResponse[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
  stats: SignatureStats;
}

// E-Stamp Types
export interface EStampRequest {
  institutionName: string;
  fontSize: string;
  fontColor: string;
  textRadius: string;
}

export interface EStampResponse {
  stampId: string;
  institutionName: string;
  fontSize: string;
  fontColor: string;
  textRadius: string;
  stampImage: string; // Base64 encoded
  downloadLink: string; // Download URL for the generated stamp
  createdAt: string;
}

export interface EStampFormData {
  institutionName: string;
  fontSize: string;
  fontColor: string;
  textRadius: string;
} 