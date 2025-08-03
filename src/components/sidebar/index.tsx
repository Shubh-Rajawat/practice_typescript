import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./styles.css";
import Icon from "../icon";
import useCurrentPath from "@/hooks/useCurrentPath";
import { Sidenav as LibSidebar, Nav } from "rsuite";
import { SidebarContext } from "@/context/SidebarContext";
import useScreenSize from "@/hooks/useScreenSize";
import { LanguageContext } from "@/context/LanguageContext";
import { FilterContext } from "@/context/FilterContext";
import { defineAccess } from "@/utils/common/permissions";

const MenuItem = ({
  icon,
  name,
  menus,
}: {
  route: string;
  icon?: string;
  name: string;
  menus?: any;
}) => {
  return (
    <>
      {icon && (
        <div className="sidebarMenuIcon">
          <Icon name={icon} />
        </div>
      )}
      <div className="sidebarMenu">
        <span style={{fontSize: 14, fontWeight:'bold'}}>{name}</span>
      </div>
      {menus?.length > 0 && (
        <div className="menusCollapse">
          <Icon name="keyboard_arrow_up" styles={{ fontSize: 18 }} />
        </div>
      )}
    </>
  );
};

// Define menu type
interface MenuType {
  name: string;
  icon: string;
  route: string;
  menus?: { name: string; route: string }[];
}

