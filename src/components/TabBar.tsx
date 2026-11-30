import type { FC } from "react";
import { Nav, Navbar } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { LOGOUT_LABEL, ROUTES, ROUTE_LABELS, type RouteKeyType } from "../Routes";
import { api } from "../api";
import { logoutPulmonologist, TOKEN_KEY } from "../modules/auth";
import { resetFilter } from "../slices/patientCategoriesSlice";
import { resetUser } from "../slices/userSlice";
import type { AppDispatch, RootState } from "../store";
import "./TabBar.css";
import { publicUrl } from "../modules/publicUrl";

interface TabItem {
  key: RouteKeyType;
  icon: string;
  activeIcon: string;
}

const TABS: TabItem[] = [
  { key: "FEED", icon: "icon_home_white.png", activeIcon: "icon_home_blue.png" },
  { key: "DRAFT", icon: "icon_plus_white.png", activeIcon: "icon_plus_blue.png" },
  { key: "CATEGORIES", icon: "icon_dashboard_white.png", activeIcon: "icon_dashboard_blue.png" },
  { key: "LOGIN", icon: "icon_login_white.svg", activeIcon: "icon_login_white.svg" },
];

export const TabBar: FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const isAuthenticated = useSelector((state: RootState) => state.user.isAuthenticated);
  const isPending = useSelector(
    (state: RootState) => state.patientCategories.status === "pending",
  );

  const handleLogout = async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) await logoutPulmonologist(token).catch(() => undefined);
    localStorage.removeItem(TOKEN_KEY);
    api.setSecurityData(null);
    navigate(ROUTES.CATEGORIES);
    dispatch(resetUser());
    dispatch(resetFilter());
  };

  return (
    <Navbar className="tabBar" variant="dark">
      <Nav className="tabBarNav">
        {TABS.map((tab) => {
          const path = ROUTES[tab.key];
          const isActive = location.pathname.startsWith(path);
          const isLogout = tab.key === "LOGIN" && isAuthenticated;
          const disabled = isPending || (tab.key === "DRAFT" && !isAuthenticated);

          return (
            <Nav.Link
              key={tab.key}
              as="button"
              type="button"
              className={`tabBarItem ${isActive ? "tabBarItemActive" : ""}`}
              disabled={disabled}
              onClick={() => (isLogout ? handleLogout() : navigate(path))}
            >
              <img
                className="tabBarIcon"
                src={publicUrl(`icons/${isActive ? tab.activeIcon : tab.icon}`)}
                alt=""
              />
              {isLogout ? LOGOUT_LABEL : ROUTE_LABELS[tab.key]}
            </Nav.Link>
          );
        })}
      </Nav>
    </Navbar>
  );
};

export default TabBar;
