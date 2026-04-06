import type { EmiResult } from "../types/emi";

interface EmiResultCardProps {
  result: EmiResult | null;
  isLoading?: boolean;
}

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

const ResultMetric = ({
  label,
  value,
}: {
  label: string;
  value: number;
}) => {
  return (
    <div className="rounded-xl bg-slate-50 p-4">
      <p className="text-sm font-medium text-slate-600">{label}</p>
      <p className="mt-1 text-xl font-semibold text-slate-900">
        {currency.format(value)}
      </p>
    </div>
  );
};

export const EmiResultCard = ({ result, isLoading = false }: EmiResultCardProps) => {
  return (
    <section className="saas-card">
      <h2 className="text-lg font-semibold tracking-tight text-slate-900">
        EMI Result
      </h2>

      {isLoading ? (
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="rounded-xl bg-slate-50 p-4">
              <div className="h-4 w-28 animate-pulse rounded bg-slate-200" />
              <div className="mt-3 h-7 w-36 animate-pulse rounded bg-slate-200" />
            </div>
          ))}
        </div>
      ) : result ? (
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <ResultMetric label="Monthly EMI" value={result.emi} />
          <ResultMetric label="Total Interest" value={result.totalInterest} />
          <ResultMetric label="Total Payment" value={result.totalPayment} />
        </div>
      ) : (
        <p className="mt-3 text-sm text-slate-600">
          Submit your inputs to view EMI values.
        </p>
      )}
    </section>
  );
};
