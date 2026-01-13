import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

/**
 * Standard unwrap helper
 */
export async function unwrap<T>(promise: Promise<any>): Promise<T> {
  const res = await promise;

  if (!res.data?.success) {
    throw new Error(res.data?.error?.message || "API Error");
  }

  return res.data.data;
}