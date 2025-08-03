import {
  fetchInstitutions,
  fetchSingleInstitution,
  createInstitution as createNewInstitution,
  patchInstitution as patchInstitutionApi,
  fetchInstitutionsForDropdown,
} from '@/api/institutions';
import { GETParameters } from '@/types/Institution';
import formatSelectData from '@/utils/common/formatSelectData';
import { useState } from 'react';

export const useFetchInstitutions = (type?: string) => {
  const [loadingInstitutions, setLoading] = useState(false);
  const [institutions = [], setInstitutions] = useState([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchInstitutionsData = async (params: GETParameters) => {
    console.log('🏢 🪝 useFetchInstitutions called with type:', type, 'params:', params);
    setLoading(true);
    try {
      // Use the dropdown-specific API function for dropdowns
      const data = type === 'dropdown' 
        ? await fetchInstitutionsForDropdown(params)
        : await fetchInstitutions(params);
      
      console.log('🏢 🪝 Received data:', data);

      if (data && data.data) {
        console.log('🏢 🪝 Data has .data property, processing...');
        if (type === 'dropdown') {
          console.log('🏢 🪝 Formatting for dropdown with institutionId as value and name as label');
          // Use institutionId instead of _id based on the API response structure
          const formatData = formatSelectData(data.data, 'name', 'institutionId');
          console.log('🏢 🪝 Formatted dropdown data:', formatData);

          setInstitutions(formatData);
          setLoading(false);

          return;
        }
        setInstitutions(data.data);
        setTotalPages(data.total);
        setLoading(false);

        return;
      }

      console.log('🏢 🪝 Data does not have .data property, using directly');
      if (type === 'dropdown' && Array.isArray(data)) {
        console.log('🏢 🪝 Direct array for dropdown, formatting...');
        const formatData = formatSelectData(data, 'name', 'institutionId');
        console.log('🏢 🪝 Formatted direct array data:', formatData);
        setInstitutions(formatData);
      } else {
        setInstitutions(data);
      }
    } catch (error) {
      console.error('🏢 🪝 Failed to fetch institutions:', error);
    } finally {
      setLoading(false);
    }
  };

  return {
    institutions,
    loadingInstitutions,
    fetchInstitutionsData,
    setLoading,
    totalPages,
  };
};

export const useFetchSingleInstitution = (type?: string) => {
  const [loadingInstitution, setLoading] = useState(false);
  const [institution = {}, setInstitution] = useState({});

  const fetchInstitutionData = async (id: string) => {
    setLoading(true);
    try {
      const data = await fetchSingleInstitution(id);

      if (data) {
        if (type === 'dropdown') {
          // Use institutionId instead of _id
          const formatData = formatSelectData([data], 'name', 'institutionId');

          setInstitution(formatData);
          setLoading(false);

          return;
        }
        setInstitution(data);
        setLoading(false);
      }
    } catch (error) {
      console.error('Failed to fetch single institution:', error);
    } finally {
      setLoading(false);
    }
  };

  return {
    institution,
    loadingInstitution,
    fetchInstitutionData,
    setLoading,
  };
};

export const useCreateInstitution = () => {
  const [loadingInstitutions, setLoading] = useState(false);
  const [institutions = [], setInstitutions] = useState([]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const createInstitution = async (payload: any) => {
    setLoading(true);
    try {
      const data = await createNewInstitution(payload);
      console.log(data);
      setInstitutions(data);
      return data;
    } catch (error) {
      console.error('Failed to fetch institutions:', error);
    } finally {
      setLoading(false);
    }
  };

  return {
    institutions,
    loadingInstitutions,
    createInstitution,
    setLoading,
  };
};

export const usePatchInstitution = () => {
  const [loading, setLoading] = useState(false);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const patchInstitution = async (id: string, payload: any) => {
    setLoading(true);
    try {
      const data = await patchInstitutionApi(id, payload);
      return data;
    } catch (error) {
      console.error('Failed to patch institution:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    patchInstitution,
    loading,
    setLoading,
  };
};
