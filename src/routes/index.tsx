import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Check, ChevronDown, Gift, Printer, ShieldCheck, Sparkles, X, Scissors, CreditCard, Mail, FileText, Palette, ArrowRight, type LucideIcon } from "lucide-react";
import { CHECKOUT, withTracking } from "@/lib/checkout";

const META_DESCRIPTION =
  "300 modelos de lembrancinhas de Natal em PDF por R$ 5,00. No Kit Premium: mais de 500 modelos + 5 bônus. É só imprimir, recortar e montar.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "300 Lembrancinhas de Natal Prontas para Imprimir" },
      { name: "description", content: META_DESCRIPTION },
      { property: "og:title", content: "300 Lembrancinhas de Natal Prontas para Imprimir" },
      { property: "og:description", content: META_DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:description", content: META_DESCRIPTION },
    ],
  }),
  component: Index,
});

function useSearchString() {
  const [search, setSearch] = useState("");
  useEffect(() => setSearch(window.location.search), []);
  return search;
}

function CtaLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  const search = useSearchString();
  return (
    <a
      href={withTracking(href, search)}
      className={`inline-flex min-h-14 w-full items-center justify-center rounded-full bg-primary px-6 py-4 text-center text-base font-bold tracking-wide text-primary-foreground shadow-[0_12px_30px_-12px_var(--primary)] transition hover:brightness-110 active:scale-[0.99] sm:w-auto sm:px-10 ${className}`}
    >
      {children}
    </a>
  );
}

