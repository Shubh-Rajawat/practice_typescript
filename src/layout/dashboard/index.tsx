import { useState } from "react";
import { DashboardLayoutType } from "@/types/Dashboard/Layout";
import "./styles.css";
import Navbar from "@/components/navbar";
import { SidebarContext } from "@/context/SidebarContext";
import { FilterContext } from "@/context/FilterContext";

function DashboardLayout({
  children,
  navbarContainerType,
}: DashboardLayoutType) {
  const [expanded, setSidebarExpand] = useState(true);
  const [filters, setFilters] = useState({});
  return (
    <SidebarContext.Provider value={{ expanded, setSidebarExpand }}>
      <Navbar containerType={navbarContainerType} toggleSidebarIcon="menu" />
      <div className="dashboardLayout" style={{ position: "relative" }}>
        <FilterContext.Provider value={{ filters, setFilters }}>
          {children}
        </FilterContext.Provider>
      </div>
    </SidebarContext.Provider>
  );
}

export default DashboardLayout;
