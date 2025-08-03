import toastMessage from '@/utils/common/toastMessage';
import { GETParameters } from '@/types/Account';
import api from '..';

export const fetchAccounts = async (params?: GETParameters) => {
  try {
    if (params && params?.offset && params?.offset > 0) {
      params.offset -= 1;
    }

    const options = {
      method: 'GET',
      url: `/users`,
      params,
    };

    const { data } = await api(options);
    console.log('Accounts data:', data);
    return {
      data : data?.items || [],
      total: data?.paginationInfo?.totalNumItems || 0,
    };
  } catch (error) {
    toastMessage('error', error);

    throw error;
  }
};

type PasswordLinkType = { email?: string };

export const sendPasswordResetLink = async (params: PasswordLinkType = {}) => {
  try {
    if (Object.keys(params).length === 0)
      return toastMessage('error', 'Required fields not provided: ');

    const options = {
      method: 'POST',
      url: `/auth/forgot-password`,
      data: params,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage('error', error);
    throw error;
  }
};

type PasswordResetType = { newPassword: string; token: string };

export const passwordReset = async (params: PasswordResetType) => {
  try {
    if (Object.keys(params).length === 0)
      return toastMessage('error', 'Required fields not provided: ');

    const options = {
      method: 'POST',
      url: `/auth/reset-forgot-password`,
      data: {
        newPassword: params.newPassword,
        token: params.token,
      },
    };

    console.log(options.data);

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage('error', error);
    throw error;
  }
};

export const verifyEmail = async (token: string) => {
  if (Object.keys(token).length === 0)
    return toastMessage('error', 'Required fields not provided: token ');

  const options = {
    method: 'POST',
    url: `/auth/verify-email`,
    data: {
      token,
    },
  };

  const { data } = await api(options);

  return data;
};
