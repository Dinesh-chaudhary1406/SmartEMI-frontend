import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import { AuthProvider } from "./context/AuthContext";
import { LoanProvider } from "./context/LoanContext";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <LoanProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </LoanProvider>
    </AuthProvider>
  </StrictMode>,
)
