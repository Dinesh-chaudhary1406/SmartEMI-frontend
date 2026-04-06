import { createContext } from "react";

export interface LoanState {
  loanAmount: number | null;
  interestRate: number | null;
  tenureYears: number | null;
  monthlyIncome: number | null;
  monthlyExpenses: number | null;
  emi: number | null;
  affordabilityScore: number | null;
}

export interface SetLoanInputsPayload {
  loanAmount: number;
  interestRate: number;
  tenureYears: number;
}

export interface SetAffordabilityPayload {
  monthlyIncome: number;
  monthlyExpenses: number;
  emi: number;
  affordabilityScore: number;
}

export interface SetMonthlyFinancePayload {
  monthlyIncome: number;
  monthlyExpenses: number;
  emi: number;
}

export interface LoanContextValue extends LoanState {
  setLoanInputs: (payload: SetLoanInputsPayload) => void;
  setEmi: (emi: number) => void;
  setAffordabilityData: (payload: SetAffordabilityPayload) => void;
  setMonthlyFinanceData: (payload: SetMonthlyFinancePayload) => void;
}

export const LoanContext = createContext<LoanContextValue | undefined>(undefined);
