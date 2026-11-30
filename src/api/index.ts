import { Api } from "./Api";

export const api = new Api<string | null>({
  baseURL: "/api",
  securityWorker: (token) =>
    token ? { headers: { Authorization: `Bearer ${token}` } } : {},
});
