import { useEffect, useState } from "react";
import CustomTabs from "@/components/tabs";
import ApplicationsList from "./application_list";
import WorkflowStepsManager from "@/components/workflow/WorkflowStepsManager";
import { getStorage } from "@/utils/storage";

function PrivateNotaryApplications() {
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const fetchUserRole = async () => {
      const user = await getStorage();
      setUserRole(user?.user?.role?.roleType);
    };
    fetchUserRole();
  }, []);

  const fetchData = async () => {};

  // Define tabs array
  const tabs = [
    {
      title: "All Applications",
      data: <ApplicationsList application_status="all" />,
    },
    {
      title: "Pending Review",
      data: <ApplicationsList application_status="pending_review" />,
    },
    {
      title: "Approved",
      data: <ApplicationsList application_status="approved" />,
    },
    {
      title: "Requested for Action",
      data: <ApplicationsList application_status="request_for_action" />,
    },
    {
      title: "Rejected",
      data: <ApplicationsList application_status="rejected" />,
    },
    {
      title: "Workflow Management",
      data: <WorkflowStepsManager />,
    },
  ];

  // Filter tabs to exclude "Workflow Management" if userRole is "private_notary"
  const filteredTabs = userRole === "private_notary_applicant"
    ? tabs.filter((tab) => tab.title !== "Workflow Management")
    : tabs;

  return <CustomTabs options={filteredTabs} />;
}

export default PrivateNotaryApplications;