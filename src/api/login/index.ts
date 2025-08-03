import { LoginType } from '@/types/User';
import api from '..';
import toastMessage from '@/utils/common/toastMessage';

// export const userLoginApi = async (userInfo: LoginType) => {
//   try {
//     const options = {
//       method: "POST",
//       url: `/auth/login`,
//       data: userInfo,
//     };

//     const { data } = await api(options);

//     return data;
//   } catch (error) {
//     toastMessage("error", error);
//   }
// };

export const adminLoginApi = async (userInfo: LoginType) => {
  try {
    console.log('🔐 Attempting login with:', {
      email: userInfo.email,
      password: '***', // Don't log actual password
    });

    const options = {
      method: 'POST',
      url: '/auth/login', // Proxy will handle the full path
      data: userInfo,
    };

    console.log('📡 API Request:', {
      method: options.method,
      url: options.url,
      email: userInfo.email,
    });

    const { data } = await api(options);

    console.log('✅ Login API Success:', {
      hasUser: !!data?.user,
      userRole: data?.user?.role?.roleType,
      hasToken: !!data?.accessToken,
      email: data?.user?.email,
    });

    return data;
  } catch (error: any) {
    console.error('❌ Login API Error:', {
      message: error?.message,
      status: error?.response?.status,
      statusText: error?.response?.statusText,
      data: error?.response?.data,
      email: userInfo.email,
    });

    // Enhanced error messages
    if (error?.response?.status === 401) {
      toastMessage(
        'error',
        'Invalid email or password. Please check your credentials.'
      );
    } else if (error?.response?.status === 404) {
      toastMessage(
        'error',
        'User not found. Please contact your administrator.'
      );
    } else if (error?.response?.status === 403) {
      toastMessage(
        'error',
        'Access denied. User may not have proper permissions.'
      );
    } else if (error?.response?.status >= 500) {
      toastMessage(
        'error',
        'Server error. Please try again later or contact support.'
      );
    } else if (!navigator.onLine) {
      toastMessage(
        'error',
        'No internet connection. Please check your network.'
      );
    } else {
      toastMessage(
        'error',
        error?.response?.data?.message ||
          error?.message ||
          'Login failed. Please try again.'
      );
    }

    throw error;
  }
};

export const userLoginVerifyCodeApi = async (params: {
  otp: string;
  pendingLoginId: string;
}) => {
  try {
    const options = {
      method: 'POST',
      url: `/auth/verify-otp`,
      data: params,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage('error', error);
  }
};
