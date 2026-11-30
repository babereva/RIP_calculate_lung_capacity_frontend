import type { FC } from "react";
import { Outlet } from "react-router-dom";
import { TabBar } from "./components/TabBar";
import { LoadingOverlay } from "./components/LoadingOverlay";
import "./MobileApp.css";

export const AppLayout: FC = () => {
  return (
    <div className="appShell">
      <main className="appContent">
        <Outlet />
      </main>
      <TabBar />
      <LoadingOverlay />
    </div>
  );
};
