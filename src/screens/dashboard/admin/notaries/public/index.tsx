import { useEffect } from "react";
import Filters from "./filters";
import List from "./list";
import moment from "moment";
import gov from "@/assets/stamps/gov.png";
import copy from "@/assets/stamps/copy.png";
import issued from "@/assets/stamps/issued.png";
import notary from "@/assets/stamps/notary.png";
import paid from "@/assets/stamps/paid.png";
import truecopy from "@/assets/stamps/truecopy.png";
import { publicNotaries } from "@/constants/dummy/publicnotaries";

function PublicNotaries() {
  useEffect(() => {}, []);

  const fetchData = async () => {};

  return (
    <div className="row">
      <div data-testid="publicNotaries-filters">
        <Filters data={publicNotaries} loading={false} fetchData={fetchData} />
      </div>
      <div data-testid="publicNotaries-list">
        <List
          data={publicNotaries}
          loading={false}
          fetchData={fetchData}
          totalPages={10}
        />
      </div>
    </div>
  );
}

export default PublicNotaries;
