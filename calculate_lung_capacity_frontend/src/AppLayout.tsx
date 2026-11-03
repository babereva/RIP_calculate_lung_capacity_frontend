import { useState, type FC } from "react";
import { Outlet } from "react-router-dom";
import type { PatientCategory } from "./modules/patientCategoryApi";
import { TabBar } from "./components/TabBar";
import "./MobileApp.css";

export interface AppOutletContext {
  cards: PatientCategory[];
  setCards: (cards: PatientCategory[]) => void;
}

export const AppLayout: FC = () => {
  const [cards, setCards] = useState<PatientCategory[]>([]);

  return (
    <div className="appShell">
      <main className="appContent">
        <Outlet context={{ cards, setCards }} />
      </main>
      <TabBar />
    </div>
  );
};
