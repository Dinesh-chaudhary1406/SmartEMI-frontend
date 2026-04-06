export interface AffordabilityInput {
  monthlyIncome: number;
  monthlyExpenses: number;
  emi: number;
}

export type RiskLevel = "Safe" | "Risky" | "Dangerous";

export interface FinancialHealth {
  score: number;
  status: "Poor" | "Average" | "Healthy";
}

export interface AffordabilityResult {
  debtToIncomeRatio: number;
  savingsRate: number;
  affordabilityScore: number;
  riskLevel: RiskLevel;
  financialHealth: FinancialHealth;
}
