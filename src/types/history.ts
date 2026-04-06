export interface LoanAnalysisHistoryItem {
  id: string;
  loanAmount: number;
  interestRate: number;
  tenureYears: number;
  emi: number;
  affordabilityScore: number;
  riskLevel: string;
  createdAt: string;
}
