/* eslint-disable @typescript-eslint/no-explicit-any */
import toastMessage from '@/utils/common/toastMessage';
import { GETParameters } from '@/types/Institution';
import api from '..';

export const fetchUsers = async (params?: GETParameters) => {
  try {
    let url = `/users`;
    if (params && params.id) {
      url = `/users/${params.id}`;
    }

    // if (params && params?.offset && params?.offset > 0) {
    //   params.offset -= 1;
    // }

    const options = {
      method: 'GET',
      url,
      params: {
        ...params,
      },
    };

    const { data } = await api(options);

    return data._id ? [data] : data;
  } catch (error) {
    toastMessage('error', error);
    throw error;
  }
};

export const createUser = async (userInfo: any) => {
  try {
    const options = {
      method: 'POST',
      url: `/users`,
      data: userInfo,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage('error', error);
    throw error;
  }
};

export const createSuperAdmin = async (adminInfo: any) => {
  try {
    const options = {
      method: 'POST',
      url: `/users/super-admin`,
      data: adminInfo,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage('error', error);
    throw error;
  }
};

export const fetchSingleUser = async (id: string) => {
  try {
    const url = `/users/${id}`;
    const options = {
      method: 'GET',
      url,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage('error', error);
    throw error;
  }
};

export const updateUser = async (userId: string, userInfo: any) => {
  try {
    const options = {
      method: 'PATCH',
      url: `/users/${userId}`,
      data: userInfo,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage('error', error);
    throw error;
  }
};

export const deleteUser = async (userId: string) => {
  try {
    const options = {
      method: 'DELETE',
      url: `/users/${userId}`,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage('error', error);
    throw error;
  }
};

export const suspendUser = async (userId: string) => {
  try {
    const options = {
      method: 'PATCH',
      url: `/users/${userId}/suspend`,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage('error', error);
    throw error;
  }
};

export const reinstateUser = async (userId: string) => {
  try {
    const options = {
      method: 'PATCH',
      url: `/users/${userId}/reinstate`,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage('error', error);
    throw error;
  }
};

export const terminateUser = async (userId: string) => {
  try {
    const options = {
      method: 'PATCH',
      url: `/users/${userId}/terminate`,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage('error', error);
    throw error;
  }
};

export const fetchCurrentUserProfile = async () => {
  try {
    const options = {
      method: 'GET',
      url: `/users/profile`,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage('error', error);
    throw error;
  }
};

export const updateCurrentUserProfile = async (profileInfo: any) => {
  try {
    const options = {
      method: 'PATCH',
      url: `/users/profile`,
      data: profileInfo,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage('error', error);
    throw error;
  }
};
