import { useEffect } from 'react';
import Filters from './filters';
import List from './list';
import { useFetchInstitutions } from '@/hooks/useInstitutions';

function Institutions() {
  const {
    institutions,
    loadingInstitutions,
    fetchInstitutionsData,
    totalPages,
  } = useFetchInstitutions();

  const fetchData = async () => {
    await fetchInstitutionsData({ offset: 0, limit: 100 });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="row">
      <div data-testid="institutions-filters">
        <Filters
          data={institutions}
          loading={loadingInstitutions}
          fetchData={fetchData}
        />
      </div>
      <div data-testid="institutions-list">
        <List
          data={institutions}
          loading={false}
          fetchData={fetchData}
          totalPages={10}
        />
      </div>
    </div>
  );
}

export default Institutions;
