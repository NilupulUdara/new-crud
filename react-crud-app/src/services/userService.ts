import axios from "axios";
import type { RegisterData, LoginData, AuthResponse } from "../types/User";

const API_URL = "http://localhost:8000/api";

export const registerUser = (data: RegisterData) =>
  axios.post<AuthResponse>(API_URL + "/register", data);

export const loginUser = (data: LoginData) =>
  axios.post<AuthResponse>(API_URL + "/login", data);

// export const logoutUser = () =>
//   axios.post(API_URL + "/logout");

export const logoutUser = () => {
  const token = localStorage.getItem("token");
  return axios.post(API_URL + "/logout", {}, {
    headers: { Authorization: `Bearer ${token}` }
  });
};
