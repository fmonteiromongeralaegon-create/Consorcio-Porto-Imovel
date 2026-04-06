import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Cookie, X, Check, ChevronDown, ChevronUp } from "lucide-react";

type ConsentState = "accepted" | "rejected" | null;

const STORAGE_KEY = "f1_cookie_consent";
const STORAGE_VERSION = "1";

export function CookieConsent() {
  const [consent, setConsent] = useState<ConsentState>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.version === STORAGE_VERSION) {
          setConsent(parsed.value);
          return;
        }
      }
    } catch {
      // ignore parse errors
    }
    // No valid stored consent — show banner after short delay
    const timer = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const saveConsent = (value: "accepted" | "rejected") => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ value, version: STORAGE_VERSION, date: new Date().toISOString() })
      );
    } catch {
      // ignore storage errors
    }
    setConsent(value);
    setVisible(false);
  };

  if (consent !== null || !visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Consentimento de cookies"
      aria-live="polite"
      className="fixed bottom-0 left-0 right-0 z-[100] p-4 md:p-6"
    >
      <div className="max-w-4xl mx-auto bg-card border border-border rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-5 md:p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center text-primary shrink-0 mt-0.5">
              <Cookie className="w-5 h-5" />
            </div>

            <div className="flex-1 min-w-0">
              <h2 className="text-base font-semibold text-foreground mb-1">
                Este site utiliza cookies
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Usamos cookies essenciais para o funcionamento do site e cookies analíticos/publicitários
                (Google Ads e Meta Pixel) para mensurar campanhas e personalizar sua experiência.
                Ao clicar em <strong className="text-foreground">"Aceitar todos"</strong>, você consente
                com o uso de todos os cookies, conforme nossa{" "}
                <Link href="/politica-de-privacidade" className="text-primary underline underline-offset-2 hover:text-primary/80 transition-colors">
                  Política de Privacidade
                </Link>
                .
              </p>

              {/* Details toggle */}
              <button
                onClick={() => setShowDetails((v) => !v)}
                className="mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                aria-expanded={showDetails}
              >
                {showDetails ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                {showDetails ? "Ocultar detalhes" : "Ver categorias de cookies"}
              </button>

              {showDetails && (
                <div className="mt-3 grid sm:grid-cols-3 gap-3 text-xs text-muted-foreground">
                  <div className="p-3 rounded-lg bg-background border border-border">
                    <p className="font-semibold text-foreground mb-1 flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-green-500" /> Essenciais
                    </p>
                    <p>Necessários para o funcionamento do site. Sempre ativos — não podem ser desativados.</p>
                  </div>
                  <div className="p-3 rounded-lg bg-background border border-border">
                    <p className="font-semibold text-foreground mb-1">Analíticos</p>
                    <p>Google Analytics — nos ajudam a entender como você navega no site (comportamento anônimo).</p>
                  </div>
                  <div className="p-3 rounded-lg bg-background border border-border">
                    <p className="font-semibold text-foreground mb-1">Publicitários</p>
                    <p>Google Ads e Meta Pixel — medem conversões e permitem exibir anúncios relevantes para você.</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
            <button
              onClick={() => saveConsent("rejected")}
              className="order-2 sm:order-1 inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
            >
              <X className="w-4 h-4" />
              Apenas essenciais
            </button>
            <button
              onClick={() => saveConsent("accepted")}
              className="order-1 sm:order-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <Check className="w-4 h-4" />
              Aceitar todos
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
