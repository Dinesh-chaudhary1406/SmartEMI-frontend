import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { AffordabilityInput } from "../types/affordability";

interface AffordabilityFormProps {
  onSubmit: (values: AffordabilityInput) => Promise<void> | void;
  isLoading?: boolean;
  initialValues?: AffordabilityInput;
}

export const AffordabilityForm = ({
  onSubmit,
  isLoading = false,
  initialValues,
}: AffordabilityFormProps) => {
  const [formValues, setFormValues] = useState<AffordabilityInput>({
    monthlyIncome: initialValues?.monthlyIncome ?? 0,
    monthlyExpenses: initialValues?.monthlyExpenses ?? 0,
    emi: initialValues?.emi ?? 0,
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onChange =
    (key: keyof AffordabilityInput) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      const value = Number(event.target.value);
      setFormValues((previous) => ({ ...previous, [key]: value }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      formValues.monthlyIncome <= 0 ||
      formValues.monthlyExpenses < 0 ||
      formValues.emi <= 0
    ) {
      setErrorMessage("Please provide valid values for all inputs.");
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
      <h2 className="text-xl font-semibold tracking-tight text-slate-900">
        Affordability Checker
      </h2>
      <p className="text-sm text-slate-600">
        Enter your monthly cash flow to evaluate repayment pressure and financial health.
      </p>

      <div className="grid gap-4 md:grid-cols-3">
        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">
            Monthly Income
          </span>
          <input
            type="number"
            min={1}
            value={formValues.monthlyIncome}
            onChange={onChange("monthlyIncome")}
            disabled={isLoading}
            className="premium-input"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">
            Monthly Expenses
          </span>
          <input
            type="number"
            min={0}
            value={formValues.monthlyExpenses}
            onChange={onChange("monthlyExpenses")}
            disabled={isLoading}
            className="premium-input"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-700">Loan EMI</span>
          <input
            type="number"
            min={1}
            value={formValues.emi}
            onChange={onChange("emi")}
            disabled={isLoading}
            className="premium-input"
          />
        </label>
      </div>

      {errorMessage ? <p className="text-sm text-rose-600">{errorMessage}</p> : null}

      <button
        type="submit"
        disabled={isLoading}
        className="btn-animated disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? "Checking..." : "Check Affordability"}
      </button>
    </form>
  );
};