function PlansCtaLink({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <a
      href="#planos"
      onClick={(event) => {
        event.preventDefault();
        document.getElementById("planos")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
      className={`inline-flex min-h-14 w-full items-center justify-center rounded-full bg-primary px-6 py-4 text-center text-base font-bold tracking-wide text-primary-foreground shadow-[0_12px_30px_-12px_var(--primary)] transition hover:brightness-110 active:scale-[0.99] sm:w-auto sm:px-10 ${className}`}
    >
      {children}
    </a>
  );
}

function SectionTitle({ eyebrow, title, oneLine }: { eyebrow?: string; title: string; oneLine?: boolean }) {
  return (
    <div className={`mx-auto mb-10 text-center ${oneLine ? "max-w-4xl" : "max-w-2xl"}`}>
      {eyebrow && (
        <p className={`mb-3 font-semibold uppercase tracking-[0.2em] text-gold ${oneLine ? "text-sm sm:text-base" : "text-xs"}`}>
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display font-bold leading-tight text-emerald-deep ${
          oneLine ? "whitespace-nowrap text-[clamp(0.95rem,4.3vw,2rem)]" : "text-3xl sm:text-4xl"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

const receives: { icon: LucideIcon; label: string }[] = [
  { icon: Sparkles, label: "300 modelos variados e criativos" },
  { icon: FileText, label: "Arquivos em PDF prontos para impressão" },
  { icon: Palette, label: "Artes natalinas em alta qualidade" },
  { icon: Printer, label: "Impressão em casa ou na gráfica" },
  { icon: Scissors, label: "Prontas para recortar, montar e presentear" },
  { icon: Gift, label: "Opções para doces e pequenos brindes" },
];

const bonuses = [
  { title: "Pack com 300 Frases e Mensagens Prontas de Natal", items: ["100 frases curtas de Natal", "60 mensagens de carinho e gratidão", "50 mensagens para alunos e professores", "40 mensagens para colaboradores e clientes", "30 mensagens cristãs de Natal", "20 mensagens para amigos e familiares"] },
  { title: "Kit com 30 Artes Prontas para Divulgação", items: ["10 posts para Instagram e Facebook", "8 Stories prontos", "6 cards para WhatsApp", "4 convites digitais de Natal", "2 avisos de confraternização"] },
  { title: "Kit com 30 Itens de Decoração Natalina", items: ["8 cartazes decorativos", "6 plaquinhas com frases natalinas", "6 bandeirolas de Natal", "4 elementos para mural", "3 mini painéis decorativos", "2 faixas de Natal", "1 varal decorativo"] },
  { title: "150 Modelos de Tags Natalinas", items: ["150 modelos de tags de Natal", "Tags cristãs de Natal", "Tags para diferentes ocasiões", "Arquivos prontos para imprimir"] },
  { title: "Kit com 30 Cartões de Natal", items: ["8 cartões clássicos de Natal", "6 cartões cristãos com versículo", "5 cartões para alunos e professores", "5 cartões para clientes e colaboradores", "4 cartões para amigos e familiares", "2 cartões com espaço para foto"] },
];

const faqs = [
  ["Como recebo os arquivos?", "Após a confirmação do pagamento, você recebe as instruções de acesso aos arquivos digitais."],
  ["Posso imprimir em casa?", "Sim. Os arquivos foram preparados para que você possa imprimir utilizando uma impressora comum."],
  ["Funciona em qualquer impressora?", "Você pode imprimir em casa ou levar os arquivos até uma gráfica de sua preferência."],
  ["Posso imprimir quantas vezes quiser?", "Você pode imprimir novamente sempre que precisar para uso próprio."],
  ["Preciso saber mexer no Canva ou em algum programa?", "Não. As lembrancinhas já vão prontas para impressão. É só escolher o modelo, imprimir, recortar e montar."],
  ["Os bônus já estão inclusos?", "Os 5 bônus estão incluídos somente no Kit Premium. O Kit Básico entrega os 300 modelos de lembrancinhas."],
  ["Até quando terei acesso?", "O acesso será disponibilizado após a confirmação do pagamento, conforme as condições de entrega do produto."],
] as const;

function Bullet({ children, muted = false }: { children: ReactNode; muted?: boolean }) {
  return (
    <li className="flex items-start gap-3">
      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${muted ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground"}`}>
        {muted ? <X className="h-3 w-3" /> : <Check className="h-3 w-3" strokeWidth={3} />}
      </span>
      <span className={muted ? "text-muted-foreground" : ""}>{children}</span>
    </li>
  );
}

function MiniCard({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <li className="flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3.5 shadow-sm">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Icon className="h-4 w-4" strokeWidth={2.2} />
      </span>
      <span className="text-sm font-medium leading-snug text-foreground">{label}</span>
    </li>
  );
}

function Index() {
  const [upsellOpen, setUpsellOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (!upsellOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setUpsellOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [upsellOpen]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <div className="bg-emerald-deep px-4 py-2.5 text-center text-xs font-semibold tracking-wide text-primary-foreground sm:text-sm">
        <span className="text-gold">✦</span>&nbsp; OFERTA DE NATAL VALIDA ATÉ HOJE&nbsp;&nbsp;<span className="text-gold">✦</span>
      </div>

      {/* Hero */}
      <header className="px-5 pt-10 pb-16 sm:pt-16">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <div className="text-center md:text-left">
            <h1 className="font-display text-3xl font-bold leading-tight text-emerald-deep sm:text-4xl">
              300 Modelos de lembrancinhas de natal prontas para imprimir!
            </h1>
            <div className="mx-auto mt-8 max-w-sm md:hidden">
              <HeroImage />
            </div>
            <ul className="mx-auto mt-8 max-w-sm space-y-3 text-left md:mx-0">
              <Bullet>300 modelos de lembrancinhas por apenas R$ 5,00</Bullet>
              <Bullet>Imprima em casa ou na gráfica</Bullet>
              <Bullet>Sem precisar de Canva ou programas</Bullet>
            </ul>
            <div className="mt-8">
              <PlansCtaLink>
                Quero meu acesso
                <ArrowRight size={20} className="ml-2 shrink-0" aria-hidden />
              </PlansCtaLink>
            </div>
          </div>
          <div className="hidden md:block">
            <HeroImage />
          </div>
        </div>
      </header>

      {/* What you get */}
      <section className="bg-card px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <SectionTitle eyebrow="O que você vai receber" title="300 Modelos Exclusivos de Lembrancinhas de Natal" oneLine />
          <p className="-mt-6 mb-10 text-center text-sm text-muted-foreground">Kit Premium: mais de 500 modelos + 5 bônus.</p>
        </div>
        <div className="esteira -mx-5 mb-10 overflow-hidden" aria-label="Exemplos de lembrancinhas">
          <div className="esteira-track flex w-max gap-3 sm:gap-4">
            {[...Array(2)].flatMap((_, k) =>
              [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <img
                  key={`${k}-${n}`}
                  src={`/images/esteira-0${n}.webp`}
                  alt={k === 0 ? `Modelo de lembrancinha ${n}` : ""}
                  aria-hidden={k === 1}
                  loading="eager"
                  decoding="async"
                  width={500}
                  height={500}
                  className="size-48 shrink-0 rounded-2xl border border-border object-cover shadow-sm sm:size-64"
                />
              )),
            )}
          </div>
        </div>
        <div className="mx-auto max-w-5xl">
          <ul className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2">
            {receives.map((r) => (
              <MiniCard key={r.label} icon={r.icon} label={r.label} />
            ))}
          </ul>
        </div>
      </section>

      {/* Bonuses */}
      <section className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <SectionTitle eyebrow="Incluídos no Kit Premium" title="5 bônus especiais para o seu Natal" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bonuses.map((b, i) => (
              <article key={b.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-soft text-emerald-deep">
                    <Gift className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-festive">Bônus {i + 1}</span>
                </div>
                <h3 className="font-display text-2xl font-bold leading-tight text-emerald-deep">{b.title}</h3>
                <ul className="mt-4 space-y-2 text-sm">
                  {b.items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      {it}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
            <div className="flex flex-col items-center justify-center rounded-2xl bg-emerald-deep p-6 text-center text-primary-foreground">
              <Sparkles className="mb-3 h-7 w-7 text-gold" />
              <p className="font-display text-2xl font-bold">Todos os 5 bônus</p>
              <p className="mt-1 text-sm opacity-80">já vêm incluídos no Kit Premium</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-card px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <SectionTitle eyebrow="Simples assim" title="Como funciona" />
          <ol className="grid gap-6 sm:grid-cols-3">
            {[
              [CreditCard, "Escolha seu plano e realize o pagamento."],
              [Mail, "Receba as instruções de acesso ao material digital."],
              [Printer, "Escolha seus modelos, imprima, recorte e monte."],
            ].map(([Icon, text], i) => {
              const I = Icon as typeof Printer;
              return (
                <li key={i} className="text-center">
                  <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold text-emerald-deep">
                    <I className="h-6 w-6" />
                  </span>
                  <p className="text-xs font-bold tracking-[0.2em] text-gold">PASSO {i + 1}</p>
                  <p className="mt-2 font-medium">{text as string}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Reviews */}
      <section className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <SectionTitle title="💬 O Que Dizem Sobre Nosso Material" />
          <div className="columns-1 gap-4 sm:columns-2">
            {[
              [1, 348],
              [2, 402],
              [3, 540],
              [4, 282],
            ].map(([n, height]) => (
              <img
                key={n}
                src={`/images/avaliacao-0${n}.webp`}
                alt={`Print de avaliação de cliente no WhatsApp ${n}`}
                loading="lazy"
                decoding="async"
                width={700}
                height={height}
                className="mb-4 w-full break-inside-avoid rounded-2xl border border-border bg-card shadow-sm"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="planos" className="bg-secondary px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <SectionTitle eyebrow="Escolha seu plano" title="Comece hoje mesmo" />
          <div className="grid items-start gap-6 md:grid-cols-2">
            <div className="order-2 rounded-3xl border border-border bg-card p-7 shadow-sm md:order-1">
              <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-muted-foreground">Kit Básico</h3>
              <p className="mt-3 font-display text-5xl font-bold text-emerald-deep">R$ 5,00</p>
              <ul className="mt-6 space-y-3 text-sm">
                <Bullet><strong>300 modelos de lembrancinhas de Natal</strong></Bullet>
                <Bullet>Arquivos em PDF prontos para imprimir</Bullet>
                <Bullet>Impressão para uso próprio</Bullet>
                <Bullet>Acesso após a confirmação do pagamento</Bullet>
                <Bullet muted>Sem bônus</Bullet>
              </ul>
              <button
                type="button"
                onClick={() => setUpsellOpen(true)}
                className="mt-8 min-h-14 w-full rounded-full border-2 border-primary px-6 py-3.5 text-base font-bold text-primary transition hover:bg-primary hover:text-primary-foreground"
              >
                QUERO O KIT BÁSICO
              </button>
            </div>

            <div className="relative order-1 rounded-3xl border-2 border-gold bg-card p-7 shadow-[0_24px_60px_-24px_var(--emerald-deep)] md:order-2">
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-festive px-4 py-1.5 text-xs font-bold tracking-wider text-primary-foreground">
                ★ MAIS COMPLETO
              </span>
              <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-gold">Kit Premium</h3>
              <p className="mt-3 font-display text-5xl font-bold text-emerald-deep">R$ 17,90</p>
              <ul className="mt-6 space-y-3 text-sm">
                <Bullet><strong>Mais de 500 modelos de lembrancinhas de Natal</strong></Bullet>
                <Bullet>Arquivos em PDF prontos para imprimir</Bullet>
                <Bullet>Impressão para uso próprio</Bullet>
                <Bullet>Acesso após a confirmação do pagamento</Bullet>
                <Bullet><strong>Bônus 1:</strong> 300 frases e mensagens de Natal</Bullet>
                <Bullet><strong>Bônus 2:</strong> 30 artes prontas para divulgação</Bullet>
                <Bullet><strong>Bônus 3:</strong> 30 itens de decoração natalina</Bullet>
                <Bullet><strong>Bônus 4:</strong> 150 modelos de tags natalinas</Bullet>
                <Bullet><strong>Bônus 5:</strong> 30 cartões de Natal</Bullet>
              </ul>
              <CtaLink href={CHECKOUT.premium} className="mt-8 sm:w-full">QUERO O KIT PREMIUM</CtaLink>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantee */}
      <section className="px-5 py-16 sm:py-20">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-3xl border border-border bg-card p-8 text-center shadow-sm sm:flex-row sm:text-left">
          <div className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-full border-4 border-gold bg-gold-soft text-emerald-deep">
            <ShieldCheck className="h-8 w-8" />
            <span className="mt-1 text-sm font-bold">7 DIAS</span>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold text-emerald-deep">🛡️ Sua Compra Protegida por 7 Dias</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Você tem 7 dias de garantia para conhecer o material. Se dentro desse prazo entender que o produto não é para você, poderá solicitar o reembolso conforme as condições da compra.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-card px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <SectionTitle eyebrow="Dúvidas" title="Perguntas frequentes" />
          <div className="divide-y divide-border rounded-2xl border border-border">
            {faqs.map(([q, a], i) => {
              const open = openFaq === i;
              return (
                <div key={q}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-emerald-deep"
                  >
                    {q}
                    <ChevronDown className={`h-5 w-5 shrink-0 text-gold transition-transform ${open ? "rotate-180" : ""}`} />
                  </button>
                  {open && <p className="px-5 pb-5 text-muted-foreground">{a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-emerald-deep px-5 py-20 text-center text-primary-foreground">
        <div className="mx-auto max-w-2xl">
          <Scissors className="mx-auto mb-4 h-7 w-7 text-gold" />
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
            🎄 Prepare um Natal ainda mais especial com 300 lembrancinhas prontas para imprimir!
          </h2>
          <p className="mt-4 text-lg opacity-85">
            Economize tempo, tenha centenas de opções e prepare suas lembrancinhas sem precisar criar tudo do zero.
          </p>
          <div className="mt-8">
            <PlansCtaLink className="bg-gold text-emerald-deep">ESCOLHER MEU KIT</PlansCtaLink>
          </div>
        </div>
      </section>

      <footer className="px-5 py-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Kit Lembrancinhas de Natal. Produto digital.
      </footer>

      {upsellOpen && <UpsellModal onClose={() => setUpsellOpen(false)} />}
    </div>
  );
}

function HeroImage() {
  return (
    <img
      src="/images/hero-mockup.webp"
      alt="Mockup do Kit com 300 lembrancinhas de Natal"
      width={900}
      height={1600}
      fetchPriority="high"
      decoding="async"
      className="mx-auto max-h-[640px] w-auto rounded-3xl shadow-[0_30px_60px_-30px_var(--emerald-deep)]"
    />
  );
}

function UpsellModal({ onClose }: { onClose: () => void }) {
  const search = useSearchString();
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-emerald-deep/70 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="upsell-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[95vh] w-full max-w-md overflow-y-auto rounded-t-3xl border-t-4 border-gold bg-card p-7 text-center shadow-2xl sm:rounded-3xl sm:border-4"
      >
        <button type="button" onClick={onClose} aria-label="Fechar" className="absolute top-3 right-3 rounded-full p-2 text-muted-foreground hover:bg-muted">
          <X className="h-5 w-5" />
        </button>
        <h2 id="upsell-title" className="font-display text-2xl font-bold leading-tight text-festive sm:text-3xl">
          🎁 ESPERE! TEMOS UMA OFERTA ESPECIAL PARA VOCÊ!
        </h2>
        <p className="mt-3 text-muted-foreground">
          Que tal levar o pacote completo com os 300 modelos e todos os 5 bônus por um preço especial?
        </p>
        <ul className="mx-auto mt-5 max-w-xs space-y-2.5 text-left text-sm">
          <Bullet>300 modelos de lembrancinhas</Bullet>
          <Bullet>Os cinco bônus completos</Bullet>
          <Bullet>Acesso ao material digital</Bullet>
        </ul>
        <div className="mt-5">
          <span className="text-sm text-muted-foreground line-through">R$ 17,90</span>
          <p className="font-display text-5xl font-bold text-emerald-deep">R$ 9,90</p>
          <p className="text-xs font-semibold uppercase tracking-widest text-gold">preço especial</p>
        </div>
        <a
          href={withTracking(CHECKOUT.upsell, search)}
          className="mt-6 flex min-h-14 w-full items-center justify-center rounded-full bg-primary px-5 py-4 text-sm font-bold text-primary-foreground shadow-lg transition hover:brightness-110 sm:text-base"
        >
          SIM! QUERO O PACOTE COMPLETO POR R$ 9,90
        </a>
        <a href={withTracking(CHECKOUT.basico, search)} className="mt-4 inline-block text-sm text-muted-foreground underline underline-offset-4">
          Não, obrigado. Quero continuar apenas com o Kit Básico.
        </a>
      </div>
    </div>
  );
}
