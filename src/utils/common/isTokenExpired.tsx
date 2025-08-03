import { jwtDecode } from "jwt-decode";

interface TokenPayload {
  exp: number;
}

interface UserPayload {
  user: string;
}

// Helper function to validate JWT token format
const isValidJWTFormat = (token: string): boolean => {
  if (!token || typeof token !== 'string') {
    return false;
  }
  
  // JWT tokens should have exactly 3 parts separated by dots
  const parts = token.split('.');
  return parts.length === 3 && parts.every(part => part.length > 0);
};

export const isTokenExpired = (token: string): boolean => {
  try {
    // Validate token format first
    if (!isValidJWTFormat(token)) {
      console.error("🚫 Invalid JWT token format in isTokenExpired:", {
        tokenLength: token?.length,
        tokenParts: token?.split('.').length,
        tokenPreview: token?.substring(0, 50) + "..."
      });
      return true; // Treat invalid tokens as expired
    }

    const { exp } = jwtDecode<TokenPayload>(token);
    if (!exp) return true;
    const currentTime = Math.floor(Date.now() / 1000);
    return exp < currentTime;
  } catch (error) {
    console.error("🚫 JWT decode error in isTokenExpired:", {
      error: error instanceof Error ? error.message : "Unknown error",
      tokenValid: isValidJWTFormat(token),
      tokenLength: token?.length
    });
    return true; // Treat decode errors as expired
  }
};

export const userEmail = (token: string): string => {
  try {
    // Validate token format first
    if (!isValidJWTFormat(token)) {
      console.error("🚫 Invalid JWT token format in userEmail:", {
        tokenLength: token?.length,
        tokenParts: token?.split('.').length
      });
      return "";
    }

    const { user } = jwtDecode<UserPayload>(token);
    return user;
  } catch (error) {
    console.error("🚫 JWT decode error in userEmail:", {
      error: error instanceof Error ? error.message : "Unknown error",
      tokenValid: isValidJWTFormat(token),
      tokenLength: token?.length
    });
    return "";
  }
};
