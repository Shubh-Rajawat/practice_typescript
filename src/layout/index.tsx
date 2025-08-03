import Navbar from "@/components/navbar";
import React from "react";

function AppLayout({
  children,
  navbarContainerType,
  styles,
}: {
  children: React.ReactNode;
  navbarContainerType?: "container-fluid" | "container" | undefined;
  styles?: any;
  showNavbar?: boolean;
}) {
  return (
    <>
      <Navbar containerType={navbarContainerType} />
      <div style={{ ...styles }}>{children}</div>
    </>
  );
}

export default AppLayout;
