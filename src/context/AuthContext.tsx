import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import type { AuthPayload, AuthUser, LoginRequest, RegisterRequest } from "../types/auth";
import { loginUser, registerUser } from "../services/api";
import {
  clearAuthStorage,
  getStoredToken,
  getStoredUser,
  saveAuthStorage,
} from "../utils/authStorage";
import { AuthContext, type AuthContextValue } from "./authContextShared";

const AUTH_UNAUTHORIZED_EVENT = "auth:unauthorized";

const persistAuth = ({ token, user }: AuthPayload): void => {
  saveAuthStorage(token, user);
};

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [token, setToken] = useState<string | null>(() => {
    if (typeof window === "undefined") {
      return null;
    }
    return getStoredToken();
  });
  const [user, setUser] = useState<AuthUser | null>(() => {
    if (typeof window === "undefined") {
      return null;
    }
    return getStoredUser();
  });
  const [isInitializing] = useState(false);

  const logout = useCallback(() => {
    clearAuthStorage();
    setToken(null);
    setUser(null);
  }, []);

  useEffect(() => {
    const onUnauthorized = () => {
      logout();
      window.location.href = "/login";
    };

    window.addEventListener(AUTH_UNAUTHORIZED_EVENT, onUnauthorized);
    return () => window.removeEventListener(AUTH_UNAUTHORIZED_EVENT, onUnauthorized);
  }, [logout]);

  const login = useCallback(async (payload: LoginRequest) => {
    const authData = await loginUser(payload);
    persistAuth(authData);
    setToken(authData.token);
    setUser(authData.user);
  }, []);

  const register = useCallback(async (payload: RegisterRequest) => {
    const authData = await registerUser(payload);
    persistAuth(authData);
    setToken(authData.token);
    setUser(authData.user);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      isInitializing,
      login,
      register,
      logout,
    }),
    [isInitializing, login, logout, register, token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
