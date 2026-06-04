import axios, { type AxiosError } from "axios";
import type { AdminStats } from "../types";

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

export async function getAdminStats(): Promise<AdminStats> {
  try {
    const response = await api.get<AdminStats>("/admin/stats");
    return response.data;
  } catch (err) {
    throw new Error(getErrorMessage(err), { cause: err });
  }
}
