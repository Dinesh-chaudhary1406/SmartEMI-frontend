import { Link } from "react-router-dom";
import { ArrowRight, Calculator, ShieldCheck, Sparkles } from "lucide-react";

export const LandingPage = () => {
  return (
    <section className="space-y-6 sm:space-y-8">
      <div className="saas-card overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-500 to-cyan-500 text-white">
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-100">
            Smart Financial Planning
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            SmartEMI
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-indigo-100 sm:text-base">
            AI powered student loan financial advisor for smarter monthly decisions.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/15 px-3 py-2 text-sm font-medium text-white ring-1 ring-white/30">
            Explore platform
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </div>

      <div className="section-divider" />

      <div className="grid gap-4 md:grid-cols-3">
        <Link
          to="/calculator"
          className="saas-card block focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <Calculator className="h-5 w-5 text-indigo-600" />
          <h2 className="text-lg font-semibold text-slate-900">EMI Calculator</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Calculate monthly EMI, total interest, and total repayment.
          </p>
        </Link>
        <Link
          to="/dashboard"
          className="saas-card block focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <ShieldCheck className="h-5 w-5 text-indigo-600" />
          <h2 className="text-lg font-semibold text-slate-900">
            Financial Health Analysis
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Understand affordability, debt burden, and overall financial score.
          </p>
        </Link>
        <Link
          to="/dashboard"
          className="saas-card block focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <Sparkles className="h-5 w-5 text-indigo-600" />
          <h2 className="text-lg font-semibold text-slate-900">AI Advice</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Get personalized recommendations and budgeting guidance.
          </p>
        </Link>
      </div>
    </section>
  );
};
