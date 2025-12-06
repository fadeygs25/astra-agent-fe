// HTTP client utility

import axios, { AxiosRequestConfig } from "axios";

import { API_BASE_URL } from "./constants";

export class ApiError extends Error {
  constructor(
    public status: number,
    public statusText: string,
    message?: string
  ) {
    super(message || `API Error: ${status} ${statusText}`);
    this.name = "ApiError";
  }
}

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

function extractErrorMessage(error: unknown): string | undefined {
  if (
    error &&
    typeof error === "object" &&
    "message" in error &&
    typeof (error as { message?: unknown }).message === "string"
  ) {
    return (error as { message?: string }).message;
  }
  if (typeof error === "string") {
    return error;
  }
  return undefined;
}

export async function fetcher<T>(
  endpoint: string,
  config?: AxiosRequestConfig
): Promise<T> {
  // Check if API_BASE_URL is configured
  if (!API_BASE_URL) {
    throw new ApiError(
      500,
      "Configuration Error",
      "API base URL is not configured. Please set NEXT_PUBLIC_API_URL environment variable."
    );
  }

  try {
    const response = await apiClient.request<T>({
      url: endpoint,
      ...config,
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      // Handle network errors (e.g., backend not running)
      if (error.code === "ECONNREFUSED" || error.code === "ERR_NETWORK") {
        throw new ApiError(
          503,
          "Service Unavailable",
          `Unable to connect to API server at ${API_BASE_URL}. Please ensure the backend is running.`
        );
      }

      const status = error.response?.status ?? 500;
      const statusText = error.response?.statusText ?? "Unknown Error";
      const responseData = error.response?.data;
      const message =
        extractErrorMessage(responseData) ??
        (typeof responseData === "string" ? responseData : undefined) ??
        error.message;
      throw new ApiError(status, statusText, message);
    }
    throw error;
  }
}
