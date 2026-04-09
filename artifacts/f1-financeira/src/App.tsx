import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import LandingPage from "@/pages/LandingPage";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsAndConditions from "@/pages/TermsAndConditions";
import LegalDisclaimer from "@/pages/LegalDisclaimer";
import { CookieConsent } from "@/components/CookieConsent";
import { useEffect } from "react";
import { setBaseUrl } from "@workspace/api-client-react";

const queryClient = new QueryClient();

// Configure API base URL for production
// In development (Replit preview), use relative URLs (empty base)
// In production (Hostinger), use absolute backend URL
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";
setBaseUrl(API_BASE_URL);

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/politica-de-privacidade" component={PrivacyPolicy} />
      <Route path="/termos-e-condicoes" component={TermsAndConditions} />
      <Route path="/aviso-legal" component={LegalDisclaimer} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
          <CookieConsent />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
