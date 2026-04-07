import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { PortoBankLogo } from "@/components/PortoBankLogo";
import heroBuildingImg from "@assets/generated_images/hero-building.png";
import heroSkylineBg from "@assets/generated_images/hero-skyline-bg.png";
import luxuryInteriorImg from "@assets/generated_images/luxury-interior.png";
import financialPlanningImg from "@assets/generated_images/financial-planning.png";
import {
  Building2,
  TrendingDown,
  ShieldCheck,
  Percent,
  Calculator,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Landmark,
  PiggyBank,
  Check,
  Timer
} from "lucide-react";

import { useCreateLead } from "@workspace/api-client-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

// Meta Pixel global type declaration
declare global {
  function fbq(event: string, action: string, params?: Record<string, unknown>): void;
}

// --- Form Schema ---
const formSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("E-mail inválido"),
  whatsapp: z.string().min(14, "WhatsApp inválido").max(15, "WhatsApp inválido"),
  creditValue: z.string().min(1, "Informe o valor do crédito"),
});

// --- WhatsApp Mask ---
const maskWhatsApp = (value: string) => {
  return value
    .replace(/\D/g, "")
    .replace(/^(\d{2})(\d)/g, "($1) $2")
    .replace(/(\d)(\d{4})$/, "$1-$2")
    .slice(0, 15);
};

// --- Animations ---
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

// --- Currency mask (R$ 000.000) ---
const maskCurrency = (raw: string): string => {
  const digits = raw.replace(/\D/g, "").slice(0, 10);
  if (!digits) return "";
  const num = parseInt(digits, 10);
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(num);
};

