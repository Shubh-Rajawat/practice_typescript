import { useEffect, useState } from "react";
import Filters from "./filters";
import List from "./list";
import { fetchNotaryApplications } from "@/api/notaries";

function PrivateNotaries() {
  const [notaries, setNotaries] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [totalItems, setTotalItems] = useState<number>(0);

  const fetchData = async ({ page = 1, limit = 10 } : { page?: number; limit?: number; }) => {
    setLoading(true);
    try {
      const data = await fetchNotaryApplications({page, limit});
      setNotaries(Array.isArray(data?.items) ? data?.items : []);
      setTotalItems(data?.paginationInfo?.totalNumItems || 0);
    } catch (error) {
      setNotaries([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData({ page: 1, limit: 10 });
  }, []);

  return (
    <div className="row">
      <div data-testid="privateNotaries-filters">
        <Filters data={notaries} loading={loading} fetchData={fetchData} />
      </div>
      <div data-testid="privateNotaries-list">
        <List
          data={notaries}
          loading={loading}
          fetchData={fetchData}
          totalPages={totalItems}
        />
      </div>
    </div>
  );
}

export default PrivateNotaries;
