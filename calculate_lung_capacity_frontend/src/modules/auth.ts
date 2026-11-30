import axios from "axios";

export const TOKEN_KEY = "patient_category_access_token";

export interface LoginResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

export const loginPulmonologist = (username: string, password: string) =>
  axios.post<LoginResponse>("/api/users/login", { username, password });

export const logoutPulmonologist = (token: string) =>
  axios.post("/api/users/logout", null, {
    headers: { Authorization: `Bearer ${token}` },
  });
