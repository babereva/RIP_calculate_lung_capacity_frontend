import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./AppLayout";
import { ROUTES } from "./Routes";
import PatientCategoriesPage from "./pages/PatientCategoriesPage";
import { PatientCategoryFeedPage } from "./pages/PatientCategoryFeedPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to={ROUTES.FEED} replace />} />
          <Route path={ROUTES.CATEGORIES} element={<PatientCategoriesPage />} />
          <Route path={ROUTES.FEED} element={<PatientCategoryFeedPage />} />
          <Route path={`${ROUTES.FEED}/:id`} element={<PatientCategoryFeedPage />} />
          <Route path="*" element={<Navigate to={ROUTES.FEED} replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
