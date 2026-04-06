import { Link, NavLink } from "react-router-dom";
import type { PropsWithChildren } from "react";
import {
  Calculator,
  ChartSpline,
  History,
  Home,
  LogIn,
  LogOut,
  UserPlus,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";

const desktopNavItemClass = ({ isActive }: { isActive: boolean }) =>
  `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
    isActive
      ? "bg-indigo-600 text-white shadow-[0_8px_20px_rgba(79,70,229,0.35)]"
      : "text-slate-200 hover:bg-slate-800 hover:text-white"
  }`;

const mobileNavItemClass = ({ isActive }: { isActive: boolean }) =>
  `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-300 ${
    isActive
      ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-sm"
      : "text-slate-700 hover:bg-white hover:text-slate-900"
  }`;

export const AppShell = ({ children }: PropsWithChildren) => {
  const { isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-blue-100 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200/60 bg-white/70 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/" className="text-xl font-bold tracking-tight text-slate-900">
            SmartEMI
          </Link>
          <Sparkles className="h-5 w-5 text-indigo-600" />
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[252px_1fr]">
        <aside className="hidden h-fit rounded-2xl border border-slate-700 bg-slate-900 p-6 text-white shadow-[0_20px_45px_rgba(15,23,42,0.35)] lg:block">
          <div className="mb-6">
            <Link to="/" className="text-xl font-bold tracking-tight text-white">
              SmartEMI
            </Link>
            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-indigo-300">
              FINTECH CONSOLE
            </p>
          </div>

          <nav className="space-y-3">
            <NavLink to="/" className={desktopNavItemClass}>
              <Home className="h-4 w-4" />
              Home
            </NavLink>
            <NavLink to="/calculator" className={desktopNavItemClass}>
              <Calculator className="h-4 w-4" />
              EMI Calculate
            </NavLink>
            {isAuthenticated ? (
              <>
                <NavLink to="/dashboard" className={desktopNavItemClass}>
                  <ChartSpline className="h-4 w-4" />
                  Dashboard
                </NavLink>
                <NavLink to="/history" className={desktopNavItemClass}>
                  <History className="h-4 w-4" />
                  History
                </NavLink>
                <button
                  type="button"
                  onClick={logout}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-300 transition-all duration-300 hover:-translate-y-0.5 hover:bg-rose-500/15 hover:text-rose-200"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={desktopNavItemClass}>
                  <LogIn className="h-4 w-4" />
                  Login
                </NavLink>
                <NavLink to="/register" className={desktopNavItemClass}>
                  <UserPlus className="h-4 w-4" />
                  Register
                </NavLink>
              </>
            )}
          </nav>
        </aside>

        <main className="page-fade-in space-y-6">
          <nav className="saas-card flex items-center gap-2 overflow-x-auto lg:hidden">
            <NavLink to="/" className={mobileNavItemClass}>
              <Home className="h-4 w-4" />
              Home
            </NavLink>
            <NavLink to="/calculator" className={mobileNavItemClass}>
              <Calculator className="h-4 w-4" />
              EMI Calculate
            </NavLink>
            {isAuthenticated ? (
              <>
                <NavLink to="/dashboard" className={mobileNavItemClass}>
                  <ChartSpline className="h-4 w-4" />
                  Dashboard
                </NavLink>
                <NavLink to="/history" className={mobileNavItemClass}>
                  <History className="h-4 w-4" />
                  History
                </NavLink>
                <button
                  type="button"
                  onClick={logout}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-600 transition-all duration-300 hover:-translate-y-0.5 hover:bg-rose-50"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={mobileNavItemClass}>
                  <LogIn className="h-4 w-4" />
                  Login
                </NavLink>
                <NavLink to="/register" className={mobileNavItemClass}>
                  <UserPlus className="h-4 w-4" />
                  Register
                </NavLink>
              </>
            )}
          </nav>

          {children}
        </main>
      </div>
    </div>
  );
};
