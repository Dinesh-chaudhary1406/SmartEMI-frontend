import axios from "axios";
import type { AxiosError } from "axios";
import type { ApiErrorResponse, ApiResponse } from "../types/api";
import type { EmiInput, EmiResult } from "../types/emi";
import type {
  AffordabilityInput,
  AffordabilityResult,
} from "../types/affordability";
import type { AiAdviceInput, AiAdviceResult } from "../types/ai";
import type { AuthPayload, LoginRequest, RegisterRequest } from "../types/auth";
import type { LoanAnalysisHistoryItem } from "../types/history";
import { AUTH_TOKEN_KEY, clearAuthStorage } from "../utils/authStorage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = window.localStorage.getItem(AUTH_TOKEN_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const statusCode = error?.response?.status as number | undefined;
    if (statusCode === 401 && typeof window !== "undefined") {
      clearAuthStorage();
      window.dispatchEvent(new Event("auth:unauthorized"));
    }
    return Promise.reject(error);
  },
);

const getErrorMessage = (error: unknown): string => {
  const axiosError = error as AxiosError<ApiErrorResponse>;
  return (
    axiosError.response?.data?.message ||
    axiosError.message ||
    "Something went wrong. Please try again."
  );
};

const getData = async <TResponse>(endpoint: string): Promise<TResponse> => {
  try {
    const response = await apiClient.get<ApiResponse<TResponse>>(endpoint);
    return response.data.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

const postData = async <TResponse, TRequest>(
  endpoint: string,
  payload: TRequest,
): Promise<TResponse> => {
  try {
    const response = await apiClient.post<ApiResponse<TResponse>>(
      endpoint,
      payload,
    );
    return response.data.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

const deleteData = async (endpoint: string): Promise<void> => {
  try {
    await apiClient.delete(endpoint);
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
};

export const calculateEMI = (payload: EmiInput): Promise<EmiResult> => {
  return postData<EmiResult, EmiInput>("/api/emi/calculate", payload);
};

export const loginUser = (payload: LoginRequest): Promise<AuthPayload> => {
  return postData<AuthPayload, LoginRequest>("/api/auth/login", payload);
};

export const registerUser = (payload: RegisterRequest): Promise<AuthPayload> => {
  return postData<AuthPayload, RegisterRequest>("/api/auth/register", payload);
};

export const checkAffordability = (
  payload: AffordabilityInput,
): Promise<AffordabilityResult> => {
  return postData<AffordabilityResult, AffordabilityInput>(
    "/api/affordability/check",
    payload,
  );
};

export const getAIAdvice = (payload: AiAdviceInput): Promise<AiAdviceResult> => {
  return postData<AiAdviceResult, AiAdviceInput>("/api/ai/advice", payload);
};

export const getAnalysisHistory = (): Promise<LoanAnalysisHistoryItem[]> => {
  return getData<LoanAnalysisHistoryItem[]>("/api/analysis/history");
};

export const deleteAnalysisHistoryItem = (analysisId: string): Promise<void> => {
  return deleteData(`/api/analysis/${analysisId}`);
};
