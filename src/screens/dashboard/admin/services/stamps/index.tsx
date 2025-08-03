import { useEffect } from "react";
import Filters from "./filters";
import List from "./list";
import { signatureCertificates } from "@/constants/dummy/signatureSCertificates";

function Stamps() {
  useEffect(() => {}, []);

  const fetchData = async () => {};

  return (
    <div className="row">
      <div data-testid="stamps-filters">
        <Filters
          data={signatureCertificates}
          loading={false}
          fetchData={fetchData}
        />
      </div>
      <div data-testid="stamps-list">
        <List
          data={signatureCertificates}
          loading={false}
          fetchData={fetchData}
          totalPages={10}
        />
      </div>
    </div>
  );
}

export default Stamps;
