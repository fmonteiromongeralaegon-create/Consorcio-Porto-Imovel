import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft, AlertTriangle } from "lucide-react";
import { PortoBankLogo } from "@/components/PortoBankLogo";

export default function LegalDisclaimer() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Aviso Legal — F1 Soluções Financeiras";
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-tight">
                F1 <span className="text-primary">Soluções</span>
              </span>
            </div>
            <PortoBankLogo height={44} />
            <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-primary border border-primary/30 rounded-full px-4 py-1.5 hover:bg-primary/10 transition-colors">
              <ArrowLeft className="w-3 h-3" /> Voltar
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16 max-w-3xl">
        <div className="flex items-start gap-3 mb-2">
          <AlertTriangle className="w-8 h-8 text-yellow-500 shrink-0 mt-1" />
          <h1 className="text-3xl md:text-4xl font-bold">Aviso Legal (Disclaimer)</h1>
        </div>
        <p className="text-sm text-muted-foreground mb-10">Última atualização: abril de 2025</p>

        <div className="mb-8 p-4 rounded-xl border border-yellow-500/30 bg-yellow-500/5 text-yellow-200 text-sm leading-relaxed">
          <strong>Atenção:</strong> As informações contidas neste site são de natureza comercial e informativa, não
          constituindo aconselhamento financeiro, jurídico ou de investimento. Leia este Aviso Legal na íntegra antes
          de tomar qualquer decisão.
        </div>

        <div className="prose prose-invert prose-sm max-w-none space-y-8 text-muted-foreground leading-relaxed">

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">1. Natureza da Informação</h2>
            <p>
              As informações, simulações, comparativos e conteúdos presentes neste site são fornecidos exclusivamente
              para fins <strong className="text-foreground">informativos e comerciais</strong>, sem qualquer caráter de
              assessoria financeira, jurídica, tributária ou de investimento.
            </p>
            <p className="mt-3">
              A decisão de adquirir um consórcio deve ser tomada após análise cuidadosa de sua situação financeira
              pessoal, preferencialmente com auxílio de um profissional habilitado.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">2. Ausência de Garantias de Resultado</h2>
            <p>
              O consórcio é uma modalidade de autofinanciamento regulamentada pelo Banco Central do Brasil (BACEN)
              e <strong className="text-foreground">não é um investimento com rentabilidade garantida</strong>.
              Especificamente:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Não há garantia de data ou prazo para contemplação — esta ocorre exclusivamente por sorteio (Loteria Federal) ou por lance, conforme regulamento do grupo;</li>
              <li>Não comercializamos cotas já contempladas;</li>
              <li>O valor do crédito não é entregue em dinheiro, mas na forma de carta de crédito para aquisição de imóvel;</li>
              <li>A contemplação está condicionada à adimplência do consorciado e à disponibilidade financeira do grupo;</li>
              <li>Expressões como "contemplação garantida" ou "entrega imediata" não são utilizadas por este site, pois não refletem a realidade legal do produto.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">3. Campanha Acelera — Condições Específicas</h2>
            <p>
              O benefício de <strong className="text-foreground">redução de parcelas em até 45%</strong> referente à
              Campanha Acelera está sujeito às seguintes condições:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Aplica-se ao Grupo I0515 com prazo de 196 meses;</li>
              <li>A redução é válida exclusivamente até o momento da contemplação;</li>
              <li>Após a contemplação, as parcelas subsequentes cobrarão o valor integral do crédito, acrescido da diluição dos valores não pagos durante o período de redução;</li>
              <li>A oferta é válida até 30/04/2026, podendo ser encerrada antecipadamente sem aviso prévio;</li>
              <li>Sujeita a análise de crédito e aprovação pela administradora Porto Consórcio;</li>
              <li>Taxa administrativa de 21% ao longo do plano (sendo 2% antecipada) e Fundo de Reserva de 2%;</li>
              <li>Lance Fixo de 40% e Lance Embutido de 30% do crédito, conforme regulamento;</li>
              <li>Valores para Pessoa Jurídica conforme tabela do informativo oficial. Consulte condições para Pessoa Física.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">4. Regulamentação</h2>
            <p>
              Os consórcios imobiliários são regulados pela
              <strong className="text-foreground"> Lei nº 11.795/2008</strong> (Lei do Consórcio) e pela
              <strong className="text-foreground"> Circular BACEN nº 3.432/2009</strong>, estando a administradora Porto
              Seguro Administradora de Consórcios S.A. devidamente autorizada pelo Banco Central do Brasil para
              funcionamento.
            </p>
            <p className="mt-3">
              A F1 Soluções Financeiras é corretora credenciada e não é a administradora do grupo. O contrato de
              consórcio é firmado diretamente entre o consorciado e a Porto Consórcio, regido pelo Regulamento do Grupo,
              documento que deve ser lido integralmente antes da assinatura.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">5. Publicidade Digital — Google Ads e Meta Ads</h2>
            <p>
              Os anúncios veiculados por este site em plataformas de publicidade digital (Google Ads e Meta Ads) observam:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>As <a href="https://support.google.com/adspolicy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Políticas do Google Ads</a>, incluindo as diretrizes para serviços financeiros;</li>
              <li>As <a href="https://www.facebook.com/policies/ads" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Políticas de Publicidade da Meta</a> para produtos e serviços financeiros;</li>
              <li>A proibição de afirmações enganosas, garantias de retorno ou promessas de resultado;</li>
              <li>As normas da CONAR (Conselho Nacional de Autorregulamentação Publicitária).</li>
            </ul>
            <p className="mt-3">
              Dados de navegação e eventos de conversão podem ser compartilhados com Google LLC e Meta Platforms Inc.
              para fins de otimização de campanhas, conforme nossa
              <Link href="/politica-de-privacidade" className="text-primary ml-1 hover:underline">Política de Privacidade</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">6. Isenção de Responsabilidade por Conteúdo de Terceiros</h2>
            <p>
              Este site pode conter referências a produtos, serviços e marcas de terceiros. Não somos responsáveis por
              informações, políticas ou práticas de sites externos. As marcas <em>Porto</em>, <em>Porto Bank</em> e
              <em> Porto Consórcio</em> são de propriedade da Porto Seguro S.A. e são referenciadas neste site na
              qualidade de parceiro comercial autorizado.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">7. Precisão das Informações</h2>
            <p>
              Embora nos esforcemos para manter as informações atualizadas e corretas, não fazemos declarações ou
              garantias, expressas ou implícitas, sobre a completude, precisão, confiabilidade ou adequação das
              informações para qualquer finalidade específica. Qualquer confiança depositada nessas informações é
              estritamente por conta e risco do usuário.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">8. Legislação Aplicável</h2>
            <p>
              Este Aviso Legal é regido pelas leis brasileiras, em especial:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Lei nº 11.795/2008 — Lei do Consórcio;</li>
              <li>Lei nº 8.078/1990 — Código de Defesa do Consumidor;</li>
              <li>Lei nº 13.709/2018 — Lei Geral de Proteção de Dados (LGPD);</li>
              <li>Lei nº 12.965/2014 — Marco Civil da Internet;</li>
              <li>Resoluções e circulares do Banco Central do Brasil aplicáveis ao setor de consórcios.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">9. Contato para Reclamações</h2>
            <p>
              Em caso de dúvidas, reclamações ou para exercer seus direitos como consumidor:
            </p>
            <ul className="list-none mt-2 space-y-1">
              <li><strong className="text-foreground">E-mail:</strong> <a href="mailto:contato@f1solucoesfinanceiras.com.br" className="text-primary hover:underline">contato@f1solucoesfinanceiras.com.br</a></li>
              <li><strong className="text-foreground">WhatsApp:</strong> <a href="https://wa.me/5516988602882" className="text-primary hover:underline">(16) 98860-2882</a></li>
              <li><strong className="text-foreground">Procon:</strong> 151 ou <a href="https://www.procon.sp.gov.br" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">procon.sp.gov.br</a></li>
              <li><strong className="text-foreground">BACEN:</strong> 145 ou <a href="https://www.bcb.gov.br" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">bcb.gov.br</a></li>
            </ul>
          </section>

        </div>
      </main>

      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground/60">
        <p>&copy; {new Date().getFullYear()} F1 Soluções Financeiras — CNPJ 55.225.287/0001-40</p>
        <div className="flex justify-center gap-6 mt-3">
          <Link href="/politica-de-privacidade" className="hover:text-primary transition-colors">Política de Privacidade</Link>
          <Link href="/termos-e-condicoes" className="hover:text-primary transition-colors">Termos e Condições</Link>
          <Link href="/aviso-legal" className="hover:text-primary transition-colors">Aviso Legal</Link>
        </div>
      </footer>
    </div>
  );
}
