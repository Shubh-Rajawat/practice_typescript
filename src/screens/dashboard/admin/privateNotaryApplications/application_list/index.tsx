import { useEffect, useState } from "react";
import Filters from "./filters";
import List from "./list";
import { notaryApplications } from "@/constants/dummy/notaryApplications";
// import { a } from "vitest/dist/suite-IbNSsUWN";
import { Application, useAllNotaryApplication } from "@/hooks/useAllApplications";
import { useMyReviewQueue } from "@/hooks/useApplicationWorkflow";
import { getStorage } from "@/utils/storage";

function ApplicationsList({application_status}: { application_status: string }) {
  const [applications, setApplications] = useState<any>([]);
  // const { applications: allApplications, loading , refetch } = useAllNotaryApplication();
  const { applications : allApplications, fetch, loading, error, refetch } = useMyReviewQueue(null);
  useEffect(() => {
    const getApplications = async () => {
      const user = await getStorage();
      console.log("user-----------", user);
      if (!user) return;
      await fetch();
    };
    getApplications();
  }, [application_status]);
  console.log("allApplications", allApplications);

  useEffect(() => {
    const getApplications = async(application_status: string) => {
      if(application_status === "all"){
        setApplications(allApplications || []);
      }
      else if(application_status === "pending_review"){
        const pendingApps = allApplications?.filter((app: Application) => app.status === "pending_review");
        setApplications(pendingApps);
      }
      else if(application_status === "approved"){
        const approvedApps = allApplications?.filter((app: Application) => app.status === "in_progress");
        setApplications(approvedApps);
      }
      else if(application_status === "rejected"){
        const rejectedApps = allApplications?.filter((app: Application) => app.status === "rejected");
        setApplications(rejectedApps);
      }
      else {
        const requestForActionApps = allApplications?.filter((app: Application) => app.status === "request_for_action");
        setApplications(requestForActionApps);
      }
    }
    
    getApplications(application_status);
  }, [application_status,allApplications]);

  const fetchData = async () => {
    await refetch();
  };

  return (
    <div className="row">
      <div data-testid="notary-application-filters">
        <Filters data={applications} loading={false} fetchData={fetchData} />
      </div>
      <div data-testid="notary-application-list">
        <List
          data={applications}
          loading={loading}
          fetchData={fetchData}
          totalPages={10}
        />
      </div>
    </div>
  );
}

export default ApplicationsList;
