import type { AuthUser } from "../types/auth";

export const AUTH_TOKEN_KEY = "smartemi_token";
export const AUTH_USER_KEY = "smartemi_user";

export const clearAuthStorage = (): void => {
  window.localStorage.removeItem(AUTH_TOKEN_KEY);
  window.localStorage.removeItem(AUTH_USER_KEY);
};

export const saveAuthStorage = (token: string, user: AuthUser): void => {
  window.localStorage.setItem(AUTH_TOKEN_KEY, token);
  window.localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
};

export const getStoredToken = (): string | null => {
  return window.localStorage.getItem(AUTH_TOKEN_KEY);
};

export const getStoredUser = (): AuthUser | null => {
  const rawUser = window.localStorage.getItem(AUTH_USER_KEY);
  if (!rawUser) {
    return null;
  }

  try {
    return JSON.parse(rawUser) as AuthUser;
  } catch {
    return null;
  }
};
