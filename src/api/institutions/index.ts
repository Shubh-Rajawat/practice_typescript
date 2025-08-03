/* eslint-disable @typescript-eslint/no-explicit-any */
import toastMessage from '@/utils/common/toastMessage';
import { GETParameters } from '@/types/Institution';
import api from '..';

export const fetchInstitutions = async (params?: GETParameters) => {
  try {
    console.log('🏢 fetchInstitutions called with params:', params);
    
    let url = `/institutions`;
    if (params && params.id) {
      url = `/institutions/${params.id}`;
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

    console.log('🏢 Making API request:', options);
    const { data } = await api(options);
    console.log('🏢 Raw API response:', data);

    const result = data._id ? [data] : data;
    console.log('🏢 Processed result:', result);
    
    return result;
  } catch (error) {
    console.error('🏢 fetchInstitutions error:', error);
    toastMessage('error', error);
    throw error;
  }
};

// Special function for dropdown usage with enhanced debugging
export const fetchInstitutionsForDropdown = async (params?: GETParameters) => {
  try {
    console.log('🏢 🔽 fetchInstitutionsForDropdown called with params:', params);
    
    let url = `/institutions`;
    if (params && params.id) {
      url = `/institutions/${params.id}`;
    }

    const options = {
      method: 'GET',
      url,
      params: {
        ...params,
        // Add any specific params for dropdown if needed
        limit: 100, // Get more institutions for dropdown
      },
    };

    console.log('🏢 🔽 Making dropdown API request:', options);
    const { data } = await api(options);
    console.log('🏢 🔽 Raw dropdown API response:', data);

    const result = data._id ? [data] : data;
    console.log('🏢 🔽 Processed dropdown result:', result);
    
    return result;
  } catch (error) {
    console.error('🏢 🔽 fetchInstitutionsForDropdown error:', error);
    // Don't show toast for dropdown errors to avoid spam
    throw error;
  }
};

export const createInstitution = async (userInfo: any) => {
  try {
    const options = {
      method: 'POST',
      url: `/institutions`,
      data: userInfo,
    };

    const { data } = await api(options);

    return data;
  } catch (error) {
    toastMessage('error', error);
  }
};

export const fetchSingleInstitution = async (id: string) => {
  try {
    const url = `/institutions/${id}`;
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

export const patchInstitution = async (id: string, payload: any) => {
  try {
    const options = {
      method: 'PATCH',
      url: `/institutions/${id}`,
      data: payload,
    };
    const { data } = await api(options);
    return data;
  } catch (error) {
    toastMessage('error', error);
    throw error;
  }
};
