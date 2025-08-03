import { useContext, useEffect, useState } from "react";
import { clearStorage, getStorage } from "@/utils/storage";
import Filters from "./filters";
import List from "./list";
import moment from "moment";
import { useFetchRequests, useFetchSingleRequest } from "@/hooks/useRequest";
import { FilterContext } from "@/context/FilterContext";

function PendingRequests({status,active}:any) {
  const [user, setUser] = useState({});
  const { filters } = useContext(FilterContext);
  useEffect(() => {
    const getUserInfo = async () => {
      const user = await getStorage();

      setUser(user);
    };
    getUserInfo();
    fetchData();
  }, []);

  useEffect(() => {
    if (active) {
      fetchData();
    }
  }, [active]);

  const { requests, loadingRequest, fetchRequestsData, totalPages } = useFetchRequests();


  const fetchData = () => [
    fetchRequestsData({
      offset: filters?.pendingRequests?.offset || 0,
      limit: filters?.pendingRequests?.limit || 10,
      status: status,
    }),
  ];



  return (
    <div className="row">
      <div data-testid="request-filters">
        <Filters data={requests} loading={false} fetchData={fetchData} />
      </div>
      <div data-testid="request-list">
        <List
          data={requests}
          loading={loadingRequest}
          fetchData={fetchData}
          totalPages={totalPages}
          status={status}
        />
      </div>
    </div>
  );
}

export default PendingRequests;
