import { useMemo, useRef, useState } from "react";
import { AlertTriangle, Download, IndianRupee, PiggyBank, Sparkles, Wallet } from "lucide-react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { AffordabilityForm } from "../components/AffordabilityForm";
import { AffordabilityResultCard } from "../components/AffordabilityResultCard";
import { AiAdviceCard } from "../components/AiAdviceCard";
import { DashboardCharts } from "../components/DashboardCharts";
import { FinancialHealthCard } from "../components/FinancialHealthCard";
import { useLoanContext } from "../hooks/useLoanContext";
import { checkAffordability, getAIAdvice } from "../services/api";
import type {
  AffordabilityInput,
  AffordabilityResult,
} from "../types/affordability";
import type { AiAdviceInput, AiAdviceResult } from "../types/ai";
import type { EmiInput } from "../types/emi";
import { calculateEmiLocally } from "../utils/emi";

const isValidPositiveNumber = (value: number | null): value is number => {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
};

const buildAiAdvicePayload = (
  loanContextData: {
    loanAmount: number | null;
    interestRate: number | null;
    tenureYears: number | null;
  },
  affordabilityInput: {
    monthlyIncome: number;
    monthlyExpenses: number;
    emi: number;
  },
  affordabilityScore: number,
): AiAdviceInput | null => {
  const {
    loanAmount,
    interestRate,
    tenureYears,
  } = loanContextData;

  if (
    !isValidPositiveNumber(loanAmount) ||
    !isValidPositiveNumber(interestRate) ||
    !isValidPositiveNumber(tenureYears)
  ) {
    return null;
  }

  if (
    !Number.isFinite(affordabilityInput.monthlyIncome) ||
    affordabilityInput.monthlyIncome <= 0 ||
    !Number.isFinite(affordabilityInput.monthlyExpenses) ||
    affordabilityInput.monthlyExpenses < 0 ||
    !Number.isFinite(affordabilityInput.emi) ||
    affordabilityInput.emi <= 0 ||
    !Number.isFinite(affordabilityScore) ||
    affordabilityScore < 0
  ) {
    return null;
  }

  return {
    loanAmount,
    interestRate,
    tenureYears,
    monthlyIncome: affordabilityInput.monthlyIncome,
    monthlyExpenses: affordabilityInput.monthlyExpenses,
    emi: affordabilityInput.emi,
    affordabilityScore,
  };
};

