import { useEffect, useMemo, useState } from "react";
import { FileClock, History } from "lucide-react";
import {
  deleteAnalysisHistoryItem,
  getAnalysisHistory,
} from "../services/api";
import type { LoanAnalysisHistoryItem } from "../types/history";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

const getRiskClassName = (riskLevel: string): string => {
  const normalized = riskLevel.toLowerCase();
  if (normalized.includes("safe")) {
    return "bg-emerald-100 text-emerald-700 ring-emerald-200";
  }
  if (normalized.includes("high") || normalized.includes("danger")) {
    return "bg-rose-100 text-rose-700 ring-rose-200";
  }
  return "bg-amber-100 text-amber-700 ring-amber-200";
};

export const HistoryPage = () => {
  const [history, setHistory] = useState<LoanAnalysisHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const loadHistory = async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const data = await getAnalysisHistory();
      setHistory(data);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Failed to load loan analysis history.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadHistory();
  }, []);

  const handleDelete = async (analysisId: string) => {
    const confirmed = window.confirm("Delete this analysis from history?");
    if (!confirmed) {
      return;
    }

    setDeletingId(analysisId);
    try {
      await deleteAnalysisHistoryItem(analysisId);
      setHistory((previous) => previous.filter((item) => item.id !== analysisId));
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to delete history item.",
      );
    } finally {
      setDeletingId(null);
    }
  };

  const hasData = useMemo(() => history.length > 0, [history]);

  return (
    <section className="space-y-6 sm:space-y-7">
      <div className="saas-card overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900 text-white">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-200">
          <History className="h-4 w-4" />
          Analysis Records
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
          Loan History
        </h1>
        <p className="mt-3 text-sm text-indigo-100 sm:text-base">
          Review your previously generated loan analyses.
        </p>
      </div>

      <div className="section-divider" />

      {errorMessage ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {errorMessage}
        </div>
      ) : null}

      <div className="saas-card p-4 sm:p-6">
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-12 animate-pulse rounded-xl bg-slate-100" />
            ))}
          </div>
        ) : !hasData ? (
          <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
            <FileClock className="h-8 w-8 text-slate-400" />
            <p className="text-sm font-medium text-slate-700">
              No analysis history available yet.
            </p>
            <p className="text-xs text-slate-500">
              Run an affordability check and AI advice to start tracking history.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-3 py-3 font-semibold">Loan</th>
                  <th className="px-3 py-3 font-semibold">EMI</th>
                  <th className="px-3 py-3 font-semibold">Risk</th>
                  <th className="px-3 py-3 font-semibold">Date</th>
                  <th className="px-3 py-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {history.map((item) => (
                  <tr key={item.id}>
                    <td className="px-3 py-3">
                      <div className="font-medium text-slate-900">
                        {currency.format(item.loanAmount)}
                      </div>
                      <div className="text-xs text-slate-500">
                        {item.interestRate}% for {item.tenureYears} years
                      </div>
                    </td>
                    <td className="px-3 py-3 font-medium text-slate-900">
                      {currency.format(item.emi)}
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${getRiskClassName(
                          item.riskLevel,
                        )}`}
                      >
                        {item.riskLevel}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-slate-600">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-3 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        disabled={deletingId === item.id}
                        className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition duration-200 hover:-translate-y-0.5 hover:bg-rose-100 disabled:opacity-50"
                      >
                        {deletingId === item.id ? "Deleting..." : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
