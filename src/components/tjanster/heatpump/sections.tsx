import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  BatteryCharging,
  Check,
  Clock,
  Droplets,
  Fan,
  Gauge,
  Landmark,
  Minus,
  Receipt,
  Sun,
  Wind,
} from "lucide-react";
import { activeCampaign, CAMPAIGN_BAR_HEIGHT } from "@/lib/campaign";
import type { RecoStats } from "@/lib/reco-live";
import type { StartImage } from "@/lib/start-images";
import {
  HEATPUMP_SOURCES,
  OFFERED_HEAT_PUMP_TYPES,
  ROT,
  VILLAEFFEKTEN,
  kr,
  type HeatPumpTypeId,
} from "@/lib/heatpump";
import { delay, NextStep, SectionHead, Stars } from "@/components/landing/shared";
import { HeatPumpGuide } from "./HeatPumpGuide";
import { SupportCalculator } from "./SupportCalculator";

/*
 * Värmepumpssidans sektioner, i samma formspråk som startsidan
 * (components/landing): mörk helbildshjälte, stora tvåfärgade rubriker,
 * ljusa kort och en mörk sektion. Sidan tar bara upp luft-luft,
 * luft-vatten och frånluft. Regler och siffror kommer från lib/heatpump.ts
 * (källkontrollerade mot Skatteverket och Länsstyrelsen).
 */

const HERO_STATS = [
  { n: "3 typer", label: "luft-luft, luft-vatten och frånluft" },
  { n: `${Math.round(ROT.rate * 100)} %`, label: "ROT-avdrag på arbetet" },
  { n: kr(VILLAEFFEKTEN.max), label: "max bidrag via Villaeffekten" },
  { n: "0 kr", label: "för hembesök och offert" },
];

/**
 * Hjälten: mörk bakgrund som går upp bakom menyn, som på startsidan.
 * Fotot är stående, så på bred skärm ligger det i högra delen och tonar in
 * från det mörka; på mobil fyller det hela hjälten.
 */
