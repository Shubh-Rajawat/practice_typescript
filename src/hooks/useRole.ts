import { fetchPermissions, fetchRoleMenus, fetchRoles } from '@/api/roles';
import { GETParameters, GETMenusParameters } from '@/types/ROLE';
import formatSelectData from '@/utils/common/formatSelectData';
import { useState } from 'react';

export const useFetchRole = (type?: string) => {
  const [loadingRoles, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [roles, setRoles] = useState<any[]>([]);
  const [permissions, setPermissions] = useState([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchRolesData = async (params: GETParameters) => {
    setLoading(true);

    try {
      // Add dropdown flag for permission bypass
      const apiParams = type === 'dropdown' 
        ? { ...params, forDropdown: true }
        : params;
        
      console.log('Fetching roles with params:', apiParams);
      const res = await fetchRoles(apiParams);
      console.log('Roles response in hook:', res);

      let response: any = res?.data || res;

      if (params && params.id) {
        response = [res];
      }

      if (type === 'dropdown') {
        if (response && Array.isArray(response)) {
          const formatData = formatSelectData(response, 'name', 'roleId');
          console.log('Formatted roles for dropdown:', formatData);

          setData(formatData);
          setRoles(formatData);
        } else {
          console.warn('No roles data received or data is not an array:', response);
          setData([]);
          setRoles([]);
        }
        setLoading(false);
        return;
      }
      
      setData(res);
      setRoles(res);

      console.log('******************** in context', res);

      res?.total && setTotalPages(res.total);

      setLoading(false);

      console.log('final data', res);
    } catch (error) {
      console.error('Failed to fetch roles:', error);
      setData([]);
      setRoles([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchPermissionsData = async (params: GETParameters) => {
    setLoading(true);

    try {
      const res = await fetchPermissions(params);

      let response: any = res.data;

      if (params && params.id) {
        response = [res];
      }

      if (type === 'dropdown') {
        const formatData = formatSelectData(response, 'name', '_id');

        setPermissions(formatData);
        setLoading(false);

        return;
      }
      setPermissions(res);

      console.log('******************** in context', res);

      res.total && setTotalPages(res.total);

      setLoading(false);

      console.log('final data', res);
    } catch (error) {
      console.error('Failed to fetch roles:', error);
    } finally {
      setLoading(false);
    }
  };

  console.log('data again', data);
  return {
    data,
    permissions,
    fetchPermissionsData,
    roles: data,
    loadingRoles,
    fetchRolesData,
    setLoading,
    totalPages,
  };
};

export const useFetchRoleMenus = () => {
  const [loadingMenus, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchRoleMenusData = async (params?: GETMenusParameters) => {
    setLoading(true);

    try {
      const resData = await fetchRoleMenus(params);

      if (resData && resData.data) {
        setData(resData.data.data);

        setTotalPages(resData.data.total);
      }
    } catch (error) {
      console.error('Failed to fetch role menus:', error);
    } finally {
      setLoading(false);
    }
  };

  return {
    menus: data,
    loadingMenus,
    fetchRoleMenusData,
    setLoading,
    totalPages,
  };
};
