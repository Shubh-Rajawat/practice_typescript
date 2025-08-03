import { useEffect } from "react";
import Filters from "./filters";
import List from "./list";
import { eNotaryServices } from "@/constants/dummy/enotaryServices";

function ENotaryServices() {
  useEffect(() => {}, []);

  const fetchData = async () => {};

  return (
    <div className="row">
      <div data-testid="notaryServices-filters">
        <Filters data={eNotaryServices} loading={false} fetchData={fetchData} />
      </div>
      <div data-testid="notaryServices-list">
        <List
          data={eNotaryServices}
          loading={false}
          fetchData={fetchData}
          totalPages={10}
        />
      </div>
    </div>
  );
}

export default ENotaryServices;
