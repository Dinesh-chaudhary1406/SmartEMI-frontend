export interface EmiInput {
  loanAmount: number;
  interestRate: number;
  tenureYears: number;
}

export interface EmiResult {
  emi: number;
  totalInterest: number;
  totalPayment: number;
}
