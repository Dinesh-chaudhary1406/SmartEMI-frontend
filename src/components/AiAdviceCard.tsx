import type { AiAdviceResult } from "../types/ai";

interface AiAdviceCardProps {
  advice: AiAdviceResult | null;
  isLoading: boolean;
  errorMessage: string | null;
  emptyMessage?: string;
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

export const AiAdviceCard = ({
  advice,
  isLoading,
  errorMessage,
  emptyMessage,
}: AiAdviceCardProps) => {
  const riskLevel = advice?.riskLevel?.trim() || "Not available";
  const recommendation =
    advice?.recommendation?.trim() ||
    "Recommendation is currently unavailable. Please retry shortly.";
  const tips =
    advice?.tips?.filter((tip) => Boolean(tip?.trim())).slice(0, 3) || [];

  return (
    <section className="saas-card">
      <h2 className="text-2xl font-semibold tracking-tight text-slate-800">
        AI Financial Advice
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        AI-backed interpretation of your affordability profile.
      </p>

      {isLoading ? (
        <div className="mt-4 space-y-3">
          <div className="h-5 w-28 animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-11/12 animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-10/12 animate-pulse rounded bg-slate-200" />
        </div>
      ) : null}

      {!isLoading && errorMessage ? (
        <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50/90 px-3 py-2 text-sm font-medium text-rose-700">
          {errorMessage}
        </p>
      ) : null}

      {!isLoading && !errorMessage && advice ? (
        <div className="mt-4 space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              Risk Level
            </p>
            <span
              className={`mt-2 ${getRiskBadgeClass(
                riskLevel,
              )}`}
            >
              {riskLevel}
            </span>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              Recommendation
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-900">{recommendation}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              Budget Tips
            </p>
            <ul className="mt-1 list-inside list-disc space-y-1 text-sm text-slate-900">
              {tips.length > 0 ? (
                tips.map((tip) => <li key={tip}>{tip}</li>)
              ) : (
                <>
                  <li>Track your monthly cash flow and keep fixed costs controlled.</li>
                  <li>Set an automatic monthly savings transfer before discretionary spending.</li>
                  <li>Review subscriptions and reduce non-essential expenses regularly.</li>
                </>
              )}
            </ul>
          </div>
        </div>
      ) : null}

      {!isLoading && !errorMessage && !advice ? (
        <p className="mt-3 text-sm text-slate-600">
          {emptyMessage || "Run affordability check to generate personalized AI recommendations."}
        </p>
      ) : null}
    </section>
  );
};
