import { useFetchRole } from '@/hooks/useRole';
import Filters from './filters';
import List from './list';
import { useContext, useEffect } from 'react';
import { FilterContext } from '@/context/FilterContext';

function Roles() {
  const { filters } = useContext(FilterContext);
  const { roles, loadingRoles, fetchRolesData, totalPages } = useFetchRole();

  const fetchData = () => [
    fetchRolesData({
      offset: filters?.role?.offset || 0,
      limit: filters?.role?.limit || 10,
      search: filters?.role?.search,
    }),
  ];

  useEffect(() => {
    console.log('********************getting roles in useeffect', roles);
    fetchRolesData({});
  }, []);

  console.log('******************** roles', roles);

  return (
    <div className="row">
      <div>
        <Filters fetchData={fetchData} />
        <List
          data={roles}
          fetchData={fetchData}
          loading={loadingRoles}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
}

export default Roles;
