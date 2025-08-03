import { Route, Routes, Outlet } from "react-router-dom";

import { NavigationType } from "@/types/Navigation";
import useCurrentPath from "@/hooks/useCurrentPath";
import Admin from "./admin";

import DashboardLayout from "@/layout/dashboard";

export const routes: NavigationType[] = [
  {
    path: "/*",
    element: <Admin />,
  },
  
];

export default () => {
  const PATH = useCurrentPath();

  if (!PATH.exist) return <></>;

  return (
    <DashboardLayout>
      <Routes>
        {routes.map((route, index) => (
          <Route key={index} path={route.path} element={route.element} />
        ))}
      </Routes>
      <Outlet />
    </DashboardLayout>
  );
};
