import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { EmiInput } from "../types/emi";

interface EmiFormProps {
  onSubmit: (values: EmiInput) => Promise<void> | void;
  isLoading?: boolean;
}

const defaultValues: EmiInput = {
  loanAmount: 500000,
  interestRate: 10.5,
  tenureYears: 5,
};

export const EmiForm = ({ onSubmit, isLoading = false }: EmiFormProps) => {
  const [formValues, setFormValues] = useState<EmiInput>(defaultValues);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onChange =
    (key: keyof EmiInput) => (event: ChangeEvent<HTMLInputElement>) => {
      const value = Number(event.target.value);
      setFormValues((previous) => ({ ...previous, [key]: value }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      formValues.loanAmount <= 0 ||
      formValues.interestRate <= 0 ||
      formValues.tenureYears <= 0
    ) {
      setErrorMessage("Please enter positive values for all fields.");
      return;
    }

    setErrorMessage(null);
    await onSubmit(formValues);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="saas-card space-y-5"
    >
      <h2 className="text-lg font-semibold tracking-tight text-slate-900">
        Loan Inputs
      </h2>

      <div className="grid gap-4 md:grid-cols-3">
        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Loan Amount</span>
          <input
            type="number"
            min={1}
            value={formValues.loanAmount}
            onChange={onChange("loanAmount")}
            disabled={isLoading}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:bg-slate-50"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">
            Interest Rate (%)
          </span>
          <input
            type="number"
            min={0.01}
            step="0.01"
            value={formValues.interestRate}
            onChange={onChange("interestRate")}
            disabled={isLoading}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:bg-slate-50"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Tenure (Years)</span>
          <input
            type="number"
            min={1}
            step="1"
            value={formValues.tenureYears}
            onChange={onChange("tenureYears")}
            disabled={isLoading}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:bg-slate-50"
          />
        </label>
      </div>

      {errorMessage ? <p className="text-sm text-rose-600">{errorMessage}</p> : null}

      <button
        type="submit"
        disabled={isLoading}
        className="btn-animated disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "Calculating..." : "Calculate EMI"}
      </button>
    </form>
  );
};
