export const ROUTES = {
  FEED: "/patient-category-feed",
  DRAFT: "/patient-category-draft",
  CATEGORIES: "/patient-categories",
  LOGIN: "/login",
};

export type RouteKeyType = keyof typeof ROUTES;

export const ROUTE_LABELS: { [key in RouteKeyType]: string } = {
  FEED: "Лента",
  DRAFT: "Добавление",
  CATEGORIES: "Плитка",
  LOGIN: "Вход",
};

export const LOGOUT_LABEL = "Выход";
