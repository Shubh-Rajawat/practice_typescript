const { VITE_APP_NAME = "NSS" } = import.meta.env;

export const setStorage = async (
  data: any,
  storageName: string = VITE_APP_NAME
): Promise<void> => {
  try {
    if (data === null || data === undefined) {
      // Clear storage if data is null/undefined
      sessionStorage.removeItem(storageName);
    } else {
      await sessionStorage.setItem(storageName, JSON.stringify(data));
    }
  } catch (error) {
    console.error("===================SET STORAGE ERROR=================");
    console.error(error);
    console.error("===================END=================");
  }
};

export const getStorage = async (storageName = VITE_APP_NAME): Promise<any> => {
  try {
    const data = sessionStorage.getItem(storageName);

    if (!data) return;

    const user = await JSON.parse(sessionStorage.getItem(storageName) || "");
    return user;
  } catch (error) {
    console.log("===================GET STORAGE ERROR=================");
    console.log(error);
    console.log("===================END=================");
    
    // Clear corrupted storage
    sessionStorage.removeItem(storageName);
    return;
  }
};

// Utility function to completely clear storage and force login
export const clearStorageAndRedirectToLogin = async (): Promise<void> => {
  try {
    sessionStorage.clear();
    localStorage.clear(); // Also clear localStorage just in case
    console.log("🧹 Storage cleared successfully");
    
    // Redirect to login page
    window.location.href = "/authentication/login";
  } catch (error) {
    console.error("Error clearing storage:", error);
    // Force reload as fallback
    window.location.reload();
  }
};

// Simple clear storage function without redirect (for backward compatibility)
export const clearStorage = async (): Promise<void> => {
  try {
    sessionStorage.clear();
    localStorage.clear();
    console.log("🧹 Storage cleared successfully");
  } catch (error) {
    console.error("Error clearing storage:", error);
  }
};

// Utility function to check storage health
export const checkStorageHealth = async (): Promise<boolean> => {
  try {
    const user = await getStorage();
    
    if (!user) {
      console.log("ℹ️ No user data in storage");
      return false;
    }
    
    // Check if accessToken exists and is valid format
    if (user.accessToken) {
      const token = user.accessToken;
      
      // Basic JWT format validation
      if (typeof token === 'string' && token.split('.').length === 3) {
        console.log("✅ Storage health check passed");
        return true;
      } else {
        console.warn("⚠️ Invalid token format in storage");
        return false;
      }
    }
    
    console.log("ℹ️ No access token in storage");
    return false;
  } catch (error) {
    console.error("❌ Storage health check failed:", error);
    return false;
  }
};
