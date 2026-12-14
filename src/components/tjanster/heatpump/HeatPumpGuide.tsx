"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { OFFERED_HEAT_PUMP_TYPES, type HeatPumpTypeId } from "@/lib/heatpump";

/**
 * "Vilken värmepump passar ditt hus?" – tre snabba frågor och en bedömning
 * direkt (inga steg, inget formulär). Bara de typer vi installerar:
 * luft-luft, luft-vatten och frånluft.
 *
 * Logiken är medvetet enkel och försiktig: den pekar ut vilka typer som är
 * tekniskt rimliga för huset – själva valet görs vid hembesöket.
 */
type Heating = "direktel" | "elpanna" | "olja" | "fjarrvarme" | "vp" | "ved";
type YesNo = "ja" | "nej" | "vet-inte";

const HEATING: { id: Heating; label: string }[] = [
  { id: "direktel", label: "Direktverkande el (element)" },
  { id: "elpanna", label: "Elpanna med radiatorer" },
  { id: "olja", label: "Olja eller gas" },
  { id: "ved", label: "Ved eller pellets" },
  { id: "vp", label: "Äldre värmepump" },
  { id: "fjarrvarme", label: "Fjärrvärme" },
];

// Uppvärmningssätt som i princip alltid betyder vattenburet system (eller inget).
const WATERBORNE_BY_HEATING: Partial<Record<Heating, YesNo>> = {
  elpanna: "ja",
  olja: "ja",
  ved: "ja",
  direktel: "nej",
};

type Recommendation = {
  primary: HeatPumpTypeId[];
  also: HeatPumpTypeId[];
  text: string;
};

function recommend(h: Heating | null, water: YesNo | null, vent: YesNo | null): Recommendation | null {
  if (!h) return null;
  if (h === "fjarrvarme") {
    return {
      primary: [],
      also: [],
      text: "Med fjärrvärme avgör din taxa om ett byte lönar sig, så vi räknar på den innan vi rekommenderar något. Tänk på att Villaeffekten inte gäller hus som är anslutna till fjärrvärme.",
    };
  }
  const w = water ?? WATERBORNE_BY_HEATING[h] ?? null;
  if (!w) return null;
  if (w === "nej") {
    return {
      primary: ["luft-luft"],
      also: [],
      text: "Utan vattenburen värme är luft-luft det vanliga sättet att snabbt sänka elräkningen. Vill du även värma varmvattnet med värmepump kan huset byggas om med vattenburen värme, och då öppnas luft-vatten. Vi går igenom båda vägarna på hembesöket.",
    };
  }
  const unsureWater =
    w === "vet-inte"
      ? " Har du vattenfyllda element (radiatorer) eller golvvärme med vatten har du vattenburen värme."
      : "";
  if (vent === "ja") {
    return {
      primary: ["luft-vatten"],
      also: ["franluft"],
      text: `Med vattenburen värme är luft-vatten oftast förstahandsvalet: den värmer hela huset och varmvattnet. Med mekanisk frånluft kan en frånluftsvärmepump också vara ett alternativ, särskilt i mindre hus.${unsureWater}`,
    };
  }
  return {
    primary: ["luft-vatten"],
    also: [],
    text: `Med vattenburen värme är luft-vatten det naturliga valet: den tar över husets värme och värmer även varmvattnet.${
      vent === null ? " Har huset mekanisk frånluft kan även en frånluftsvärmepump vara ett alternativ." : ""
    }${unsureWater}`,
  };
}