export const DashboardPage = () => {
  const {
    loanAmount,
    interestRate,
    tenureYears,
    monthlyIncome,
    monthlyExpenses,
    emi,
    setAffordabilityData,
    setLoanInputs,
    setMonthlyFinanceData,
  } = useLoanContext();

  const [affordabilityResult, setAffordabilityResult] =
    useState<AffordabilityResult | null>(null);
  const [advice, setAdvice] = useState<AiAdviceResult | null>(null);

  const [isAffordabilityLoading, setIsAffordabilityLoading] = useState(false);
  const [isAdviceLoading, setIsAdviceLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const [affordabilityError, setAffordabilityError] = useState<string | null>(null);
  const [adviceError, setAdviceError] = useState<string | null>(null);
  const reportRef = useRef<HTMLDivElement | null>(null);

  const handleAffordabilitySubmit = async (values: AffordabilityInput) => {
    setIsAffordabilityLoading(true);
    setAffordabilityError(null);
    setAdvice(null);
    setAdviceError(null);

    try {
      const affordabilityData = await checkAffordability(values);
      setAffordabilityResult(affordabilityData);
      setAffordabilityData({
        monthlyIncome: values.monthlyIncome,
        monthlyExpenses: values.monthlyExpenses,
        emi: values.emi,
        affordabilityScore: affordabilityData.affordabilityScore,
      });

      const aiPayload = buildAiAdvicePayload(
        {
          loanAmount,
          interestRate,
          tenureYears,
        },
        values,
        affordabilityData.affordabilityScore,
      );

      if (!aiPayload) {
        return;
      }

      setIsAdviceLoading(true);
      try {
        const aiAdvice = await getAIAdvice(aiPayload);
        setAdvice(aiAdvice);
      } catch (error) {
        setAdviceError(
          error instanceof Error
            ? error.message
            : "Failed to fetch AI advice. Please try again.",
        );
      } finally {
        setIsAdviceLoading(false);
      }
    } catch (error) {
      setAffordabilityResult(null);
      setAffordabilityError(
        error instanceof Error
          ? error.message
          : "Failed to check affordability. Please try again.",
      );
    } finally {
      setIsAffordabilityLoading(false);
    }
  };

  const hasLoanContextData =
    isValidPositiveNumber(loanAmount) &&
    isValidPositiveNumber(interestRate) &&
    isValidPositiveNumber(tenureYears);

  const defaultAffordabilityValues: AffordabilityInput = useMemo(
    () => ({
      monthlyIncome: monthlyIncome ?? 0,
      monthlyExpenses: monthlyExpenses ?? 0,
      emi: emi ?? 0,
    }),
    [emi, monthlyExpenses, monthlyIncome],
  );

  const affordabilityFormKey = useMemo(
    () =>
      `${defaultAffordabilityValues.monthlyIncome}-${defaultAffordabilityValues.monthlyExpenses}-${defaultAffordabilityValues.emi}`,
    [defaultAffordabilityValues],
  );

  const handleTryDemoData = () => {
    const demoLoanInputs: EmiInput = {
      loanAmount: 500000,
      interestRate: 9,
      tenureYears: 5,
    };
    const demoMonthlyIncome = 30000;
    const demoMonthlyExpenses = 12000;
    const demoEmi = calculateEmiLocally(demoLoanInputs).emi;

    setLoanInputs(demoLoanInputs);
    setMonthlyFinanceData({
      monthlyIncome: demoMonthlyIncome,
      monthlyExpenses: demoMonthlyExpenses,
      emi: demoEmi,
    });
  };

  const handleDownloadReport = async () => {
    if (!reportRef.current) {
      return;
    }

    setIsExporting(true);
    try {
      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#f8fafc",
      });

      const imageData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imageWidth = pageWidth - 20;
      const imageHeight = (canvas.height * imageWidth) / canvas.width;

      let position = 10;
      let heightLeft = imageHeight;

      pdf.addImage(imageData, "PNG", 10, position, imageWidth, imageHeight);
      heightLeft -= pageHeight - 20;

      while (heightLeft > 0) {
        position = heightLeft - imageHeight + 10;
        pdf.addPage();
        pdf.addImage(imageData, "PNG", 10, position, imageWidth, imageHeight);
        heightLeft -= pageHeight - 20;
      }

      pdf.save(`smartemi-report-${new Date().toISOString().slice(0, 10)}.pdf`);
    } finally {
      setIsExporting(false);
    }
  };

  const savingsValue =
    monthlyIncome !== null && monthlyExpenses !== null
      ? Math.max(monthlyIncome - monthlyExpenses, 0)
      : null;

  const riskLabel =
    advice?.riskLevel || affordabilityResult?.riskLevel || "Awaiting analysis";

  return (
    <section className="space-y-6 p-0 sm:space-y-6">
      <div className="relative overflow-hidden rounded-2xl border border-white/30 bg-gradient-to-r from-indigo-600 to-blue-500 p-6 text-white shadow-xl">
        <div className="pointer-events-none absolute -left-10 -top-12 h-36 w-36 rounded-full bg-indigo-300/20 blur-xl" />
        <div className="pointer-events-none absolute -right-8 top-8 h-32 w-32 rounded-full bg-cyan-300/15 blur-xl" />
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-200">
              <Sparkles className="h-4 w-4" />
              Insights
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Dashboard
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-indigo-100 sm:text-base">
              Analyze affordability and generate personalized AI financial guidance.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleTryDemoData}
              className="btn-secondary border-white/30 bg-white/15 text-white backdrop-blur hover:bg-white/20"
            >
              Try Demo Data
            </button>
            <button
              type="button"
              onClick={() => void handleDownloadReport()}
              disabled={isExporting}
              className="btn-animated disabled:cursor-not-allowed disabled:opacity-70"
            >
              <span className="inline-flex items-center gap-2">
                <Download className="h-4 w-4" />
                {isExporting ? "Generating..." : "Download Report"}
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="section-divider" />

      <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <article className="kpi-card">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
            Monthly Income
          </p>
          <div className="mt-3 flex items-center justify-between">
            <p className="text-2xl font-bold tracking-tight text-slate-900">
              {monthlyIncome !== null ? `INR ${Math.round(monthlyIncome).toLocaleString("en-IN")}` : "-"}
            </p>
            <span className="rounded-xl bg-emerald-100 p-2 text-emerald-700">
              <Wallet className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500">Verified monthly cash inflow.</p>
        </article>
        <article className="kpi-card">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">EMI</p>
          <div className="mt-3 flex items-center justify-between">
            <p className="text-2xl font-bold tracking-tight text-slate-900">
              {emi !== null ? `INR ${Math.round(emi).toLocaleString("en-IN")}` : "-"}
            </p>
            <span className="rounded-xl bg-indigo-100 p-2 text-indigo-700">
              <IndianRupee className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500">Fixed repayment commitment this month.</p>
        </article>
        <article className="kpi-card">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Savings</p>
          <div className="mt-3 flex items-center justify-between">
            <p className="text-2xl font-bold tracking-tight text-slate-900">
              {savingsValue !== null ? `INR ${Math.round(savingsValue).toLocaleString("en-IN")}` : "-"}
            </p>
            <span className="rounded-xl bg-cyan-100 p-2 text-cyan-700">
              <PiggyBank className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500">Amount left after expenses and obligations.</p>
        </article>
        <article className="kpi-card">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Risk Level</p>
          <div className="mt-3 flex items-center justify-between">
            <p className="text-2xl font-bold tracking-tight text-slate-900">{riskLabel}</p>
            <span className="rounded-xl bg-rose-100 p-2 text-rose-700">
              <AlertTriangle className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500">Current affordability risk signal.</p>
        </article>
      </section>

      <AffordabilityForm
        key={affordabilityFormKey}
        onSubmit={handleAffordabilitySubmit}
        isLoading={isAffordabilityLoading}
        initialValues={defaultAffordabilityValues}
      />

      {affordabilityError ? (
        <div className="rounded-2xl border border-rose-200/80 bg-rose-50/90 px-4 py-3 text-sm font-medium text-rose-700">
          {affordabilityError}
        </div>
      ) : null}

      <AffordabilityResultCard
        result={affordabilityResult}
        isLoading={isAffordabilityLoading}
      />
      <FinancialHealthCard
        result={affordabilityResult?.financialHealth || null}
        isLoading={isAffordabilityLoading}
      />
      <DashboardCharts
        monthlyIncome={monthlyIncome}
        monthlyExpenses={monthlyExpenses}
        emi={emi}
        isLoading={isAffordabilityLoading}
      />
      <AiAdviceCard
        advice={advice}
        isLoading={isAdviceLoading}
        errorMessage={adviceError}
        emptyMessage={
          hasLoanContextData
            ? "Run affordability check to generate personalized AI recommendations."
            : "Enter loan details to generate AI advice"
        }
      />

      <div ref={reportRef} className="saas-card space-y-4">
        <h2 className="text-xl font-semibold tracking-tight text-slate-900">
          SmartEMI Loan Analysis Report
        </h2>
        <p className="text-xs uppercase tracking-[0.14em] text-slate-500">
          Generated on {new Date().toLocaleString()}
        </p>
        <div className="section-divider" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              Loan Summary
            </p>
            <p className="mt-2 text-sm text-slate-700">
              Loan Amount: {loanAmount ?? "-"}
            </p>
            <p className="text-sm text-slate-700">
              Interest Rate: {interestRate ?? "-"}%
            </p>
            <p className="text-sm text-slate-700">Tenure: {tenureYears ?? "-"} years</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              EMI & Affordability
            </p>
            <p className="mt-2 text-sm text-slate-700">EMI: {emi ?? "-"}</p>
            <p className="text-sm text-slate-700">
              Affordability Score: {affordabilityResult?.affordabilityScore ?? "-"}
            </p>
            <p className="text-sm text-slate-700">
              Risk Level: {affordabilityResult?.riskLevel ?? "-"}
            </p>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            Financial Score
          </p>
          <p className="mt-2 text-sm text-slate-700">
            Score: {affordabilityResult?.financialHealth?.score ?? "-"} | Status:{" "}
            {affordabilityResult?.financialHealth?.status ?? "-"}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            AI Advice
          </p>
          <p className="mt-2 text-sm text-slate-700">
            Recommendation: {advice?.recommendation ?? "N/A"}
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-700">
            {(advice?.tips || []).map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
            {(!advice?.tips || advice.tips.length === 0) && <li>N/A</li>}
          </ul>
        </div>
      </div>
    </section>
  );
};
