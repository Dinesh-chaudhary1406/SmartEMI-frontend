import type { EmiInput, EmiResult } from "../types/emi";

const roundTo2 = (value: number) => Math.round(value * 100) / 100;

export const calculateEmiLocally = ({
  loanAmount,
  interestRate,
  tenureYears,
}: EmiInput): EmiResult => {
  const monthlyRate = interestRate / (12 * 100);
  const tenureMonths = tenureYears * 12;

  const emi =
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
    (Math.pow(1 + monthlyRate, tenureMonths) - 1);

  const totalPayment = emi * tenureMonths;
  const totalInterest = totalPayment - loanAmount;

  return {
    emi: roundTo2(emi),
    totalInterest: roundTo2(totalInterest),
    totalPayment: roundTo2(totalPayment),
  };
};
