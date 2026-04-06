import { useMemo, useState } from "react";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  type ChartOptions,
  Legend,
  LinearScale,
  Tooltip,
} from "chart.js";
import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
);

interface DashboardChartsProps {
  monthlyIncome: number | null;
  monthlyExpenses: number | null;
  emi: number | null;
  isLoading?: boolean;
}

type Currency = "INR" | "USD";

const cardClassName = "saas-card border-slate-200/60 bg-white/75";

const ChartLoadingSkeleton = () => (
  <div className="h-full w-full rounded-2xl border border-slate-100/80 bg-slate-50/80 p-4">
    <div className="h-4 w-36 animate-pulse rounded bg-slate-200" />
    <div className="mt-6 grid h-[calc(100%-2.5rem)] grid-cols-5 items-end gap-3">
      <div className="h-20 animate-pulse rounded bg-slate-200" />
      <div className="h-28 animate-pulse rounded bg-slate-200" />
      <div className="h-16 animate-pulse rounded bg-slate-200" />
      <div className="h-24 animate-pulse rounded bg-slate-200" />
      <div className="h-12 animate-pulse rounded bg-slate-200" />
    </div>
  </div>
);

export const DashboardCharts = ({
  monthlyIncome,
  monthlyExpenses,
  emi,
  isLoading = false,
}: DashboardChartsProps) => {
  const [currency, setCurrency] = useState<Currency>("INR");

  const INR_TO_USD = 0.012;
  const income = monthlyIncome ?? 0;
  const expenses = monthlyExpenses ?? 0;
  const monthlyEmi = emi ?? 0;
  const savings = Math.max(income - expenses, 0);

  const hasChartData = income > 0;
  const conversionRate = currency === "INR" ? 1 : INR_TO_USD;
  const currencyPrefix = currency === "INR" ? "INR" : "USD";

  const formatAmount = (value: number): string => {
    return `${currencyPrefix} ${value.toLocaleString(currency === "INR" ? "en-IN" : "en-US", {
      maximumFractionDigits: 2,
    })}`;
  };

  const convertedIncome = useMemo(() => income * conversionRate, [income, conversionRate]);
  const convertedExpenses = useMemo(
    () => expenses * conversionRate,
    [expenses, conversionRate],
  );
  const convertedEmi = useMemo(() => monthlyEmi * conversionRate, [monthlyEmi, conversionRate]);
  const convertedSavings = useMemo(() => savings * conversionRate, [savings, conversionRate]);

  const barData = {
    labels: ["Income", "EMI", "Expenses"],
    datasets: [
      {
        label: "Monthly Amount",
        data: [convertedIncome, convertedEmi, convertedExpenses],
        backgroundColor: ["#4f46e5", "#06b6d4", "#f97316"],
        borderRadius: 10,
        maxBarThickness: 52,
      },
    ],
  };

  const pieData = {
    labels: ["Savings", "Expenses"],
    datasets: [
      {
        data: [convertedSavings, convertedExpenses],
        backgroundColor: ["#10b981", "#fb923c"],
        borderWidth: 0,
      },
    ],
  };

  const barOptions: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => formatAmount(Number(value)),
        },
        grid: {
          color: "rgba(148,163,184,0.2)",
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) => formatAmount(Number(context.raw)),
        },
      },
    },
  };

  const pieOptions: ChartOptions<"pie"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          boxWidth: 12,
          padding: 16,
        },
      },
      tooltip: {
        callbacks: {
          label: (context) => formatAmount(Number(context.raw)),
        },
      },
    },
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-800">
            Financial Analytics
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Compare your inflow, obligations, and retained savings at a glance.
          </p>
        </div>
        <div className="inline-flex rounded-xl bg-white/70 p-1 ring-1 ring-slate-200/80 backdrop-blur">
          <button
            type="button"
            onClick={() => setCurrency("INR")}
            className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
              currency === "INR"
                ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-white"
            }`}
          >
            INR
          </button>
          <button
            type="button"
            onClick={() => setCurrency("USD")}
            className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
              currency === "USD"
                ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-white"
            }`}
          >
            USD
          </button>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
      <article className={cardClassName}>
        <h3 className="text-lg font-semibold tracking-tight text-slate-900">
          Income vs EMI vs Expenses
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Compare monthly cash inflow and major outflows.
        </p>
        <div className="mt-4 h-64 sm:h-72">
          {isLoading ? (
            <ChartLoadingSkeleton />
          ) : hasChartData ? (
            <Bar data={barData} options={barOptions} />
          ) : (
            <p className="text-sm text-slate-600">
              Submit affordability details to view chart insights.
            </p>
          )}
        </div>
      </article>

      <article className={cardClassName}>
        <h3 className="text-lg font-semibold tracking-tight text-slate-900">
          Savings vs Expenses
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          Understand how much of income is retained after expenses.
        </p>
        <div className="mt-4 h-64 sm:h-72">
          {isLoading ? (
            <ChartLoadingSkeleton />
          ) : hasChartData ? (
            <Pie data={pieData} options={pieOptions} />
          ) : (
            <p className="text-sm text-slate-600">
              Submit affordability details to view chart insights.
            </p>
          )}
        </div>
      </article>
      </div>
    </section>
  );
};
