import { useContext, useEffect, useState } from "react";
import Logo from "./logo";
import { Link, useNavigate } from "react-router-dom";
import "./styles.css";
import { LanguageContext } from "@/context/LanguageContext";
import { NavbarType } from "@/types/Navbar";
import { clearStorage, getStorage, setStorage } from "@/utils/storage";
import { UserType } from "@/types/User";

import { Dropdown, Avatar, IconButton, Stack, Text } from "rsuite";
import { Navbar as LibNavbar } from "rsuite";
import Button from "../button";
import { translations } from "@/internationalization";
import capitalizeText from "@/utils/common/capitalizeText";
import Icon from "../icon";

import userImagePlaceholder from "@/assets/userPhotoPlaceholder.png";
import useScreenSize from "@/hooks/useScreenSize";
import DropdownButton from "../button/dropdownButton";
import { SidebarContext } from "@/context/SidebarContext";
import AppointmentSearch from "../filters/appointment";
import { ThemeContext } from "@/context/ThemeContext";

export default function Navbar({
  containerType,
  toggleSidebarIcon,
}: NavbarType) {
  const navigate = useNavigate();
  const { translation, setLanguage } = useContext(LanguageContext);
  const { theme, setTheme } = useContext(ThemeContext);
  const [user, setUser] = useState<UserType>({
    email: "",
    userName: "",
    token: "",
  });
  const { isPhone, isTablet } = useScreenSize();
  const { expanded, setSidebarExpand } = useContext(SidebarContext);

  const publicMenus = [
    {
      name: translation.home,
      route: "/landing",
    },
    {
      name: translation.how_it_works,
      route: "/landing#how-it-works",
    },
  ];

  useEffect(() => {
    const fetchUserLoggedIn = async () => {
      try {
        const userLoggedIn = await getStorage();
        setUser(userLoggedIn);
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };

    fetchUserLoggedIn();
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, {
      passive: true,
    });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const onScroll = () => {
    const scrollY = window.pageYOffset;

    const navbar = document.getElementById("appNavbar");

    if (navbar && navbar.classList) {
      let navbarClassList = navbar.classList;

      if (scrollY >= 350) {
        if (navbarClassList) {
          navbarClassList.add("navbarFixed");
        }
      } else {
        navbarClassList.remove("navbarFixed");
      }
    }
  };

  const handleSetTheme = async () => {
    let modifiedTheme = !theme || theme === "light" ? "dark" : "light";

    setTheme ? setTheme(modifiedTheme) : null;

    await setStorage(modifiedTheme, "theme");
  };

  const handleLogout = async () => {
    await clearStorage();
    navigate("/authentication/login");
  };

  const handleToggleSidebar = () => {
    setSidebarExpand(!expanded);
  };

  const renderPublicMenus = (isDropdownItem?: boolean) => {
    if (!user?.accessToken) {
      return publicMenus.map((item, i) => {
        if (isDropdownItem) {
          return (
            <Dropdown.Item key={i}>
              <div className="dropdown-list-item">
                <Link to={item.route}>
                  <Text>{item.name}</Text>
                </Link>
              </div>
            </Dropdown.Item>
          );
        }

        return (
          <Stack.Item key={i} className="navbarItem">
            <Link to={item.route}>
              <Text>{item.name}</Text>
            </Link>
          </Stack.Item>
        );
      });
    }
  };

  const renderLanguage = () => {
    return (
      <Stack.Item>
        <DropdownButton
          minWidth="auto"
          appearance="subtle"
          placement="bottomEnd"
          trigger="hover"
          title={
            <div className="d-flex gap-2">
              <Avatar
                size="xs"
                circle
                src={translation.image || userImagePlaceholder}
              >
                {translation.default.charAt(0).toUpperCase()}
              </Avatar>
              {isPhone || isTablet ? (
                <Text>
                  {translation.default.charAt(0).toUpperCase()}
                  {translation.default.charAt(1).toUpperCase()}
                </Text>
              ) : (
                <Text>{capitalizeText(translation.default)}</Text>
              )}
            </div>
          }
        >
          {Object.keys(translations).map((key, i) => {
            return (
              <Dropdown.Item
                key={i}
                onClick={async () => {
                  const lng = translations[key as keyof typeof translations];
                  await setStorage(key, "language");
                  setLanguage(lng);
                }}
              >
                <div className="dropdown-list-item">
                  <img
                    src={translations[key as keyof typeof translations].image}
                  ></img>
                  <Text className="textBold">{capitalizeText(key)}</Text>
                </div>
              </Dropdown.Item>
            );
          })}
        </DropdownButton>
      </Stack.Item>
    );
  };

  return (
    <div className="appNavbar noPrint " id="appNavbar">
      <div className={containerType}>
        <div className="navbar-menus-container">
          <Stack wrap spacing={isPhone || isTablet ? 8 : 16}>
            {!user?.accessToken && isPhone && (
              <>
                <Stack.Item>
                  <DropdownButton
                    minWidth="auto"
                    appearance="subtle"
                    placement="bottomStart"
                    title={<Icon name="menu" />}
                    noCaret
                  >
                    {renderPublicMenus(true)}
                  </DropdownButton>
                </Stack.Item>
              </>
            )}
            {/* {(!isPhone || !isTablet) && ( */}
            <Stack.Item>
              <LibNavbar.Brand href="#" className="d-flex gap-4">
                {toggleSidebarIcon && (
                  <IconButton
                    onClick={handleToggleSidebar}
                    icon={<Icon name={toggleSidebarIcon} />}
                  />
                )}
                <Logo />
              </LibNavbar.Brand>
            </Stack.Item>
            {/* )} */}

            <Stack.Item grow={1} />
            {(!isPhone || !isTablet) && (
              <>
                {renderPublicMenus()}
                <Stack.Item>
                  {/* <Button
                    startIcon="search"
                    appearance="ghost"
                    text={translation.search_application}
                    onClick={() => navigate("/search")}
                  /> */}
                </Stack.Item>
              </>
            )}

            {(!isPhone || !isTablet) && renderLanguage()}

            {!user?.accessToken && (
              <Stack.Item>
                <Button
                  text={translation.login}
                  onClick={() => navigate("/authentication/login")}
                  appearance="default"
                />
              </Stack.Item>
            )}
            {!user?.accessToken && (
              <Stack.Item>
                <Button
                  style={{ backgroundColor: "#0D47A1", color: "#fff" }}
                  text={translation.get_started}
                  onClick={() => navigate("/authentication/createAccount")}
                />
              </Stack.Item>
            )}

            {!isPhone && !isTablet && (
              <Stack.Item>
                <IconButton
                  icon={
                    <Icon
                      name={theme === "light" ? "dark_mode" : "light_mode"}
                    />
                  }
                  size="xs"
                  appearance="subtle"
                  circle
                  onClick={handleSetTheme}
                />
              </Stack.Item>
            )}

            {user?.accessToken && (
              <>
                <Stack.Item>
                  <IconButton
                    icon={<Icon name="notifications" />}
                    size="xs"
                    appearance="subtle"
                    circle
                  />
                </Stack.Item>
                <Stack.Item>
                  <DropdownButton
                    minWidth="auto"
                    appearance="subtle"
                    title={
                      <div className="d-flex gap-2">
                        <Avatar size="xs" circle src={userImagePlaceholder} />
                        {(!isPhone || !isTablet) && (
                          <Text>
                            {user.user.username}
                          </Text>
                        )}
                      </div>
                    }
                    noCaret
                    placement="bottomEnd"
                    endIcon="more_vert"
                  >
                    <Dropdown.Item panel style={{ padding: 10, width: 160 }}>
                      <Text>{translation.signin_as}</Text>
                      <Text className="textBold">
                        {user.username}
                      </Text>
                    </Dropdown.Item>
                    <Dropdown.Separator />
                    <Dropdown.Item
                      onClick={() => navigate("/dashboard/profile")}
                    >
                      <div className="d-flex gap-2">
                        <Icon name="account_circle" />
                        {translation.my_profile}
                      </div>
                    </Dropdown.Item>
                    <Dropdown.Item
                      onClick={() => navigate("/dashboard/settings")}
                    >
                      <div className="d-flex gap-2">
                        <Icon name="settings" />
                        {translation.settings}
                      </div>
                    </Dropdown.Item>
                    {(isPhone || isTablet) && (
                      <>
                        <Dropdown.Item onClick={handleSetTheme}>
                          <div className="d-flex gap-2">
                            <Icon
                              name={
                                theme === "light" ? "dark_mode" : "light_mode"
                              }
                            />
                            {theme === "light" ? "Dark Mode" : "Light Mode"}
                          </div>
                        </Dropdown.Item>
                      </>
                    )}
                    <Dropdown.Item onClick={handleLogout}>
                      <div className="d-flex gap-2">
                        <Icon name="logout" />
                        {translation.sign_out}
                      </div>
                    </Dropdown.Item>
                  </DropdownButton>
                </Stack.Item>
              </>
            )}
          </Stack>
        </div>
      </div>
    </div>
  );
}
