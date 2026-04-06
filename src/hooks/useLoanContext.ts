import { useContext } from "react";
import { LoanContext, type LoanContextValue } from "../context/loanContextShared";

export const useLoanContext = (): LoanContextValue => {
  const context = useContext(LoanContext);

  if (!context) {
    throw new Error("useLoanContext must be used within a LoanProvider");
  }

  return context;
};
