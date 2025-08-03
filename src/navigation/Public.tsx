import { Route, Routes, Outlet } from "react-router-dom";

import { NavigationType } from "@/types/Navigation";
import SplashPage from "@/screens/splash";
import useCurrentPath from "@/hooks/useCurrentPath";
import LandingPage from "@/screens/landing";
import { Authentication } from "@/screens/authentication";
import NoInternet from "@/screens/noInternet";
import VideoCall from "@/screens/call/video";
import MyRoom from "@/screens/call/room";

export const routes: NavigationType[] = [
  {
    path: "/",
    element: <SplashPage firstLoad />,
  },
  {
    path: "/no-internet",
    element: <NoInternet />,
  },
  {
    path: "/landing",
    element: <LandingPage />,
  },
  {
    path: "/authentication/*",
    element: <Authentication />,
  },
  {
    path: "/call/video/:roomId/:name",
    element: <VideoCall />,
  },
  {
    path: "/video/secure/:roomId/:name/:token",
    element: <MyRoom />,
  },
];

export default () => {
  const PATH = useCurrentPath();

  if (!PATH.exist) return <></>;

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