export function HeatPumpGuide() {
  const [heating, setHeating] = useState<Heating | null>(null);
  const [water, setWater] = useState<YesNo | null>(null);
  const [vent, setVent] = useState<YesNo | null>(null);

  const impliedWater = heating ? WATERBORNE_BY_HEATING[heating] : undefined;
  const effectiveWater = water ?? impliedWater ?? null;
  const showWater = heating !== null && heating !== "fjarrvarme" && !impliedWater;
  const showVent = heating !== "fjarrvarme" && (effectiveWater === "ja" || effectiveWater === "vet-inte");
  const rec = recommend(heating, water, vent);
  const lit = new Set([...(rec?.primary ?? []), ...(rec?.also ?? [])]);
  const shown = OFFERED_HEAT_PUMP_TYPES.filter((t) => lit.has(t.id));

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 md:gap-6">
      <div className="space-y-8 rounded-[30px] bg-[#FFFDF8] p-6 ring-1 ring-ink/[0.06] md:p-8 lg:col-span-7">
        <Question n={1} label="Hur värms huset i dag?">
          {HEATING.map((o) => (
            <Chip
              key={o.id}
              on={heating === o.id}
              onClick={() => {
                setHeating(o.id);
                setWater(null);
              }}
            >
              {o.label}
            </Chip>
          ))}
        </Question>

        {showWater && (
          <Question n={2} label="Har huset vattenburen värme – radiatorer eller golvvärme med vatten?">
            <YesNoChips value={water} onChange={setWater} />
          </Question>
        )}

        {showVent && (
          <Question
            n={showWater ? 3 : 2}
            label="Har huset mekanisk frånluft – en fläkt som suger ut luft via don i kök och badrum?"
          >
            <YesNoChips value={vent} onChange={setVent} />
          </Question>
        )}
      </div>

      <div
        className="lp-night flex flex-col rounded-[30px] bg-night p-6 text-white md:p-8 lg:col-span-5"
        aria-live="polite"
      >
        <div className="lp-eyebrow text-white/65">Vår bedömning</div>
        {rec ? (
          <>
            {rec.primary.length > 0 && (
              <div className="mt-5 font-display text-[2rem] font-medium leading-[1.1] tracking-[-0.03em] md:text-[2.4rem]">
                {rec.primary
                  .map((id) => OFFERED_HEAT_PUMP_TYPES.find((t) => t.id === id)!.name)
                  .join(" eller ")}
                {rec.also.length > 0 && (
                  <span className="mt-1 block text-[1.1rem] font-normal tracking-[-0.01em] text-white/70 md:text-[1.2rem]">
                    eller{" "}
                    {rec.also
                      .map((id) => OFFERED_HEAT_PUMP_TYPES.find((t) => t.id === id)!.name.toLowerCase())
                      .join(" eller ")}
                  </span>
                )}
              </div>
            )}
            <p className="mt-4 text-[15.5px] leading-relaxed text-white/75">{rec.text}</p>
            {shown.length > 0 && (
              <ul className="mt-5 space-y-2 border-t border-white/15 pt-5 text-[14.5px]">
                {shown.map((t) => (
                  <li key={t.id} className="text-white/80">
                    <span className="font-medium text-white">{t.name}:</span>{" "}
                    <Attr ok={t.heatsTapWater}>varmvatten</Attr>
                    <span className="text-white/35"> · </span>
                    <Attr ok={t.villaeffekten}>Villaeffekten</Attr>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-auto pt-7">
              <Link href="/offert?tjanst=vaermepumpar" className="lp-btn-sun">
                Boka hembesök för värmepump <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </>
        ) : (
          <p className="mt-5 text-[15.5px] leading-relaxed text-white/65">
            Svara på frågorna så pekar vi ut vilken typ som passar ditt hus. Inget sparas och du
            behöver inte lämna några uppgifter.
          </p>
        )}
      </div>
    </div>
  );
}

function Question({ n, label, children }: { n: number; label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex gap-3">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-indigo font-mono text-[12px] text-bone">
          {n}
        </span>
        <div className="text-[16.5px] font-medium leading-snug tracking-[-0.01em] text-ink">{label}</div>
      </div>
      <div className="mt-3.5 flex flex-wrap gap-2 sm:pl-10">{children}</div>
    </div>
  );
}

function YesNoChips({ value, onChange }: { value: YesNo | null; onChange: (v: YesNo) => void }) {
  return (
    <>
      {(["ja", "nej", "vet-inte"] as const).map((v) => (
        <Chip key={v} on={value === v} onClick={() => onChange(v)}>
          {v === "ja" ? "Ja" : v === "nej" ? "Nej" : "Vet inte"}
        </Chip>
      ))}
    </>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`rounded-full border px-4 py-2.5 text-left text-[14.5px] transition duration-300 active:scale-[0.97] ${
        on
          ? "border-indigo bg-indigo text-bone"
          : "border-ink/15 bg-bone text-ink/75 hover:border-ink/40 hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

function Attr({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1 ${ok ? "text-white/85" : "text-white/40"}`}>
      {ok ? (
        <Check size={14} className="shrink-0 text-sun" aria-label="Ja" />
      ) : (
        <Minus size={14} className="shrink-0" aria-label="Nej" />
      )}
      {children}
    </span>
  );
}