function Sidebar({userType, institution}: {userType: any; institution: any}) {
  const { pathname } = useCurrentPath();
  const navigate = useNavigate();
  const { expanded, setSidebarExpand } = useContext(SidebarContext);
  const { isPhone, isTablet } = useScreenSize();
  const { translation } = useContext(LanguageContext);
  const { setFilters } = useContext(FilterContext);

  // Debug: Log sidebar props
  console.log("🔍 Sidebar props - userType:", userType, "institution:", institution);

  useEffect(() => {
    if (isPhone || isTablet) {
      return setSidebarExpand(false);
    }
    setSidebarExpand(true);
  }, [isPhone, isTablet]);

  const menus: MenuType[] = [
    {
      name: translation.home,
      icon: "home",
      route: "/dashboard/home",
    },
  ]

  if(defineAccess({action: "view" , resource: "analytics"})){
    menus.push({
      name: translation.analytics,
      icon: "grid_view",
      route: "/dashboard/analytics",
    })
  }

  if(defineAccess({action: "view" , resource: "appointments"})){
    menus.push({
      name: translation.requests,
      icon: "quiz",
      route: "/dashboard/requests",
    })
  }

  if(defineAccess({action: "view" , resource: "appointments"})){
    menus.push({
      name: translation.my_appointments,
      icon: "calendar_month",
      route: "/dashboard/appointments",
    })
  }

  if(defineAccess({action: "view" , resource: "notarized_documents"})){
    menus.push({
      name: translation.notarized_documents,
      icon: "description",
      route: "/dashboard/documents",
    })
  }

  if(defineAccess({action: "view" , resource: "digital_certificates"})){
    menus.push({
      name: translation.digital_certificates,
      icon: "card_membership",
      route: "/dashboard/certificates",
    })
  }

  if(defineAccess({action: "view", resource: "notaries"})){
    menus.push({
      name: translation.notaries,
      icon: "groups",
      route: "/dashboard/notaries",
    })
  }

  if(defineAccess({action: "view" , resource: "notary_services"})){
    menus.push({
      name: translation.services,
      icon: "list_alt",
      route: "/dashboard/services",
    })
  }

  if(defineAccess({action: "view" , resource: "institutions"})){
    menus.push({
      name: translation.institutions,
      icon: "account_balance",
      route: "/dashboard/institutions",
    })
  }

  if(defineAccess({action: "view" , resource: "users"})){
    menus.push({
      name: translation.accounts,
      icon: "account_box",
      route: "/dashboard/accounts",
    })
  }

  // if (defineAccess({ action: "view", resource: "workflows" })) {
  //   menus.push({
  //     name: "E-Notary Admin",
  //     icon: "admin_panel_settings",
  //     route: `/dashboard/admin/notaries`,
  //   })
  // }

  // Add E-Notary Admin menu if user has access
  if(defineAccess({action: "view" , resource: "enotary_admin"})){
    menus.push({
      name: "E-Notary Admin",
      icon: "admin_panel_settings",
      route: "/dashboard/enotary",
    })
  }

  menus.push({
    name: translation.settings,
    icon: "settings",
    route: "/dashboard/settings",
  })

  menus.filter(Boolean) as {
    name: string;
    icon: string;
    route: string;
    menus?: { name: string; route: string }[];
  }[];

  return (
    <div
      className={`bg-white border-end h-100 d-flex flex-column ${
        expanded ? `${(isPhone || isTablet) && "position-fixed start-0 top-0"} shadow-sm` : "d-none"
      }`}
      style={{
        width: 240,
        transition: "all 0.3s ease",
        zIndex: 1050,
        borderColor: "#e5e7eb",
      }}
      id="sidebar"
    >

      <LibSidebar appearance="subtle" className="bg-white h-100">
        <LibSidebar.Body className="p-0">
          {/* Navigation */}
          <nav className="flex-fill px-3 py-4">
            <div className="mb-4">
              <p
                className="text-uppercase fw-medium mb-3"
                style={{
                  fontSize: "11px",
                  color: "#9ca3af",
                  letterSpacing: "0.05em",
                }}
              >
                Main Menu
              </p>
              <Nav activeKey="0" className="flex-column">
                {menus.map((menu: any, m: number) => {
                  const active = menu.route === pathname

                  if (menu.menus) {
                    return (
                      <div key={m} className="mb-1">
                        <Nav.Menu
                          eventKey={m}
                          title={
                            <div
                              className={`d-flex align-items-center w-100 rounded-2 ${
                                active ? "text-primary border-end border-primary border-2" : "text-muted"
                              }`}
                              style={{
                                transition: "all 0.2s ease",
                                cursor: "pointer",
                                backgroundColor: active ? "#eff6ff" : "transparent",
                                fontSize: "14px",
                                fontWeight: "500",
                              }}
                            >
                              <Icon
                                name={menu.icon}
                                styles={{
                                  fontSize: "20px",
                                  marginRight: "12px",
                                  color: active ? "#0D47A1" : "#6b7280",
                                }}
                              />
                              <MenuItem name={menu.name} route={menu.route} />
                            </div>
                          }
                        >
                          <div className="ms-4 mt-1">
                            {menu.menus.map((subMenu: { name: string; route: string }, s: number) => {
                              const subActive = subMenu.route === pathname
                              return (
                                <Nav.Item
                                  key={s}
                                  eventKey={`${m}-${s}`}
                                  active={subActive}
                                  onClick={() => {
                                    setFilters({})
                                    if (isPhone || isTablet) {
                                      setSidebarExpand(false)
                                    }
                                    navigate(subMenu.route)
                                  }}
                                  className="mb-1"
                                >
                                  <div
                                    className={`d-flex align-items-center px-3 py-2 rounded-2 ${
                                      subActive
                                        ? "text-primary border-end border-primary border-2"
                                        : "text-muted sidebar-submenu-hover"
                                    }`}
                                    style={{
                                      transition: "all 0.2s ease",
                                      cursor: "pointer",
                                      fontSize: "13px",
                                      fontWeight: "500",
                                      backgroundColor: subActive ? "#eff6ff" : "transparent",
                                    }}
                                  >
                                    <div
                                      className={`rounded-circle me-3 ${subActive ? "bg-primary" : "bg-secondary"}`}
                                      style={{ width: "4px", height: "4px" }}
                                    />
                                    <MenuItem name={subMenu.name} route={subMenu.route} />
                                  </div>
                                </Nav.Item>
                              )
                            })}
                          </div>
                        </Nav.Menu>
                      </div>
                    )
                  }

                  return (
                    <div key={m} className="mb-1">
                      <Nav.Item
                        eventKey={m}
                        active={active}
                        onClick={() => {
                          setFilters({})
                          if (isPhone || isTablet) {
                            setSidebarExpand(false)
                          }
                          navigate(menu.route)
                        }}
                      >
                        <div
                          className={`d-flex align-items-center w-100 px-3 py-2 rounded-2 sidebar-nav-hover ${
                            active ? "text-primary border-end border-primary border-2" : "text-muted"
                          }`}
                          style={{
                            transition: "all 0.2s ease",
                            cursor: "pointer",
                            backgroundColor: active ? "#eff6ff" : "transparent",
                            fontSize: "14px",
                            fontWeight: "500",
                          }}
                        >
                          <Icon
                            name={menu.icon}
                            styles={{
                              fontSize: "20px",
                              marginRight: "12px",
                              color: active ? "#0D47A1" : "#6b7280",
                            }}
                          />
                          <MenuItem name={menu.name} route={menu.route} menus={menu.menus} />
                        </div>
                      </Nav.Item>
                    </div>
                  )
                })}
              </Nav>
            </div>

      
          </nav>


        </LibSidebar.Body>
      </LibSidebar>

      {/* Mobile Overlay */}
      {(isPhone || isTablet) && expanded && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
          style={{ zIndex: -1 }}
          onClick={() => setSidebarExpand(false)}
        />
      )}
    </div>
  );
}

export default Sidebar;
