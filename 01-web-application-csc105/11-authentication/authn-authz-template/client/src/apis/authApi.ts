import axios, { type AxiosError } from "axios";
import type { LoginFormData, RegisterFormData } from "../schemas/authSchemas";
import type { User } from "../types";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true,
});

interface ApiError {
  message: string;
}

function getErrorMessage(err: unknown): string {
  const error = err as AxiosError<ApiError>;
  return error.response?.data?.message ?? "Something went wrong";
}

export async function loginUser(data: LoginFormData): Promise<User> {
 try {
    const response = await api.post<User>("/auth/login", data);
    return response.data;
  } catch (err) {
    throw new Error(getErrorMessage(err), { cause: err });
  }
}

export async function registerUser(data: RegisterFormData): Promise<User> {
  try {
    const response = await api.post<User>("/auth/register", data);
    return response.data;
  } catch (err) {
    throw new Error(getErrorMessage(err), { cause: err });
  }
}

export async function logoutUser(): Promise<void> {
  try {
    await api.post("/auth/logout");
  } catch (err) {
    throw new Error(getErrorMessage(err), { cause: err });
  }
}

export async function getCurrentUser(): Promise<User> {
  try {
    const response = await api.get<User>("/auth/me");
    return response.data;
  } catch (err) {
    throw new Error(getErrorMessage(err), { cause: err });
  }
}

export default api;
