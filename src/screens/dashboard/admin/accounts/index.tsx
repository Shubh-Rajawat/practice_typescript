// import { accountsData } from '@/constants/dummy/accounts';
import AccountFilters from './filters';
import List from './list';
import { useUsers } from '@/hooks/useUsers';
import { useEffect } from 'react';

function Accounts() {
  const { fetchUsersData, users, totalPages } = useUsers();
  useEffect(() => {
    fetchUsersData({});
  }, []);
  const fetchData = (page : number) => {
    fetchUsersData({
      offset: page,
      limit: 10,
    });
  };

  console.log("Fetched Users:", users);
  return (
    <div className="row">
      <div data-testid="accounts-filters">
        <AccountFilters data={users} loading={false} fetchData={()=>{}} />
      </div>
      <div data-testid="accounts-list">
        <List
          data={users}
          loading={false}
          fetchAccountData={fetchData}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
}

export default Accounts;
