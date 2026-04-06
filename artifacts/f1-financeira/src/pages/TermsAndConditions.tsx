import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { PortoBankLogo } from "@/components/PortoBankLogo";

export default function TermsAndConditions() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Termos e Condições — F1 Soluções Financeiras";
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
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Termos e Condições de Uso</h1>
        <p className="text-sm text-muted-foreground mb-10">Última atualização: abril de 2025</p>

        <div className="prose prose-invert prose-sm max-w-none space-y-8 text-muted-foreground leading-relaxed">

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">1. Aceitação dos Termos</h2>
            <p>
              Ao acessar e utilizar este site, você declara ter lido, compreendido e concordado com estes Termos e
              Condições de Uso e com nossa <Link href="/politica-de-privacidade" className="text-primary hover:underline">Política de Privacidade</Link>.
              Caso não concorde com qualquer disposição, interrompa imediatamente o uso do site.
            </p>
            <p className="mt-2">
              Estes Termos se aplicam ao site operado por <strong className="text-foreground">F1 Soluções Financeiras</strong>,
              CNPJ <strong className="text-foreground">55.225.287/0001-40</strong>, com sede na
              Rua Pedro Antonio Luiz, 156, sala 12, Ribeirão Preto – SP.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">2. Objeto e Natureza dos Serviços</h2>
            <p>
              Este site tem como finalidade apresentar informações sobre consórcios imobiliários administrados pela
              <strong className="text-foreground"> Porto Seguro Administradora de Consórcios S.A.</strong> (Porto Consórcio),
              bem como capturar leads qualificados para atendimento por nossa equipe de consultores credenciados.
            </p>
            <p className="mt-3">
              A F1 Soluções Financeiras atua como <strong className="text-foreground">corretora de consórcio credenciada</strong>,
              sendo o vínculo contratual do consórcio estabelecido exclusivamente entre o consorciado e a Porto Consórcio,
              conforme regulamento específico de cada grupo.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">3. Cadastro e Formulário de Simulação</h2>
            <p>
              Ao preencher o formulário de simulação disponível neste site, você:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Declara que as informações fornecidas são verdadeiras, completas e atualizadas;</li>
              <li>Autoriza a F1 Soluções Financeiras a entrar em contato por e-mail, WhatsApp ou telefone para apresentar propostas comerciais;</li>
              <li>Consente com o tratamento dos seus dados pessoais conforme nossa Política de Privacidade;</li>
              <li>Reconhece que o preenchimento do formulário não constitui contratação ou reserva de qualquer produto.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">4. Simulações e Valores Apresentados</h2>
            <p>
              Os valores de parcelas, prazos e condições exibidos no simulador e nas tabelas deste site são baseados
              nas condições da <strong className="text-foreground">Campanha Acelera</strong> do Grupo I0515, vigente até
              <strong className="text-foreground"> 30/04/2026</strong>, e têm caráter meramente <strong className="text-foreground">informativo e ilustrativo</strong>.
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Os valores estão sujeitos a alterações sem aviso prévio;</li>
              <li>A contratação definitiva está condicionada à análise cadastral e de crédito pela administradora;</li>
              <li>As parcelas são reajustadas anualmente no aniversário do grupo;</li>
              <li>O benefício de redução de parcelas em até 45% é válido até a contemplação, não constituindo garantia de prazo para esta;</li>
              <li>Taxa administrativa de 21% (sendo 2% antecipada) e Fundo de Reserva de 2%, conforme regulamento.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">5. Propriedade Intelectual</h2>
            <p>
              Todo o conteúdo deste site — incluindo textos, imagens, logotipos, layout e código-fonte — é protegido por
              direitos de propriedade intelectual e pertence à F1 Soluções Financeiras ou a seus licenciantes (incluindo
              Porto Seguro S.A.). É vedada a reprodução, modificação, distribuição ou uso comercial sem autorização prévia
              e expressa.
            </p>
            <p className="mt-3">
              As marcas <em>Porto</em>, <em>Porto Bank</em> e <em>Porto Consórcio</em> são de titularidade da Porto Seguro S.A.
              e são utilizadas neste site mediante autorização da administradora.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">6. Uso Permitido e Proibições</h2>
            <p>Você concorda em utilizar este site exclusivamente para fins lícitos. É expressamente proibido:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Utilizar o site para fins fraudulentos ou ilegais;</li>
              <li>Tentar acessar sistemas ou dados sem autorização;</li>
              <li>Transmitir vírus, malware ou qualquer código prejudicial;</li>
              <li>Realizar raspagem de dados (scraping) ou mineração automatizada de informações;</li>
              <li>Reproduzir ou divulgar conteúdo do site sem autorização;</li>
              <li>Fornecer informações falsas no formulário de cadastro.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">7. Limitação de Responsabilidade</h2>
            <p>
              A F1 Soluções Financeiras empenha-se em manter as informações do site atualizadas e precisas, mas não
              garante a completude, exatidão ou atualização das informações em tempo real.
            </p>
            <p className="mt-3">
              Não nos responsabilizamos por:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Decisões financeiras tomadas com base exclusivamente nas informações deste site sem consulta a um profissional habilitado;</li>
              <li>Indisponibilidade temporária do site por manutenção ou falhas técnicas;</li>
              <li>Conteúdo de sites de terceiros acessados por links disponíveis neste site;</li>
              <li>Perdas ou danos indiretos decorrentes do uso ou da impossibilidade de uso do site.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">8. Comunicações Comerciais</h2>
            <p>
              Ao nos fornecer seu contato, você autoriza o recebimento de comunicações sobre produtos, campanhas e
              novidades da F1 Soluções Financeiras e da Porto Consórcio. Você pode cancelar o recebimento dessas
              comunicações a qualquer momento:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Clicando em "Descadastrar" nos e-mails recebidos;</li>
              <li>Enviando solicitação para <a href="mailto:contato@f1solucoesfinanceiras.com.br" className="text-primary hover:underline">contato@f1solucoesfinanceiras.com.br</a>;</li>
              <li>Informando diretamente ao nosso consultor.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">9. Lei Aplicável e Foro</h2>
            <p>
              Estes Termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o Foro da Comarca de
              <strong className="text-foreground"> Ribeirão Preto – SP</strong> para dirimir quaisquer controvérsias
              decorrentes destes Termos, com renúncia expressa a qualquer outro, por mais privilegiado que seja.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">10. Alterações dos Termos</h2>
            <p>
              Reservamo-nos o direito de modificar estes Termos a qualquer momento. As alterações entram em vigor
              imediatamente após a publicação. O uso continuado do site após a publicação de alterações constitui sua
              aceitação dos Termos revisados.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">11. Contato</h2>
            <p>
              Para dúvidas sobre estes Termos, entre em contato:
            </p>
            <ul className="list-none mt-2 space-y-1">
              <li><strong className="text-foreground">E-mail:</strong> <a href="mailto:contato@f1solucoesfinanceiras.com.br" className="text-primary hover:underline">contato@f1solucoesfinanceiras.com.br</a></li>
              <li><strong className="text-foreground">WhatsApp:</strong> <a href="https://wa.me/5516988602882" className="text-primary hover:underline">(16) 98860-2882</a></li>
              <li><strong className="text-foreground">Endereço:</strong> Rua Pedro Antonio Luiz, 156, sala 12, Ribeirão Preto – SP</li>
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
