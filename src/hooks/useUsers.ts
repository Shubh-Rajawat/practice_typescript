import { fetchUsers } from '@/api/users';
import { GETParameters } from '@/types/Institution';
import formatSelectData from '@/utils/common/formatSelectData';
import { useState } from 'react';

export const useUsers = (type?: string) => {
  const [loadingUsers, setLoading] = useState(false);
  const [users = [], setUsers] = useState([]);
  const [totalPages, setTotalPages] = useState<number>(0);

  const fetchUsersData = async (params: GETParameters) => {
    setLoading(true);
    try {
      const data = await fetchUsers(params);
      console.log("Fetched Users Data:", data);
      if (data && data?.items) {
        if (type === 'dropdown') {
          const formatData = formatSelectData(data?.items, 'name', '_id');
          setUsers(formatData);
          setLoading(false);

          return;
        }
        setUsers(data.items);
        setTotalPages(data.paginationInfo?.totalNumItems || 0);
        setLoading(false);

        return;
      }

      setUsers(data);
    } catch (error) {
      console.error('Failed to fetch institutions:', error);
    } finally {
      setLoading(false);
    }
  };

  return {
    users,
    loadingUsers,
    fetchUsersData,
    setLoading,
    totalPages,
  };
};
