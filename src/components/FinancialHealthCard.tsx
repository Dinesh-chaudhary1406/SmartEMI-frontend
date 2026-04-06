import type { FinancialHealth } from "../types/affordability";

interface FinancialHealthCardProps {
  result: FinancialHealth | null;
  isLoading?: boolean;
}

const getStatusBadgeClass = (status: FinancialHealth["status"]) => {
  if (status === "Healthy") {
    return "risk-pill-safe";
  }
  if (status === "Average") {
    return "risk-pill-moderate";
  }
  return "risk-pill-high";
};

const getRingColorClass = (status: FinancialHealth["status"]) => {
  if (status === "Healthy") {
    return "border-emerald-200 text-emerald-700";
  }
  if (status === "Average") {
    return "border-amber-200 text-amber-700";
  }
  return "border-rose-200 text-rose-700";
};

export const FinancialHealthCard = ({
  result,
  isLoading = false,
}: FinancialHealthCardProps) => {
  if (isLoading) {
    return (
      <section className="saas-card">
        <div className="h-6 w-56 animate-pulse rounded bg-slate-200" />
        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="space-y-3">
            <div className="h-4 w-16 animate-pulse rounded bg-slate-200" />
            <div className="h-8 w-20 animate-pulse rounded bg-slate-200" />
          </div>
          <div className="h-7 w-24 animate-pulse rounded-full bg-slate-200" />
        </div>
      </section>
    );
  }

  if (!result) {
    return (
      <section className="saas-card">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-800">
          Financial Health Score
        </h2>
        <p className="mt-3 text-sm text-slate-600">
          Submit affordability inputs to view your financial health score.
        </p>
      </section>
    );
  }

  return (
    <section className="saas-card">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-800">
        Financial Health Score
      </h2>
        <p className="mt-1 text-sm text-slate-600">
          Composite score based on debt ratio and monthly savings health.
        </p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div
            className={`flex h-24 w-24 items-center justify-center rounded-full border-[5px] bg-white/90 text-2xl font-bold ${getRingColorClass(
              result.status,
            )}`}
          >
            {result.score}
          </div>
          <div>
            <p className="text-sm text-slate-600">Score</p>
            <p className="text-base font-semibold text-slate-900">
              {result.score}/100
            </p>
          </div>
        </div>
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${getStatusBadgeClass(
            result.status,
          )}`}
        >
          {result.status}
        </span>
      </div>
    </section>
  );
};
