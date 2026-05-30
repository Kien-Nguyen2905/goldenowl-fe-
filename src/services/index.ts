import axios from "axios";
import type { AxiosRequestConfig } from "axios";
const BASE_URL = import.meta.env.VITE_BASE_URL_APP as string;

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 35000,
});

client.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const customError = error.response?.data || {
      message: error.message || "Internal Server Error",
      statusCode: error.response?.status || 500,
      error: error.response?.statusText || "Internal Server Error",
    };
    return Promise.reject(customError);
  },
);

export const ApiUtils = {
  async request<T = any>(
    url: string,
    params?: Record<string, any>,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const headers: Record<string, string> = {};

    return client.request<any, T>({
      url,
      method: "GET",
      headers,
      params,
      ...config,
    });
  },
};
