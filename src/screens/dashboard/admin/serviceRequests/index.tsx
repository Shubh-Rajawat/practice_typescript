import { useEffect ,useState} from "react";
import PendingRequests from "./pending";
import RejectedRequests from "./rejected";
import CustomTabs from "@/components/tabs";

function ServiceRequests() {
  const [activeTab, setActiveTab] = useState("pending requests");

  useEffect(() => {}, []);

  const fetchData = async () => {};

  return (
    <CustomTabs
      activeTab={activeTab}
      getTab={(tab: string) => setActiveTab(tab)}
      options={[
        {
          title: "Pending Requests",
          data: (
            <PendingRequests
              status="DOSSIER_CREATED"
              active={activeTab === "pending requests"}
            />
          ),
        },
        {
          title: "Rejected Requests",
          data: (
            <PendingRequests
              status="DOSSIER_REJECTED"
              active={activeTab === "rejected requests"}
            />
          ),
        },
        {
          title: "Approved Requests",
          data: (
            <PendingRequests
              status="DOSSIER_APPROVED"
              active={activeTab === "approved requests"}
            />
          ),
        },
      ]}
    />
  );
}

export default ServiceRequests;