export default function LandingPage() {
  const { toast } = useToast();
  const createLead = useCreateLead();
  const [customValueMode, setCustomValueMode] = useState(false);

  // Fire Meta Pixel Lead event when the thank-you screen is shown
  useEffect(() => {
    if (createLead.isSuccess && typeof fbq === "function") {
      fbq("track", "Lead");
    }
  }, [createLead.isSuccess]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      whatsapp: "",
      creditValue: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    createLead.mutate(
      { data: values },
      {
        onSuccess: () => {
          // Success state is shown inline — no toast needed
        },
        onError: () => {
          toast({
            title: "Erro ao enviar proposta",
            description: "Ocorreu um erro inesperado. Tente novamente.",
            variant: "destructive",
          });
        },
      }
    );
  };

  // --- Calculator State (Grupo I0515 — 196 meses, Taxa Adm 21% total, Fundo de Reserva 2%) ---
  // semOferta: parcela sem oferta | parcelaReduzida: parcela reduzida + entrada diluída no prazo
  const PLANOS: Array<{ credito: number; semOferta: number; parcelaReduzida: number }> = [
    { credito: 280000, semOferta: 7459,  parcelaReduzida: 1097 },
    { credito: 300000, semOferta: 7992,  parcelaReduzida: 1175 },
    { credito: 320000, semOferta: 8524,  parcelaReduzida: 1254 },
    { credito: 340000, semOferta: 9057,  parcelaReduzida: 1332 },
    { credito: 360000, semOferta: 9590,  parcelaReduzida: 1411 },
    { credito: 380000, semOferta: 10123, parcelaReduzida: 1489 },
    { credito: 400000, semOferta: 10656, parcelaReduzida: 1567 },
    { credito: 420000, semOferta: 11188, parcelaReduzida: 1646 },
    { credito: 440000, semOferta: 11721, parcelaReduzida: 1724 },
    { credito: 460000, semOferta: 12254, parcelaReduzida: 1803 },
    { credito: 480000, semOferta: 12787, parcelaReduzida: 1881 },
    { credito: 500000, semOferta: 13320, parcelaReduzida: 1959 },
    { credito: 520000, semOferta: 13852, parcelaReduzida: 2037 },
    { credito: 540000, semOferta: 14385, parcelaReduzida: 2116 },
    { credito: 560000, semOferta: 14918, parcelaReduzida: 2194 },
  ];

  const [creditAmount, setCreditAmount] = useState<number>(300000);
  const planoAtual       = PLANOS.find(p => p.credito === creditAmount) ?? PLANOS[1];
  const standardInstallment = planoAtual.semOferta;
  const reducedInstallment  = planoAtual.parcelaReduzida;
  const monthlySavings      = standardInstallment - reducedInstallment;
  const months              = 196;

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <div className="min-h-[100dvh] bg-background text-foreground selection:bg-primary/30 font-sans overflow-x-hidden">
      {/* Fixed top navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Left: F1 brand */}
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-tight">
                F1 <span className="text-primary">Soluções</span>
              </span>
              <span className="hidden sm:block text-muted-foreground/40 text-sm">|</span>
              <span className="hidden sm:block text-xs text-muted-foreground">Corretora Autorizada</span>
            </div>

            {/* Center: Porto Bank logo */}
            <div className="flex items-center gap-2">
              <PortoBankLogo height={44} />
            </div>

            {/* Right: CTA */}
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="hidden sm:inline-flex items-center gap-2 text-xs font-semibold text-primary border border-primary/30 rounded-full px-4 py-1.5 hover:bg-primary/10 transition-colors"
            >
              Simular Agora
            </a>
          </div>
        </div>
      </header>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/5516988602882?text=Ol%C3%A1!%20Tenho%20interesse%20no%20Cons%C3%B3rcio%20de%20Im%C3%B3veis%20Porto%20Seguro.%20Pode%20me%20ajudar%3F"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg transition-transform hover:scale-110 flex items-center justify-center"
      >
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.555 4.118 1.528 5.849L.057 23.5l5.797-1.517A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.795 9.795 0 01-5.003-1.374l-.358-.214-3.44.9.918-3.349-.233-.374A9.77 9.77 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/>
          </svg>
      </a>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden bg-background">
        {/* Full-bleed hero background image */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={heroSkylineBg}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center"
            style={{ opacity: 0.45 }}
          />
          {/* Dark vignette overlay — preserves text contrast on both columns */}
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/75 to-background/50"></div>
          {/* Bottom fade into the next section */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60"></div>
          {/* Subtle blue tint aligned with brand palette */}
          <div className="absolute inset-0 bg-primary/10 mix-blend-color"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-2xl"
            >
              <motion.div variants={fadeUp} className="mb-8 flex items-center gap-4">
                {/* Porto Bank logo badge */}
                <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 backdrop-blur-sm">
                  <PortoBankLogo height={44} />
                  <div className="w-px h-7 bg-white/20" />
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest leading-none">Parceiro Oficial</p>
                    <p className="text-xs font-semibold text-foreground mt-0.5">Consórcio Imobiliário</p>
                  </div>
                </div>
              </motion.div>
              <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight mb-6">
                Construa seu patrimônio com a <span className="text-gradient-porto">inteligência</span> que o mercado exige.
              </motion.h1>
              <motion.p variants={fadeUp} className="text-lg md:text-xl text-muted-foreground mb-6 leading-relaxed">
                Consórcio de Imóveis Porto Seguro. Reduza suas parcelas em <strong className="text-foreground">45% até a contemplação</strong> e fuja dos juros abusivos do financiamento bancário.
              </motion.p>
              <motion.div variants={fadeUp} className="mb-8">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-medium">
                  <Timer className="w-3.5 h-3.5 shrink-0" />
                  Campanha Acelera vigente até <strong className="font-semibold">30 de abril</strong> — garanta agora as condições atuais
                </span>
              </motion.div>
              
              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 mb-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <TrendingDown className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Sem Juros</p>
                    <p className="text-xs text-muted-foreground">Apenas taxa administrativa</p>
                  </div>
                </div>
                <div className="hidden sm:block w-px h-10 bg-border"></div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Percent className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">Adesão Diluída</p>
                    <p className="text-xs text-muted-foreground">Sem peso no ato</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Form Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:ml-auto w-full max-w-md"
            >
              <Card className="border-border/50 bg-card/50 backdrop-blur-xl shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-porto"></div>
                <CardContent className="p-8">
                  {createLead.isSuccess ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4 }}
                      className="flex flex-col items-center text-center py-6"
                    >
                      <div className="w-20 h-20 rounded-full bg-green-500/15 border-2 border-green-500/40 flex items-center justify-center mb-6">
                        <CheckCircle2 className="w-10 h-10 text-green-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground mb-2">
                        Informações recebidas!
                      </h3>
                      <p className="text-muted-foreground mb-6 leading-relaxed max-w-xs">
                        Um dos nossos especialistas entrará em contato com você em breve pelo <strong className="text-foreground">WhatsApp</strong> com uma simulação personalizada.
                      </p>
                      <a
                        href="https://wa.me/5516988602882"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-green-600 hover:bg-green-500 text-white text-sm font-semibold transition-colors mb-6"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.555 4.118 1.528 5.849L.057 23.5l5.797-1.517A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.795 9.795 0 01-5.003-1.374l-.358-.214-3.44.9.918-3.349-.233-.374A9.77 9.77 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/>
                        </svg>
                        Falar no WhatsApp agora
                      </a>
                      <p className="text-[10px] text-muted-foreground">
                        Condições da Campanha Acelera válidas até 30/04/2026.
                      </p>
                    </motion.div>
                  ) : (
                  <>
                  <h3 className="text-2xl font-semibold mb-2">Simule seu Crédito</h3>
                  <p className="text-sm text-muted-foreground mb-6">Descubra as condições exclusivas da Campanha Acelera.</p>
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nome completo</FormLabel>
                            <FormControl>
                              <Input placeholder="Seu nome" className="bg-background/50" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>E-mail</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="seu@email.com" className="bg-background/50" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="whatsapp"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>WhatsApp</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="(11) 99999-9999" 
                                className="bg-background/50" 
                                {...field} 
                                onChange={(e) => field.onChange(maskWhatsApp(e.target.value))}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="creditValue"
                        render={({ field }) => (
                          <FormItem>
                            <div className="flex items-center justify-between">
                              <FormLabel>Valor do Crédito</FormLabel>
                              <button
                                type="button"
                                onClick={() => {
                                  setCustomValueMode((v) => !v);
                                  field.onChange("");
                                }}
                                className="text-xs text-primary hover:text-primary/80 transition-colors underline underline-offset-2"
                              >
                                {customValueMode ? "← Escolher faixa" : "Digitar valor exato →"}
                              </button>
                            </div>

                            {customValueMode ? (
                              <FormControl>
                                <div className="relative">
                                  <Input
                                    placeholder="Ex: R$ 350.000"
                                    className="bg-background/50"
                                    value={field.value}
                                    onChange={(e) =>
                                      field.onChange(maskCurrency(e.target.value))
                                    }
                                    inputMode="numeric"
                                    autoFocus
                                  />
                                </div>
                              </FormControl>
                            ) : (
                              <Select
                                onValueChange={field.onChange}
                                value={field.value || ""}
                              >
                                <FormControl>
                                  <SelectTrigger className="bg-background/50">
                                    <SelectValue placeholder="Selecione o valor" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="Até R$ 200.000">Até R$ 200.000</SelectItem>
                                  <SelectItem value="R$ 200.000 a R$ 300.000">R$ 200.000 a R$ 300.000</SelectItem>
                                  <SelectItem value="R$ 300.000 a R$ 400.000">R$ 300.000 a R$ 400.000</SelectItem>
                                  <SelectItem value="R$ 400.000 a R$ 500.000">R$ 400.000 a R$ 500.000</SelectItem>
                                  <SelectItem value="R$ 500.000 a R$ 750.000">R$ 500.000 a R$ 750.000</SelectItem>
                                  <SelectItem value="R$ 750.000 a R$ 1.000.000">R$ 750.000 a R$ 1.000.000</SelectItem>
                                  <SelectItem value="Acima de R$ 1.000.000">Acima de R$ 1.000.000</SelectItem>
                                </SelectContent>
                              </Select>
                            )}
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button 
                        type="submit" 
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 mt-4 text-base font-semibold transition-all"
                        disabled={createLead.isPending}
                      >
                        {createLead.isPending ? "Enviando..." : "Receber Simulação Gratuita"}
                        {!createLead.isPending && <ArrowRight className="ml-2 w-4 h-4" />}
                      </Button>
                      <p className="text-[10px] text-center text-muted-foreground mt-4">
                        Condições da Campanha Acelera válidas até 30/04/2026. Sujeito a análise de crédito.
                      </p>
                    </form>
                  </Form>
                  </>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Logos Section */}
      <section className="py-8 border-y border-border/50 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
            <p className="text-xs font-medium text-muted-foreground tracking-widest uppercase whitespace-nowrap">
              Produto Autorizado
            </p>
            <div className="w-24 sm:w-px sm:h-8 h-px bg-border/60" />
            <div className="opacity-80 hover:opacity-100 transition-opacity duration-300">
              <PortoBankLogo height={52} />
            </div>
            <div className="w-24 sm:w-px sm:h-8 h-px bg-border/60" />
            <p className="text-xs text-muted-foreground text-center sm:text-left max-w-xs">
              Porto Seguro — uma das maiores seguradoras do Brasil, com 81 anos de operação e Porto Consórcio com 40 anos de experiência no mercado.
            </p>
          </div>
        </div>
      </section>

      {/* Luxury Property Image Section */}
      <section className="relative h-[420px] md:h-[520px] overflow-hidden">
        <img
          src={luxuryInteriorImg}
          alt="Imóvel de alto padrão"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-transparent to-transparent"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center px-4 max-w-3xl"
          >
            <p className="text-primary text-sm font-semibold tracking-[0.25em] uppercase mb-4">Planejamento Patrimonial</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight drop-shadow-lg">
              O imóvel dos seus sonhos começa com a decisão certa.
            </h2>
          </motion.div>
        </div>
        {/* Decorative stats bar at the bottom */}
        <div className="absolute bottom-0 left-0 right-0 bg-background/80 backdrop-blur-md border-t border-border/30">
          <div className="container mx-auto px-4 py-4">
            <div className="grid grid-cols-3 divide-x divide-border/30">
              {[
                { label: "Grupos Disponíveis", value: "+900" },
                { label: "Anos de Mercado", value: "40+" },
                { label: "Contemplações Realizadas", value: "Milhares" },
              ].map((stat, i) => (
                <div key={i} className="text-center px-4">
                  <p className="text-xl md:text-2xl font-bold text-primary">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-[11px] font-medium mb-4">
              <Timer className="w-3 h-3" />
              Encerra em 30/04
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Campanha Acelera</h2>
            <p className="text-lg text-muted-foreground">Condições institucionais projetadas para maximizar seu fluxo de caixa durante o planejamento patrimonial.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6">
                  <TrendingDown className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">45% de Redução</h3>
                <p className="text-muted-foreground">Sua parcela é reduzida quase pela metade até a contemplação. Maior capacidade de poupança mensal.</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6">
                  <Percent className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Adesão Diluída</h3>
                <p className="text-muted-foreground">A taxa de adesão não é cobrada à vista. Ela é pulverizada ao longo das parcelas do plano sem juros.</p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Poder de Alavancagem</h3>
                <p className="text-muted-foreground">Utilize o lance embutido ou seu FGTS. Flexibilidade total para acelerar sua contemplação no grupo.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Consórcio vs. Financiamento</h2>
            <p className="text-lg text-muted-foreground">Entenda por que investidores sofisticados evitam o financiamento imobiliário tradicional.</p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            <Card className="bg-background border-border relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-red-500/50"></div>
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3">
                  <XCircle className="text-red-500 w-6 h-6" /> Financiamento Bancário
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <span className="mt-1 block w-1.5 h-1.5 rounded-full bg-red-500/50 shrink-0" />
                    <span>Juros compostos altos que multiplicam o valor do imóvel em até 3x.</span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <span className="mt-1 block w-1.5 h-1.5 rounded-full bg-red-500/50 shrink-0" />
                    <span>Exige entrada de 20% a 30% em dinheiro no ato da compra.</span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <span className="mt-1 block w-1.5 h-1.5 rounded-full bg-red-500/50 shrink-0" />
                    <span>Rigorosa e demorada análise de crédito inicial.</span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <span className="mt-1 block w-1.5 h-1.5 rounded-full bg-red-500/50 shrink-0" />
                    <span>Parcelas iniciais extremamente altas (Tabela SAC).</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-primary/5 border-primary/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-primary">
                  <CheckCircle2 className="w-6 h-6" /> Consórcio Porto Seguro
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-foreground font-medium">
                    <span className="mt-1 block w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    <span>Zero juros. Apenas uma taxa de administração fixa.</span>
                  </li>
                  <li className="flex items-start gap-3 text-foreground font-medium">
                    <span className="mt-1 block w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    <span>Não exige valor de entrada obrigatória para iniciar o plano.</span>
                  </li>
                  <li className="flex items-start gap-3 text-foreground font-medium">
                    <span className="mt-1 block w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    <span>Lance embutido: use parte do próprio crédito para ofertar um lance.</span>
                  </li>
                  <li className="flex items-start gap-3 text-foreground font-medium">
                    <span className="mt-1 block w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    <span>Campanha Acelera: Parcela 45% menor até a contemplação.</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Interactive Calculator */}
      <section className="py-24 bg-background border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Simulador de Economia</h2>
              <p className="text-lg text-muted-foreground">Ajuste o valor do crédito e veja o impacto da Campanha Acelera na sua parcela mensal.</p>
            </div>

            <Card className="bg-card border-border overflow-hidden">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2">
                  <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-border bg-muted/10">
                    <div className="mb-8">
                      <div className="flex justify-between items-end mb-4">
                        <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Valor do Crédito</label>
                        <span className="text-3xl font-bold text-primary">{formatCurrency(creditAmount)}</span>
                      </div>
                      <Slider 
                        defaultValue={[300000]} 
                        max={560000} 
                        min={280000} 
                        step={20000}
                        onValueChange={(val) => setCreditAmount(val[0])}
                        className="py-4"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground mt-2">
                        <span>R$ 280k</span>
                        <span>R$ 560k</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="p-3 rounded-xl bg-background border border-border flex justify-between items-center">
                        <span className="text-muted-foreground text-sm">Prazo</span>
                        <span className="font-semibold text-sm">{months} meses</span>
                      </div>
                      <div className="p-3 rounded-xl bg-background border border-primary/30 flex justify-between items-center">
                        <span className="text-muted-foreground text-sm">Taxa Administrativa</span>
                        <span className="font-bold text-sm text-primary">21% total</span>
                      </div>
                      <div className="p-3 rounded-xl bg-background border border-border flex justify-between items-center">
                        <span className="text-muted-foreground text-sm">Fundo de Reserva</span>
                        <span className="font-semibold text-sm">2%</span>
                      </div>
                      <div className="p-3 rounded-xl bg-background border border-border flex justify-between items-center">
                        <span className="text-muted-foreground text-sm">Lance Fixo</span>
                        <span className="font-semibold text-sm">40% · Embutido 30%</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-8 md:p-12 bg-primary/5 flex flex-col justify-center">
                    <h3 className="text-xl font-semibold mb-6">Simulação — Campanha Acelera</h3>

                    <div className="space-y-4 mb-8">
                      {/* Parcela sem oferta */}
                      <div className="p-4 rounded-xl bg-background/60 border border-border/60">
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground text-sm">Parcela sem oferta</span>
                          <span className="font-semibold text-base line-through decoration-red-500/70 text-muted-foreground">
                            {formatCurrency(standardInstallment)}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">Valor da parcela padrão do grupo, sem condições da campanha.</p>
                      </div>

                      {/* Seta */}
                      <div className="flex justify-center">
                        <div className="flex flex-col items-center gap-0.5">
                          <div className="w-px h-3 bg-primary/40" />
                          <div className="w-2 h-2 border-r-2 border-b-2 border-primary/60 rotate-45 -mt-1" />
                        </div>
                      </div>

                      {/* Parcela reduzida */}
                      <div className="p-4 rounded-xl bg-primary/10 border-2 border-primary/40 relative overflow-hidden">
                        <div className="absolute top-3 right-3">
                          <Badge variant="default" className="bg-primary/20 text-primary hover:bg-primary/20 text-xs font-bold">
                            Campanha Acelera
                          </Badge>
                        </div>
                        <p className="text-sm text-primary font-medium mb-1">Parcela reduzida + entrada diluída</p>
                        <p className="text-4xl font-bold text-primary">{formatCurrency(reducedInstallment)}</p>
                        <p className="text-xs text-muted-foreground mt-2">
                          Inclui lance embutido diluído no prazo do grupo. Sujeito a sorteio e lance.
                        </p>
                      </div>
                    </div>

                    <div className="pt-5 border-t border-primary/10">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center shrink-0">
                          <PiggyBank className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Economia mensal pré-contemplação</p>
                          <p className="text-2xl font-bold text-green-400">{formatCurrency(monthlySavings)}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">por mês a menos no seu fluxo de caixa</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-muted/20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative rounded-2xl overflow-hidden h-[480px] shadow-2xl"
            >
              <img
                src={financialPlanningImg}
                alt="Planejamento financeiro estratégico"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/20"></div>
              {/* Overlay badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-background/70 backdrop-blur-md border border-border/50">
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Porto Seguro Bank</p>
                <p className="text-sm font-semibold text-foreground">Porto Consórcio — 40 anos de experiência no mercado imobiliário</p>
              </div>
            </motion.div>

            {/* Right: steps */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-12"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4">A Jornada do Investidor</h2>
                <p className="text-lg text-muted-foreground">Um processo transparente, seguro e estruturado para o seu sucesso financeiro.</p>
              </motion.div>

              <div className="space-y-8">
                {[
                  { num: "01", title: "Estruturação", desc: "Definimos o crédito ideal e a melhor estratégia de lances para o seu perfil de investidor." },
                  { num: "02", title: "Adesão Facilitada", desc: "Entrada no grupo Porto Seguro com taxa diluída e parcela reduzida em 45% pela Campanha Acelera." },
                  { num: "03", title: "Contemplação", desc: "Participação mensal via sorteio, lance fixo, lance livre ou lance embutido." },
                  { num: "04", title: "Aquisição", desc: "Crédito liberado. Compre imóveis residenciais, comerciais, terrenos ou quite um financiamento próprio." }
                ].map((step, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex items-start gap-5"
                  >
                    <div className="shrink-0 w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-base font-bold text-primary">
                      {step.num}
                    </div>
                    <div className="pt-2">
                      <h3 className="text-lg font-semibold mb-1">{step.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Perguntas Frequentes</h2>
              <p className="text-lg text-muted-foreground">Esclareça suas dúvidas sobre a operação do Consórcio Imobiliário.</p>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="q1" className="border-border">
                <AccordionTrigger className="text-left text-lg font-medium hover:text-primary">É mais barato que o financiamento bancário?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  Sim. Diferente do financiamento, o consórcio não possui juros compostos. Há apenas a cobrança de uma taxa de administração fixa, que é diluída ao longo de todo o prazo do plano, resultando em um Custo Efetivo Total (CET) imensamente inferior.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="q2" className="border-border">
                <AccordionTrigger className="text-left text-lg font-medium hover:text-primary">Como funciona o lance embutido?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  O lance embutido permite que você utilize um percentual do próprio crédito da carta para ofertar como lance. Isso significa que você não precisa descapitalizar recursos próprios para tentar antecipar sua contemplação.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="q3" className="border-border">
                <AccordionTrigger className="text-left text-lg font-medium hover:text-primary">Tem contemplação garantida?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  Não. A contemplação ocorre exclusivamente por sorteio mensal ou por lance (livre, fixo ou embutido), sujeitos à disponibilidade do grupo. Estruturamos a melhor estratégia estatística, mas a administradora não garante datas específicas.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="q4" className="border-border">
                <AccordionTrigger className="text-left text-lg font-medium hover:text-primary">Posso usar o meu FGTS?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  Sim. O FGTS pode ser utilizado para ofertar lance, complementar o valor da carta de crédito na compra do imóvel residencial (respeitando as regras da Caixa), ou para abater/amortizar o saldo devedor após a contemplação.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="q5" className="border-border">
                <AccordionTrigger className="text-left text-lg font-medium hover:text-primary">O que é a taxa de adesão?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  É um valor pago inicialmente para ingressar no grupo. Na Campanha Acelera, essa taxa não precisa ser paga integralmente à vista; ela é diluída nas suas parcelas mensais sem qualquer acréscimo de juros.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="q6" className="border-border">
                <AccordionTrigger className="text-left text-lg font-medium hover:text-primary">Para que serve o crédito?</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  Após a contemplação, a carta de crédito pode ser utilizada para aquisição de imóveis residenciais ou comerciais (novos ou usados), compra de terrenos, construção, reformas estruturais, ou até mesmo para quitar um financiamento imobiliário próprio existente.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <img
          src={heroBuildingImg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-10 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-primary/80"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6">Pronto para otimizar seu capital?</h2>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Fale com um de nossos especialistas e receba um estudo de viabilidade gratuito e personalizado para o seu objetivo.
          </p>
          <Button 
            size="lg" 
            variant="secondary" 
            className="h-14 px-8 text-lg font-bold"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Fazer Simulação Agora
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="text-2xl font-bold tracking-tight mb-4">
                F1 <span className="text-primary">Soluções Financeiras</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
                Corretora autorizada Porto Seguro Bank. Especialistas em planejamento patrimonial e consórcios imobiliários estruturados.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Links Úteis</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Campanha Acelera</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Simulador</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Dúvidas Frequentes</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Contato</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Rua Pedro Antonio Luiz, 156 sl 12</li>
                <li>Ribeirão Preto - SP</li>
                <li>CNPJ: 55.225.287/0001-40</li>
                <li>
                  <a href="mailto:contato@f1solucoesfinanceiras.com.br" className="hover:text-primary transition-colors">
                    contato@f1solucoesfinanceiras.com.br
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/5516988602882" className="hover:text-primary transition-colors">
                    (16) 98860-2882
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 text-xs text-muted-foreground/60 space-y-4">
            <p>
              * Oferta Campanha Acelera sujeita a análise de crédito e condições da administradora Porto Seguro Bank. O benefício da parcela reduzida de até 45% é válido exclusivamente até o momento da contemplação da cota. Após a contemplação, a parcela passará a cobrar o valor integral do crédito somado à diluição da diferença não paga anteriormente.
            </p>
            <p>
              ** A contemplação está condicionada à disponibilidade financeira do grupo e ocorre exclusivamente através de sorteios realizados pela Loteria Federal ou por lances (fixo, livre ou embutido) apurados nas assembleias mensais. Não comercializamos cotas contempladas e não garantimos prazo para contemplação.
            </p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-8 text-center">
              <span>&copy; {new Date().getFullYear()} F1 Soluções Financeiras. Todos os direitos reservados.</span>
            </div>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-3">
              <a href="/politica-de-privacidade" className="hover:text-primary transition-colors">Política de Privacidade</a>
              <span>·</span>
              <a href="/termos-e-condicoes" className="hover:text-primary transition-colors">Termos e Condições</a>
              <span>·</span>
              <a href="/aviso-legal" className="hover:text-primary transition-colors">Aviso Legal</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Minimal Badge implementation for the calculator
function Badge({ children, className, variant = "default" }: { children: React.ReactNode, className?: string, variant?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${className}`}>
      {children}
    </span>
  );
}
