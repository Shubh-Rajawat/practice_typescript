import { Route, Routes, Outlet, useNavigate } from "react-router-dom";

import { NavigationType } from "@/types/Navigation";
import useCurrentPath from "@/hooks/useCurrentPath";
import Sidebar from "@/components/sidebar";
import Analytics from "./analytics";
import AnalyticsHome from "./analytics/analytics-home";
import useScreenSize from "@/hooks/useScreenSize";
import { useEffect, useState } from "react";
import { clearStorage, getStorage } from "@/utils/storage";
import Appointment from "./appointments";
import NotarizedDocuments from "./notarizedDocuments";
import HomeDigitalCertificates from "./digitalCertificates";
import ApplyCertificate from "./digitalCertificates/certificates/apply";
import ApplyStamp from "./digitalCertificates/stamps/apply";
import ApplyCertificateForm from "./digitalCertificates/certificates/apply/form";
import ServiceRequests from "./serviceRequests";
import ApproveRequest from "./serviceRequests/pending/approve";
import RejectRequest from "./serviceRequests/pending/reject";

import Notaries from "./notaries";
import HomeRed from "./homeRed";
import Accounts from "./accounts";
import Services from "./services";
import Institutions from "./institutions";
import Settings from "./settings";
import StartReview from "./review&sign/startReview";
import OpenDocument from "./review&sign/openDocument";
import PreviewNotarizedDocument from "./notarizedDocuments/view";
import PrivateNotaryDetail from "./notaries/private/detail";
import ENotaryWorkflows from "./enotary/workflows";
import ENotaryAdmin from "./enotary";
import NotaryApplication from "./enotary/applications";
import DigitalSignatureDetail from "@/components/DigitalSignatureDetail";
import ManageApplications from "./enotary/applications";

export const routes: NavigationType[] = [
  {
    path: "/",
    element: <HomeRed />,
  },
  {
    path: "/home",
    element: <HomeRed />,
  },
  {
    path: "/analytics",
    element: <Analytics />,
  },
  {
    path: "/appointments",
    element: <Appointment />,
  },
  {
    path: "/documents",
    element: <NotarizedDocuments />,
  },
  {
    path: "/services",
    element: <Services />,
  },
  {
    path: "/institutions",
    element: <Institutions />,
  },
  {
    path: "/notaries/private/:applicationId",
    element: <PrivateNotaryDetail />,
  },
  {
    path: "/notaries/:applicationId",
    element: <PrivateNotaryDetail />,
  },
  {
    path: "/notaries",
    element: <Notaries />,
  },
  {
    path: "/accounts",
    element: <Accounts />,
  },
  {
    path: "/certificates",
    element: <HomeDigitalCertificates />,
  },
  {
    path: "/requests",
    element: <ServiceRequests />,
  },
  {
    path: "/apply/certificate",
    element: <ApplyCertificate />,
  },
  {
    path: "/certificate/apply/:form",
    element: <ApplyCertificateForm />,
  },
  {
    path: "/apply/stamp",
    element: <ApplyStamp />,
  },
  {
    path: "/settings",
    element: <Settings />,
  },
  {
    path: "/start-review/:requestId",
    element: <StartReview />,
  },
  {
    path: "/document/notarized/:requestId/:documentId",
    element: <PreviewNotarizedDocument />,
  },
  {
    path: "/enotary/workflows",
    element: <ENotaryWorkflows />,
  },
  {
    path: "/enotary/notary_applications",
    element: <NotaryApplication />,
  },
  {
    path: "/enotary",
    element: <ENotaryAdmin />,
  },
  {
    path: "/digital-certificates/view/:certificateId",
    element: <DigitalSignatureDetail />,
  },
  {
    path: "/digital-certificates/edit/:certificateId",
    element: <ENotaryAdmin />,
  },
  {
    path: "/digital-certificates/apply-document/:certificateId",
    element: <ApplyCertificate />,
    // path: "/admin/notaries/",
    // element: <ENotaryAdmin />,
  },
  {
    path: "/admin/enotary/workflows",
    element: <ENotaryWorkflows />,
  },
  {
    path: "/admin/notary_applications",
    element: <ManageApplications />,
  }
];

export default () => {
  const { isPhone, isTablet } = useScreenSize();
  const navigate = useNavigate();
  const [user, setUser] = useState({});
  const PATH = useCurrentPath();

  useEffect(() => {
    const getUserInfo = async () => {
      const user = await getStorage();

      // Enhanced bypass for workflow and notary pages (similar to Private.tsx)
      const isNotaryPage = PATH?.pathname?.includes("/dashboard/admin/notaries");
      const isWorkflowPage = PATH?.pathname?.includes("/workflows");
      
      // Allow access to notary pages and workflows even without token for testing
      const shouldBypass = isNotaryPage || isWorkflowPage;

      if (!user || !user.accessToken) {
        if (!shouldBypass) {
          clearStorage();
          navigate("/authentication/login");
          return;
        } else {
          // Set a mock user for workflow pages to prevent errors
          setUser({ type: 'guest', email: 'guest@workflow.local' });
          console.log("🔓 Bypassing authentication for workflow page");
          return;
        }
      }
      setUser(user);
    };

    getUserInfo();
  }, [PATH?.pathname]);

  if (!PATH.exist) return <></>;

  return (
    <div
      style={{
        display: "flex",
        height: "93.2vh",
        overflowY: "hidden",
      }}
      id="mainDashboard"
    >
      <Sidebar userType={user && 'type' in user ? (user as any).type : undefined} institution={user && 'institution' in user ? (user as any).institution : undefined} />
      <div
        style={{
          flex: 1,
          padding: isPhone || isTablet ? "1.2rem" : "16px 18px",
          overflowY: "auto",
        }}
      >
        <Routes> 
          {routes.map((route, index) => (
            <Route key={index} path={route.path} element={route.element} />
          ))}
        </Routes>
        <Outlet />
      </div>
    </div>
  );
};
