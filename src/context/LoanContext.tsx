import { useMemo, useState, type PropsWithChildren } from "react";
import {
  LoanContext,
  type LoanContextValue,
  type LoanState,
  type SetAffordabilityPayload,
  type SetLoanInputsPayload,
  type SetMonthlyFinancePayload,
} from "./loanContextShared";

export const LoanProvider = ({ children }: PropsWithChildren) => {
  const [loanState, setLoanState] = useState<LoanState>({
    loanAmount: null,
    interestRate: null,
    tenureYears: null,
    monthlyIncome: null,
    monthlyExpenses: null,
    emi: null,
    affordabilityScore: null,
  });

  const setLoanInputs = (payload: SetLoanInputsPayload) => {
    setLoanState((previous) => ({
      ...previous,
      loanAmount: payload.loanAmount,
      interestRate: payload.interestRate,
      tenureYears: payload.tenureYears,
    }));
  };

  const setEmi = (emi: number) => {
    setLoanState((previous) => ({ ...previous, emi }));
  };

  const setAffordabilityData = (payload: SetAffordabilityPayload) => {
    setLoanState((previous) => ({
      ...previous,
      monthlyIncome: payload.monthlyIncome,
      monthlyExpenses: payload.monthlyExpenses,
      emi: payload.emi,
      affordabilityScore: payload.affordabilityScore,
    }));
  };

  const setMonthlyFinanceData = (payload: SetMonthlyFinancePayload) => {
    setLoanState((previous) => ({
      ...previous,
      monthlyIncome: payload.monthlyIncome,
      monthlyExpenses: payload.monthlyExpenses,
      emi: payload.emi,
      affordabilityScore: null,
    }));
  };

  const value = useMemo<LoanContextValue>(
    () => ({
      ...loanState,
      setLoanInputs,
      setEmi,
      setAffordabilityData,
      setMonthlyFinanceData,
    }),
    [loanState],
  );

  return <LoanContext.Provider value={value}>{children}</LoanContext.Provider>;
};
