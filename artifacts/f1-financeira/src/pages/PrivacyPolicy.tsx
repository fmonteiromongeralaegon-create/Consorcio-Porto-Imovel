import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { PortoBankLogo } from "@/components/PortoBankLogo";

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Política de Privacidade — F1 Soluções Financeiras";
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Política de Privacidade</h1>
        <p className="text-sm text-muted-foreground mb-10">Última atualização: abril de 2025</p>

        <div className="prose prose-invert prose-sm max-w-none space-y-8 text-muted-foreground leading-relaxed">

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">1. Identificação do Controlador</h2>
            <p>
              Esta Política de Privacidade é aplicável ao site operado por <strong className="text-foreground">F1 Soluções Financeiras</strong>,
              inscrita no CNPJ sob o nº <strong className="text-foreground">55.225.287/0001-40</strong>, com sede na
              Rua Pedro Antonio Luiz, 156, sala 12, Ribeirão Preto – SP.
            </p>
            <p className="mt-2">
              Para questões relacionadas a esta Política, entre em contato pelo e-mail:
              <a href="mailto:contato@f1solucoesfinanceiras.com.br" className="text-primary ml-1 hover:underline">
                contato@f1solucoesfinanceiras.com.br
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">2. Dados Coletados</h2>
            <p>Coletamos os seguintes dados pessoais quando você preenche nosso formulário de simulação:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Nome completo</li>
              <li>Endereço de e-mail</li>
              <li>Número de WhatsApp</li>
              <li>Faixa de valor de crédito desejado</li>
            </ul>
            <p className="mt-3">
              Também coletamos dados técnicos automaticamente, como endereço IP, tipo de navegador, páginas visitadas,
              tempo de acesso e cookies, por meio de ferramentas de análise e publicidade (Google Analytics, Google Ads
              e Meta Pixel).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">3. Finalidade do Tratamento</h2>
            <p>Utilizamos seus dados para:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Responder à sua solicitação de simulação e entrar em contato via WhatsApp ou e-mail;</li>
              <li>Apresentar propostas personalizadas de consórcio imobiliário;</li>
              <li>Enviar comunicações comerciais sobre produtos e campanhas, mediante consentimento;</li>
              <li>Melhorar a experiência de navegação no site;</li>
              <li>Mensurar a efetividade de campanhas de marketing digital (Google Ads e Meta Ads);</li>
              <li>Cumprir obrigações legais e regulatórias.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">4. Base Legal (LGPD)</h2>
            <p>O tratamento dos seus dados pessoais é fundamentado nas seguintes bases legais, conforme a Lei nº 13.709/2018 (LGPD):</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li><strong className="text-foreground">Consentimento</strong> — para envio de comunicações de marketing;</li>
              <li><strong className="text-foreground">Execução de contrato ou procedimentos preliminares</strong> — para atender à sua solicitação de simulação;</li>
              <li><strong className="text-foreground">Legítimo interesse</strong> — para análise e melhoria dos nossos serviços;</li>
              <li><strong className="text-foreground">Cumprimento de obrigação legal</strong> — quando exigido por lei ou regulação.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">5. Cookies e Tecnologias de Rastreamento</h2>
            <p>
              Utilizamos cookies próprios e de terceiros para fins analíticos e publicitários, incluindo:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li><strong className="text-foreground">Google Analytics / Google Ads:</strong> mensuração de tráfego, conversões e remarketing;</li>
              <li><strong className="text-foreground">Meta Pixel (Facebook/Instagram):</strong> rastreamento de eventos, criação de públicos personalizados e retargeting;</li>
              <li><strong className="text-foreground">Cookies de sessão:</strong> para funcionamento técnico do site.</li>
            </ul>
            <p className="mt-3">
              Você pode gerenciar ou recusar cookies pelas configurações do seu navegador. A desativação de determinados
              cookies pode afetar a funcionalidade do site. Para optar por não ser rastreado pelo Google Analytics, acesse
              <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-primary ml-1 hover:underline">tools.google.com/dlpage/gaoptout</a>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">6. Compartilhamento de Dados</h2>
            <p>Seus dados poderão ser compartilhados com:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li><strong className="text-foreground">Porto Seguro S.A. / Porto Consórcio:</strong> administradora parceira, para processamento das propostas de consórcio;</li>
              <li><strong className="text-foreground">Provedores de tecnologia:</strong> plataformas de CRM, disparo de e-mail e automação de marketing;</li>
              <li><strong className="text-foreground">Google LLC e Meta Platforms Inc.:</strong> para fins de publicidade digital, conforme suas respectivas políticas de privacidade;</li>
              <li><strong className="text-foreground">Autoridades competentes:</strong> quando exigido por determinação legal, judicial ou regulatória.</li>
            </ul>
            <p className="mt-3">Não vendemos seus dados pessoais a terceiros.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">7. Armazenamento e Segurança</h2>
            <p>
              Seus dados são armazenados em servidores seguros com controles de acesso, criptografia em trânsito (TLS/HTTPS)
              e em repouso. Adotamos medidas técnicas e organizacionais adequadas para proteger suas informações contra
              acesso não autorizado, perda, alteração ou destruição.
            </p>
            <p className="mt-3">
              Os dados serão retidos pelo período necessário para cumprimento das finalidades descritas nesta Política ou
              conforme exigido por lei, podendo ser eliminados após o término do relacionamento comercial, salvo obrigação
              legal de guarda.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">8. Seus Direitos (LGPD)</h2>
            <p>Conforme a LGPD, você tem direito a:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Confirmar a existência de tratamento de seus dados;</li>
              <li>Acessar os dados que mantemos sobre você;</li>
              <li>Solicitar correção de dados incompletos, inexatos ou desatualizados;</li>
              <li>Solicitar anonimização, bloqueio ou eliminação de dados desnecessários;</li>
              <li>Portabilidade dos dados a outro fornecedor de serviço;</li>
              <li>Revogar o consentimento a qualquer momento;</li>
              <li>Solicitar a eliminação dos dados tratados com base no consentimento.</li>
            </ul>
            <p className="mt-3">
              Para exercer seus direitos, entre em contato pelo e-mail
              <a href="mailto:contato@f1solucoesfinanceiras.com.br" className="text-primary ml-1 hover:underline">
                contato@f1solucoesfinanceiras.com.br
              </a>.
              Responderemos em até 15 dias úteis.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">9. Links Externos</h2>
            <p>
              Este site pode conter links para sites de terceiros. Não somos responsáveis pelas práticas de privacidade
              desses sites e recomendamos que você leia suas políticas de privacidade.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">10. Alterações desta Política</h2>
            <p>
              Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos você sobre mudanças
              significativas por e-mail ou através de aviso proeminente no site. O uso continuado do site após a
              publicação de alterações constitui sua aceitação da Política revisada.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">11. Autoridade Nacional de Proteção de Dados</h2>
            <p>
              Se considerar que o tratamento de seus dados viola a LGPD, você pode apresentar reclamação junto à
              Autoridade Nacional de Proteção de Dados (ANPD) em
              <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer" className="text-primary ml-1 hover:underline">
                www.gov.br/anpd
              </a>.
            </p>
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
