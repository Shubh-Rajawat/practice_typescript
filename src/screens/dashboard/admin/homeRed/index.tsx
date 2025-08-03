import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { clearStorage, getStorage } from "@/utils/storage";
import Analytics from "../analytics";
import Appointment from "../appointments";
import Notaries from "../notaries";
import PrivateNotaryApplications from "../privateNotaryApplications";
import ENotaryWorkflows from "../enotary/workflows";
import ServiceRequests from "../serviceRequests";
import { defineAccess } from "@/utils/common/permissions";

export const HomeRed = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>({});
  
  useEffect(() => {
    const getUserInfo = async () => {
      const user = await getStorage();

      if (!user || !user.accessToken) {
        clearStorage();
        navigate("/authentication/login");
        return;
      }
      console.log("🔍 HomeRed - User type:", user.type, "| Account type:", user.accountType);
      setUser(user);
    };

    getUserInfo();
  }, []);



  if (defineAccess({ action: "view", resource: "notarization_analytics" }) || defineAccess({ action: "view", resource: "stamping_analytics" })) {
    console.log("✅ HomeRed - Showing Analytics for admin user");
    return (
      <div>
        <Analytics />
      </div>
    );
  }
  else if (defineAccess({ action: "view", resource: "workflows" })) {
    console.log("✅ HomeRed - Showing Workflows for e-notary admin");
    return (
      <div>
        <ENotaryWorkflows />
      </div>
    );
  }
  else if (defineAccess({ action: "view", resource: "appointments" })) {
    return (
      <div>
        <Appointment />
      </div>
    );
  }
  else if(defineAccess({ action: "view", resource: "notaries" }) || defineAccess({ action: "view", resource: "notary_applications" })) {
    return (
      <div>
        <Notaries />
      </div>
    );
  }
  else {
    return (
      <div>
        <PrivateNotaryApplications />
      </div>
    );
  }
};

export default HomeRed;
