import type { AffordabilityResult } from "../types/affordability";

interface AffordabilityResultCardProps {
  result: AffordabilityResult | null;
  isLoading?: boolean;
}

const getRiskBadgeClass = (riskLevel: string): string => {
  const normalized = riskLevel.toLowerCase();
  if (normalized.includes("safe")) {
    return "risk-pill-safe";
  }
  if (normalized.includes("high")) {
    return "risk-pill-high";
  }
  return "risk-pill-moderate";
};

const Metric = ({ label, value }: { label: string; value: string }) => {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-4 shadow-sm backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
    </div>
  );
};

export const AffordabilityResultCard = ({
  result,
  isLoading = false,
}: AffordabilityResultCardProps) => {
  if (isLoading) {
    return (
      <section className="saas-card space-y-4">
        <div className="h-6 w-44 animate-pulse rounded bg-slate-200" />
        <div className="grid gap-3 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="rounded-xl bg-slate-50 p-4">
              <div className="h-4 w-28 animate-pulse rounded bg-slate-200" />
              <div className="mt-3 h-7 w-24 animate-pulse rounded bg-slate-200" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (!result) {
    return (
      <section className="saas-card">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-800">
          Affordability Result
        </h2>
        <p className="mt-3 text-sm text-slate-600">
          Submit affordability inputs to view debt and financial health metrics.
        </p>
      </section>
    );
  }

  return (
    <section className="saas-card space-y-4">
      <h2 className="text-2xl font-semibold tracking-tight text-slate-800">
        Affordability Result
      </h2>
      <p className="text-sm text-slate-600">
        Snapshot of monthly repayment pressure, savings behavior, and risk profile.
      </p>

      <div className="grid gap-3 md:grid-cols-3">
        <Metric
          label="Debt to Income Ratio"
          value={`${result.debtToIncomeRatio.toFixed(2)}%`}
        />
        <Metric label="Savings Rate" value={`${result.savingsRate.toFixed(2)}%`} />
        <Metric label="Affordability Score" value={result.affordabilityScore.toFixed(2)} />
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
          Risk Level
        </p>
        <span className={`mt-2 ${getRiskBadgeClass(result.riskLevel)}`}>{result.riskLevel}</span>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
          Financial Health
        </p>
        <p className="mt-2 text-sm text-slate-700">
          <span className="font-semibold text-slate-900">
            {result.financialHealth.score.toFixed(2)} ({result.financialHealth.status})
          </span>
        </p>
      </div>
    </section>
  );
};