export function HeatHero({ reco, image }: { reco: RecoStats; image: StartImage }) {
  return (
    <section
      data-hero
      className="relative -mt-20 flex min-h-[100svh] flex-col justify-end overflow-hidden bg-night text-white"
    >
      <div className="absolute inset-0 lg:left-[42%]" aria-hidden="true">
        <Image
          src={image.src}
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="(max-width: 1023px) 100vw, 58vw"
          quality={82}
          className={`lp-kenburns object-cover ${image.uploaded ? "object-center" : "object-[50%_60%]"}`}
        />
      </div>
      {/* Mobil: startsidans skuggning, mörk nertill där texten står. */}
      <div className="lp-hero-shade absolute inset-0 lg:hidden" aria-hidden="true" />
      {/* Bred skärm: bilden tonar in från den mörka vänsterdelen. */}
      <div
        className="absolute inset-0 hidden lg:block"
        aria-hidden="true"
        style={{
          background:
            "linear-gradient(90deg, #14162A 0%, #14162A 42%, rgba(20,22,42,0.72) 49%, rgba(20,22,42,0.28) 59%, rgba(20,22,42,0) 70%), linear-gradient(180deg, rgba(20,22,42,0.5) 0%, rgba(20,22,42,0) 22%, rgba(20,22,42,0) 74%, rgba(20,22,42,0.5) 100%)",
        }}
      />

      <div className="container-edge relative z-10 pb-8 pt-[6.5rem] sm:pb-10 sm:pt-36 md:pb-14 lg:pb-20">
        {activeCampaign() && (
          <div data-campaign-spacer aria-hidden="true" className={CAMPAIGN_BAR_HEIGHT} />
        )}
        <div className="max-w-[46rem] lg:max-w-[40rem] xl:max-w-[44rem]">
          <h1>
            <span className="lp-eyebrow lp-rise text-white/85" style={delay(80)}>
              Värmepumpar i Stockholm · luft-luft, luft-vatten och frånluft
            </span>{" "}
            <span className="lp-h1 lp-headline mt-4 block sm:mt-5" style={delay(160)}>
              <span className="lp-line">
                <span style={delay(160)}>Tre kilowatt värme </span>
              </span>
              <span className="lp-line">
                <span style={delay(250)}>
                  för varje <span className="text-sun">kilowatt el.</span>
                </span>
              </span>
            </span>
          </h1>
          <p className="lp-lede lp-rise mt-4 text-white/85 sm:mt-6" style={delay(280)}>
            Vi installerar luft-luft-, luft-vatten- och frånluftsvärmepumpar. Först räknar vi på husets
            värmebehov, sedan väljer vi pump och ställer in styrningen efter hur ni bor. ROT-avdraget
            dras direkt på fakturan.
          </p>
          <a
            href={reco.url}
            target="_blank"
            rel="noopener noreferrer"
            className="lp-rise mt-5 flex items-center gap-2.5 text-[14.5px] text-white/90 sm:hidden"
            style={delay(340)}
          >
            <Stars decorative className="text-[15px] text-sun" />
            <span>
              <strong className="font-medium text-white">{reco.average} av 5</strong> på Reco ·{" "}
              {reco.count} omdömen
            </span>
          </a>
          <div className="lp-rise mt-5 flex flex-wrap gap-3 sm:mt-8" style={delay(400)}>
            <Link href="/offert?tjanst=vaermepumpar" className="lp-btn-sun">
              Boka kostnadsfritt hembesök <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a href="#vilken" className="lp-btn-glass">
              Vilken passar mitt hus?
            </a>
          </div>

          <aside
            className="lp-slide-left mt-8 rounded-3xl border border-white/25 bg-white/[0.12] p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-lg backdrop-saturate-150 sm:mt-10 sm:p-6"
            style={delay(520)}
            aria-label="Omdömen och villkor i korthet"
          >
            <a
              href={reco.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 max-sm:hidden"
              data-reco-source={reco.live ? "live" : "fallback"}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/reco-badge-2026.svg"
                alt="Rekommenderat företag 2026 på Reco"
                width={56}
                height={56}
                className="h-14 w-14 shrink-0 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105"
              />
              <span>
                <Stars decorative className="text-[17px] text-sun" />
                <span className="mt-1 block text-[16px] text-white/90">
                  <strong className="font-medium text-white">{reco.average} av 5</strong> på Reco,{" "}
                  {reco.count} omdömen
                </span>
              </span>
            </a>
            <dl className="grid grid-cols-2 gap-2.5 sm:mt-5 sm:grid-cols-4">
              {HERO_STATS.map((s, i) => (
                <div
                  key={s.label}
                  className="lp-pop flex flex-col-reverse justify-end rounded-[14px] bg-white/10 px-4 py-3.5 transition-colors duration-300 hover:bg-white/[0.17]"
                  style={delay(700 + i * 90)}
                >
                  <dt className="mt-1 text-[13px] leading-snug text-white/85">{s.label}</dt>
                  <dd className="whitespace-nowrap font-display text-[21px] font-medium leading-tight tracking-[-0.02em]">
                    {s.n}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}

/** Ikon, etikett och guide per typ. */
const TYPE_META: Record<HeatPumpTypeId, { tag: string; icon: ReactNode; guide?: { href: string; label: string } }> = {
  "luft-luft": {
    tag: "Utan vattenburen värme",
    icon: <Wind size={34} strokeWidth={1.6} />,
    guide: { href: "/guider/luft-luftvarmepump", label: "Pris och besparing" },
  },
  "luft-vatten": {
    tag: "Radiatorer eller golvvärme",
    icon: <Droplets size={34} strokeWidth={1.6} />,
    guide: { href: "/guider/monoblock-eller-split-luft-vattenvarmepump", label: "Monoblock eller split?" },
  },
  franluft: {
    tag: "Mekanisk frånluft",
    icon: <Fan size={34} strokeWidth={1.6} />,
    guide: { href: "/guider/franluftsvarmepump", label: "Så fungerar den" },
  },
  berg: { tag: "", icon: null },
};

/** "Tre typer": ett kort per värmepump, i startsidans kortstil. */
export function HeatTypes() {
  return (
    <section className="bg-bone py-14 sm:py-20 md:py-28">
      <div className="container-edge">
        <SectionHead
          eyebrow="Det vi installerar"
          title={
            <>
              Tre typer. <span className="text-indigo">Ditt hus avgör</span> vilken.
            </>
          }
          lede="Det som styr valet mest är om huset har vattenburen värme. Vi kan installera vilket märke som helst, men det viktiga är att flödet, dimensioneringen och styrningen blir rätt."
        />
        <ul className="mt-8 grid gap-5 sm:mt-12 md:mt-16 md:grid-cols-3">
          {OFFERED_HEAT_PUMP_TYPES.map((t) => {
            const meta = TYPE_META[t.id];
            return (
              <li key={t.id} data-reveal data-stagger>
                <article className="group flex h-full flex-col overflow-hidden rounded-[30px] bg-[#FFFDF8] shadow-[0_1px_0_rgba(14,14,12,0.04)] ring-1 ring-ink/[0.06] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-28px_rgba(20,22,42,0.45)]">
                  <div className="lp-night relative flex h-36 items-end justify-between bg-night px-6 pb-5 text-sun sm:h-40">
                    <span className="transition-transform duration-500 group-hover:scale-110">{meta.icon}</span>
                    <span className="rounded-full bg-bone/90 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/75">
                      {meta.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="lp-h3">{t.name}</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-ink/65">{t.how}</p>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-ink/60">
                      <span className="font-medium text-ink/80">Passar: </span>
                      {t.fits}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-ink/10 pt-5 text-[14.5px]">
                      <Attr ok={t.heatsTapWater}>Värmer varmvattnet</Attr>
                      <Attr ok={t.villaeffekten}>Villaeffekten-bidrag</Attr>
                      <Attr ok>ROT-avdrag på arbetet</Attr>
                    </ul>
                    <p className="mt-5 text-[13.5px] leading-relaxed text-ink/55">{t.note}</p>
                    {meta.guide && (
                      <Link
                        href={meta.guide.href}
                        className="mt-auto inline-flex items-center gap-2 pt-6 text-[15.5px] font-medium text-ink transition-colors duration-300 hover:text-indigo"
                      >
                        {meta.guide.label}
                        <ArrowRight size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1.5" />
                      </Link>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Attr({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <li className={`flex items-center gap-2.5 ${ok ? "text-ink/80" : "text-ink/40"}`}>
      {ok ? (
        <Check size={16} className="shrink-0 text-moss" aria-label="Ja" />
      ) : (
        <Minus size={16} className="shrink-0" aria-label="Nej" />
      )}
      {children}
    </li>
  );
}

/** "Vilken passar ditt hus?" – tre frågor och vår bedömning. */
export function HeatChooser() {
  return (
    <section id="vilken" className="scroll-mt-20 bg-sand py-14 sm:py-20 md:py-28">
      <div className="container-edge">
        <SectionHead
          eyebrow="Vilken passar ditt hus?"
          title={
            <>
              Tre frågor. <span className="text-indigo">Sedan vet du</span> vad som är rimligt.
            </>
          }
          lede="Svara på frågorna så pekar vi ut vilken typ som passar ditt hus, och varför. Inget sparas och du behöver inte lämna några uppgifter. Själva valet gör vi tillsammans vid hembesöket."
        />
        <div className="mt-8 sm:mt-12 md:mt-16" data-reveal>
          <HeatPumpGuide />
        </div>
      </div>
    </section>
  );
}

/** ROT och Villaeffekten: förklaring och kalkylator. */
export function HeatSupport() {
  return (
    <section id="bidrag" className="scroll-mt-20 bg-bone py-14 sm:py-20 md:py-28">
      <div className="container-edge">
        <SectionHead
          eyebrow="Avdrag och bidrag 2026"
          title={
            <>
              Så mycket <span className="text-indigo">får du tillbaka.</span>
            </>
          }
          lede="Två stöd som går att kombinera: ROT-avdraget gäller arbetet och dras på fakturan, Villaeffekten gäller materialet och betalas ut efteråt."
        />
        <div className="mt-8 grid gap-5 sm:mt-12 md:mt-16 md:grid-cols-2">
          <Explainer
            icon={<Receipt size={19} />}
            title="ROT-avdrag"
            lead={`30 % av arbetskostnaden, max ${kr(ROT.capPerPerson)} per person och år.`}
            source={{ href: HEATPUMP_SOURCES.rotSchablon, label: "Skatteverket" }}
          >
            Vid fast pris räknar Skatteverket arbetet som 30 % av totalen för luft-luft, luft-vatten
            och frånluft. Avdraget blir alltså runt 9 % av totalpriset, inte 30 %. Vi drar av det
            direkt på fakturan.
          </Explainer>
          <Explainer
            icon={<Landmark size={19} />}
            title="Villaeffekten"
            lead={`30 % av materialkostnaden, max ${kr(VILLAEFFEKTEN.max)} per hus.`}
            source={{ href: HEATPUMP_SOURCES.villaeffekten, label: "Länsstyrelsen" }}
          >
            För hus med värdeår före {VILLAEFFEKTEN.builtBefore} som inte är anslutna till
            fjärrvärme, där ägaren bor stadigvarande. Luft-vatten och frånluft omfattas, luft-luft gör
            det inte. Bidraget beviljas från {kr(VILLAEFFEKTEN.min)} och söks via Boverkets
            e-tjänst.
          </Explainer>
        </div>
        <div className="mt-5 md:mt-6" data-reveal>
          <SupportCalculator />
        </div>
        <p className="mt-8 text-[15px] leading-relaxed text-ink/60" data-reveal>
          Vill du veta mer om bidraget? Läs guiden{" "}
          <Link href="/guider/villaeffekten-bidrag" className="font-medium text-indigo underline-offset-2 hover:underline">
            Vad är Villaeffekten och vem kan söka bidraget 2026?
          </Link>
        </p>
      </div>
    </section>
  );
}

function Explainer({
  icon,
  title,
  lead,
  source,
  children,
}: {
  icon: ReactNode;
  title: string;
  lead: string;
  source: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <div
      data-reveal
      data-stagger
      className="rounded-[30px] bg-[#FFFDF8] p-6 ring-1 ring-ink/[0.06] md:p-8"
    >
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-indigo text-bone">{icon}</span>
        <h3 className="lp-h3">{title}</h3>
      </div>
      <p className="mt-5 font-display text-[1.2rem] font-medium leading-snug tracking-[-0.015em]">{lead}</p>
      <p className="mt-2.5 text-[15px] leading-relaxed text-ink/65">
        {children}{" "}
        <a
          href={source.href}
          target="_blank"
          rel="noopener noreferrer"
          className="whitespace-nowrap text-indigo underline decoration-indigo/40 underline-offset-2 hover:decoration-indigo"
        >
          Källa: {source.label} ↗
        </a>
      </p>
    </div>
  );
}

/** Mörk sektion: värmepump tillsammans med sol och batteri. */
const TOGETHER = [
  {
    icon: <Gauge size={18} />,
    label: "Störst förbrukare",
    title: "Störst vinst med styrning.",
    body: "I ett hus med värmepump är det oftast den som drar mest el. Därför gör smart styrning störst skillnad just här.",
  },
  {
    icon: <Clock size={18} />,
    label: "Spotpris",
    title: "Värme på billiga timmar.",
    body: "Med styrning mot spotpris läggs mer av värmen på dygnets billigaste timmar. Huset och varmvattentanken fungerar som ett värmelager.",
  },
  {
    icon: <Sun size={18} />,
    label: "Solceller",
    title: "Solel till varmvattnet.",
    body: "När solen ger mer än huset gör av med kan överskottet värma varmvattnet i stället för att säljas billigt.",
  },
  {
    icon: <BatteryCharging size={18} />,
    label: "Batteri",
    title: "Batteriet tar topparna.",
    body: "Har ditt nätbolag effektavgift kan ett batteri täcka timmarna då värmepump, spis och laddbox drar samtidigt.",
  },
];

export function HeatTogether() {
  return (
    <section className="lp-night bg-night py-14 text-white sm:py-20 md:py-28">
      <div className="container-edge">
        <SectionHead
          tone="dark"
          eyebrow="Med sol och batteri"
          title={
            <>
              Värmepumpen blir smartare <span className="text-sun">när den inte jobbar ensam.</span>
            </>
          }
          lede="Har du solceller eller funderar på batteri räknar vi på helheten i samma offert, så att värmen hamnar på de timmar då elen är billigast."
        />
        <ul className="mt-8 grid gap-x-8 gap-y-10 sm:mt-12 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {TOGETHER.map((it, i) => (
            <li key={it.label} className="relative pt-6">
              <span
                className="absolute inset-x-0 top-0 block h-px bg-white/25"
                data-reveal="line"
                style={delay(i * 140)}
              />
              <div data-reveal style={delay(120 + i * 140)}>
                <div className="flex items-center gap-2.5 font-mono text-[11.5px] tracking-[0.14em] text-sun">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-sun text-ink">{it.icon}</span>
                  {String(i + 1).padStart(2, "0")} · {it.label}
                </div>
                <h3 className="lp-h3 mt-4 text-[#ECEDF5]">{it.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-white/65">{it.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <NextStep
          tone="dark"
          className="mt-14 md:mt-16"
          note="Hembesöket är kostnadsfritt. Vi tittar på värmesystemet, elen och taket i samma besök."
        />
      </div>
    </section>
  );
}

/** "Så jobbar vi" med värmepumpens fyra steg, i startsidans stegstil. */
export function HeatProcess({ steps }: { steps: { step: string; title: string; body: string }[] }) {
  return (
    <section id="sa-jobbar-vi" className="scroll-mt-20 bg-bone py-14 sm:py-20 md:py-28">
      <div className="container-edge">
        <SectionHead
          eyebrow="Så jobbar vi"
          title={
            <>
              {steps.length === 4 ? "Fyra" : steps.length} steg. <span className="text-indigo">Inga genvägar.</span>
            </>
          }
          lede="Vi räknar fram husets värmebehov innan vi föreslår en pump. Priset på offerten är priset på fakturan, och ROT-avdraget dras direkt."
        />
        <ol className="mt-8 grid sm:mt-12 sm:grid-cols-2 sm:gap-4 md:mt-16 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.step} data-reveal data-stagger className="flex">
              <div
                className={`group relative w-full max-sm:pl-14 sm:overflow-hidden sm:rounded-[20px] sm:bg-[#FFFDF8] sm:p-6 sm:ring-1 sm:ring-ink/[0.07] sm:transition sm:duration-500 sm:hover:-translate-y-1 sm:hover:ring-indigo/30 md:p-7 ${
                  i < steps.length - 1 ? "max-sm:pb-8" : ""
                }`}
              >
                {i < steps.length - 1 && (
                  <span aria-hidden="true" className="lp-step-rail absolute bottom-0 left-[18px] top-11 w-px bg-ink/15 sm:hidden" />
                )}
                <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-indigo to-sun transition-transform duration-500 group-hover:scale-x-100 max-sm:hidden" />
                <span className="font-mono text-[12px] tracking-[0.14em] text-indigo max-sm:absolute max-sm:left-0 max-sm:top-0 max-sm:grid max-sm:h-[38px] max-sm:w-[38px] max-sm:place-items-center max-sm:rounded-full max-sm:bg-[#FFFDF8] max-sm:tracking-normal max-sm:ring-1 max-sm:ring-ink/10">
                  {s.step}
                </span>
                <h3 className="lp-h3 max-sm:pt-1 sm:mt-3">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/65">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <NextStep className="mt-12 md:mt-14" note="Hembesöket är kostnadsfritt och utan förpliktelser." />
      </div>
    </section>
  );
}
