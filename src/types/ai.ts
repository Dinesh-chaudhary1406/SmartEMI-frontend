export interface AiAdviceInput {
  loanAmount: number;
  interestRate: number;
  tenureYears: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  emi: number;
  affordabilityScore: number;
}

export interface AiAdviceResult {
  riskLevel: string;
  recommendation: string;
  tips: string[];
}
