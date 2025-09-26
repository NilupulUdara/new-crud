import axios from "axios";
import type { Post } from "../types/Post";

const API_URL = "http://localhost:8000/api";

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getPosts = () => api.get<Post[]>("/posts");
export const createPost = (data: Omit<Post, "id" |  "user_id">) =>
  api.post<Post>("/posts", data);
export const getPost = (id: number | string) => api.get<Post>(`/posts/${id}`);
export const updatePost = (id: number | string, data: Omit<Post, "id">) =>
  api.put<Post>(`/posts/${id}`, data);
export const deletePost = (id: number | string) =>
  api.delete<Post>(`/posts/${id}`);
