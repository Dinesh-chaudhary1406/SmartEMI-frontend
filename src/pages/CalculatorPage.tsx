import { useState } from "react";
import { Calculator } from "lucide-react";
import { EmiForm } from "../components/EmiForm";
import { EmiResultCard } from "../components/EmiResultCard";
import { useLoanContext } from "../hooks/useLoanContext";
import type { EmiInput, EmiResult } from "../types/emi";
import { calculateEMI } from "../services/api";

export const CalculatorPage = () => {
  const [emiResult, setEmiResult] = useState<EmiResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const { setLoanInputs, setEmi } = useLoanContext();

  const handleFormSubmit = async (values: EmiInput) => {
    setIsLoading(true);
    setApiError(null);

    try {
      const result = await calculateEMI(values);
      setEmiResult(result);
      setLoanInputs({
        loanAmount: values.loanAmount,
        interestRate: values.interestRate,
        tenureYears: values.tenureYears,
      });
      setEmi(result.emi);
    } catch (error) {
      setApiError(
        error instanceof Error
          ? error.message
          : "Failed to calculate EMI. Please try again.",
      );
      setEmiResult(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="space-y-6 sm:space-y-7">
      <div className="saas-card overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-900 to-indigo-700 text-white">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-100">
          <Calculator className="h-4 w-4" />
          EMI Calculate
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
          EMI Calculator
        </h1>
        <p className="mt-3 text-sm text-indigo-100 sm:text-base">
          Estimate your monthly EMI, interest cost, and total repayment.
        </p>
      </div>

      <div className="section-divider" />

      <EmiForm onSubmit={handleFormSubmit} isLoading={isLoading} />
      {apiError ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {apiError}
        </div>
      ) : null}
      <EmiResultCard result={emiResult} isLoading={isLoading} />
    </section>
  );
};
