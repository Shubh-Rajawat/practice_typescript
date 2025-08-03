import { Route, Routes, Outlet } from "react-router-dom";

import { NavigationType } from "@/types/Navigation";
import Dashboard from "@/screens/dashboard";
import useCurrentPath from "@/hooks/useCurrentPath";
import { getStorage } from "@/utils/storage";
import { useEffect, useState } from "react";

export const routes: NavigationType[] = [
  {
    path: "/dashboard/*",
    element: <Dashboard />,
  },
];

export default () => {
  const PATH = useCurrentPath();
  const [token, setToken] = useState<string | null>(null);

  const fetchUserToken = async () => {
    try {
      const userLoggedIn = await getStorage();
      return userLoggedIn?.accessToken;
    } catch (error) {
      console.error("Error fetching user token:", error);
      return null;
    }
  };

  useEffect(() => {
    fetchUserToken().then(setToken);
  }, [token]);

  // Enhanced bypass for superadmin access to notary workflows and details
  const isNotaryPage = PATH?.pathname?.includes("/dashboard/admin/notaries");
  const isWorkflowPage = PATH?.pathname?.includes("/workflows");
  
  // Allow access to notary pages and workflows even without token for testing
  const shouldBypass = isNotaryPage || isWorkflowPage;
  
  if (PATH?.pathname?.includes("/dashboard/admin") && (!PATH.exist || !token) && !shouldBypass)
    return <></>;
  //  <SplashScreen />;

  return (
    <>
      <Routes>
        {routes.map((route, index) => (
          <Route key={index} path={route.path} element={route.element} />
        ))}
      </Routes>
      <Outlet />
    </>
  );
};
