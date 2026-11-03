import type { FC } from "react";
import { Nav, Navbar } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import { ROUTES, ROUTE_LABELS, type RouteKeyType } from "../Routes";
import "./TabBar.css";

interface TabItem {
  key: RouteKeyType;
  icon: string;
  activeIcon: string;
  disabled: boolean;
}

const TABS: TabItem[] = [
  { key: "FEED", icon: "icon_home_white.png", activeIcon: "icon_home_blue.png", disabled: false },
  { key: "DRAFT", icon: "icon_plus_white.png", activeIcon: "icon_plus_white.png", disabled: true },
  { key: "CATEGORIES", icon: "icon_dashboard_white.png", activeIcon: "icon_dashboard_blue.png", disabled: false },
  { key: "LOGIN", icon: "icon_login_white.svg", activeIcon: "icon_login_white.svg", disabled: true },
];

export const TabBar: FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Navbar className="tabBar" variant="dark">
      <Nav className="tabBarNav">
        {TABS.map((tab) => {
          const path = ROUTES[tab.key];
          const isActive = location.pathname.startsWith(path);

          return (
            <Nav.Link
              key={tab.key}
              as="button"
              type="button"
              className={`tabBarItem ${isActive ? "tabBarItemActive" : ""}`}
              disabled={tab.disabled}
              onClick={() => navigate(path)}
            >
              <img
                className="tabBarIcon"
                src={`/icons/${isActive ? tab.activeIcon : tab.icon}`}
                alt=""
              />
              {ROUTE_LABELS[tab.key]}
            </Nav.Link>
          );
        })}
      </Nav>
    </Navbar>
  );
};

export default TabBar;
