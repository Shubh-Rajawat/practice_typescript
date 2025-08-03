import { getStorage, setStorage } from "@/utils/storage";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

export const apiHandler = () => {
  const env = process.env.VITE_NODE_ENV;

  if (!env) return;
  console.log(`🌍 Current environment: ${env}`);
  console.log(`🔗 API URL: ${process.env[`VITE_TEST_API`]}`);
  return process.env[`VITE_${env.toUpperCase()}_API`];
};

// Helper function to validate JWT token format
const isValidJWTFormat = (token: string): boolean => {
  if (!token || typeof token !== 'string') {
    return false;
  }
  
  // JWT tokens should have exactly 3 parts separated by dots
  const parts = token.split('.');
  return parts.length === 3 && parts.every(part => part.length > 0);
};

// Helper function to safely decode JWT token
const safeJwtDecode = (token: string) => {
  try {
    if (!isValidJWTFormat(token)) {
      console.error("🚫 Invalid JWT token format:", {
        tokenLength: token?.length,
        tokenParts: token?.split('.').length,
        tokenPreview: token?.substring(0, 50) + "..."
      });
      return null;
    }
    
    return jwtDecode(token);
  } catch (error) {
    console.error("🚫 JWT decode error:", {
      error: error instanceof Error ? error.message : "Unknown error",
      tokenValid: isValidJWTFormat(token),
      tokenLength: token?.length
    });
    return null;
  }
};

const createAxiosInstance = () => {
  let baseURL = apiHandler();
  
  // Use the configured API URL directly (no proxy)
  if (!baseURL) {
    throw new Error("API baseURL not configured");
  }

  console.log('📡 API baseURL configured as:', baseURL);

  const instance = axios.create({
    baseURL,
    timeout: 30000, // Increased timeout for larger requests
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/json",
    },
  });

  instance.interceptors.request.use(
    async (config) => {
      // Check for internet connectivity before making the request
      if (!navigator.onLine) {
        window.location.href = "/no-internet";
        return Promise.reject(new Error("No internet connection"));
      }

      const storage = await getStorage();
      let { accessToken } = storage || {};
      const { user } = storage || {};
      let userId = "";
      let userEmail = "";
      let userRoles = "";
      let userPermissions = "";
      
      if (user) {
        userId = user.userId || user._id || "";
        userEmail = user.email || "";
        userRoles = user.role || "";
        userPermissions = user.permissions || "";
      }

      // Enhanced token validation and handling
      if (accessToken) {
        console.log("🔍 Validating access token...");
        
        // Validate token format before attempting to decode
        if (!isValidJWTFormat(accessToken)) {
          console.error("🚫 Invalid token format detected, clearing storage and redirecting to login");
          await setStorage(null); // Clear invalid token
          window.location.href = "/authentication/login";
          return Promise.reject(new Error("Invalid token format"));
        }

        const decodedToken = safeJwtDecode(accessToken);
        
        if (!decodedToken) {
          console.error("🚫 Failed to decode token, clearing storage and redirecting to login");
          await setStorage(null); // Clear invalid token
          window.location.href = "/authentication/login";
          return Promise.reject(new Error("Token decode failed"));
        }

        const currentTime = Date.now() / 1000;

        // Check if token is expired
        if (decodedToken?.exp && decodedToken.exp < currentTime) {
          console.log("⏰ Token expired, attempting refresh...");
          try {
            // Request a new token using the refresh token
            const response = await axios.post(
              `${baseURL}/auth/refresh-token`,
              {
                // refreshToken,
              },
              {
                headers: {
                  ["x-nss-api-key"]: process.env.VITE_API_KEY,
                  ["x-nss-api-secret-key"]: process.env.VITE_API_SECRET_KEY,
                  ["x-user-id"]: userId,
                  ["x-user-email"]: userEmail,
                  ["x-user-role"]: userRoles,
                  ["x-user-permissions"]: userPermissions,
                },
              }
            );

            // Assuming the new token and refresh token are in the response
            accessToken = response.data.accessToken;
            
            // Validate the new token format
            if (!isValidJWTFormat(accessToken)) {
              throw new Error("Received invalid token format from refresh endpoint");
            }

            storage.accessToken = accessToken;
            await setStorage(storage);
            
            console.log("✅ Token refreshed successfully");
          } catch (error) {
            console.error("❌ Failed to refresh token", error);
            await setStorage(null); // Clear invalid storage
            window.location.href = "/authentication/login";
            return Promise.reject(new Error("Token refresh failed"));
          }
        }

        config.headers.Authorization = `Bearer ${accessToken}`;
      } else {
        console.log("ℹ️ No access token found in storage");
      }

      // API GATEWAY HEADERS
      config.headers["x-nss-api-key"] = process.env.VITE_API_KEY;
      config.headers["x-nss-api-secret-key"] = process.env.VITE_API_SECRET_KEY;
      if(user){
        config.headers["x-user-id"] = userId;
        config.headers["x-user-email"] = userEmail;
        config.headers["x-user-role"] = userRoles;
        config.headers["x-user-permissions"] = userPermissions;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  instance.interceptors.response.use(
    (response) => {
      return response;
    },
    async (error) => {
      if (error.config && error.response) {
        console.error(`Error in request to URL: ${error.config.url}`, {
          status: error.response.status,
          data: error.response.data,
          url: error.config.url,
          method: error.config.method
        });
        
        // Handle specific authentication errors
        if (error.response.status === 401) {
          console.log("🔐 Authentication error, clearing storage and redirecting to login");
          await setStorage(null);
          window.location.href = "/authentication/login";
        }
      } else if (error.request) {
        // The request was made but no response was received
        console.error("No response received from server", {
          request: error.request,
          config: error.config
        });
      } else {
        // Something happened in setting up the request
        console.error("Request setup error", error.message);
      }
      return Promise.reject(error);
    }
  );

  return instance;
};

const api = createAxiosInstance();

// Create digital signatures API instance with the same base configuration
export const digitalSignaturesApi = api;

export default api;
