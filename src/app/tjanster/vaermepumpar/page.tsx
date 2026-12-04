import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Phone } from "lucide-react";
import { getService } from "@/lib/services";
import { startImage } from "@/lib/media";
import { getVisibleReviews } from "@/lib/reviews";
import { getRecoStats } from "@/lib/reco-live";
import {
  JsonLd,
  breadcrumbSchema,
  faqPageSchema,
  localBusinessSchema,
  serviceSchema,
} from "@/components/seo/JsonLd";
import { RevealObserver } from "@/components/landing/RevealObserver";
import { RevealBoot } from "@/components/landing/RevealBoot";
import { ReviewWall } from "@/components/landing/ReviewWall";
import { HomeFaq } from "@/components/landing/HomeFaq";
import { BookingCta } from "@/components/landing/BookingCta";
import {
  HeatChooser,
  HeatHero,
  HeatProcess,
  HeatSupport,
  HeatTogether,
  HeatTypes,
} from "@/components/tjanster/heatpump/sections";

/*
 * Värmepumpssidan i startsidans formspråk (components/landing). Den har en
 * egen route, före den generella tjänstemallen i tjanster/[slug], och tar
 * bara upp luft-luft, luft-vatten och frånluft. Texterna i FAQ:n och
 * metadata kommer från lib/services.ts, reglerna från lib/heatpump.ts.
 */

const PATH = "/tjanster/vaermepumpar";

// Reco-betyget hämtas live (lib/reco-live.ts), som på startsidan.
export const revalidate = 3600;

export function generateMetadata() {
  const s = getService("vaermepumpar");
  if (!s) return {};
  return {
    title: `${s.name} i Stockholm`,
    description: s.lede,
    // Dold tjänst: sidan finns kvar men indexeras inte (se lib/services.ts).
    ...(s.hidden ? { robots: { index: false, follow: false } } : {}),
    alternates: { canonical: PATH },
    openGraph: {
      title: `${s.name} – Optimera Energi`,
      description: s.oneLiner,
      url: PATH,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${s.name} – Optimera Energi`,
      description: s.oneLiner,
    },
  };
}

export default async function HeatPumpPage() {
  const s = getService("vaermepumpar");
  if (!s) notFound();
  const reco = await getRecoStats();

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: s.name,
          description: s.lede,
          url: PATH,
          serviceType: s.name,
        })}
      />
      <JsonLd data={faqPageSchema(s.faq)} />
      {/* Service.provider pekar på #localbusiness, som måste finnas på sidan. */}
      <JsonLd data={localBusinessSchema} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Hem", href: "/" },
          { name: s.name, href: PATH },
        ])}
      />
      <RevealObserver />

      <HeatHero reco={reco} image={startImage("varme-hero")} />
      <HeatTypes />
      <HeatChooser />
      <HeatSupport />
      <HeatTogether />
      <HeatProcess steps={s.workflow} />
      {/* Omdömen kureras i /admin/recensioner, källa: företagets Reco-profil. */}
      <ReviewWall reviews={getVisibleReviews()} reco={reco} />
      <HomeFaq
        items={s.faq}
        footer={
          <>
            Fler frågor? Läs våra{" "}
            <Link href="/fragor-och-svar" className="font-medium text-indigo underline-offset-2 hover:underline">
              samlade frågor och svar
            </Link>{" "}
            eller guiderna om{" "}
            <Link href="/guider/luft-luftvarmepump" className="font-medium text-indigo underline-offset-2 hover:underline">
              luft-luftvärmepump
            </Link>{" "}
            och{" "}
            <Link href="/guider/franluftsvarmepump" className="font-medium text-indigo underline-offset-2 hover:underline">
              frånluftsvärmepump
            </Link>
            .
          </>
        }
      />
      <BookingCta reco={reco} image={startImage("boka")} />

      {/* Mobil: diskret yta nere till höger, som på övriga tjänstesidor. */}
      <div
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 md:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <Link
          href="/ring"
          aria-label="Ring oss"
          className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 bg-bone/95 text-ink shadow-lg shadow-ink/15 backdrop-blur"
        >
          <Phone size={16} />
        </Link>
        <Link
          href="/offert-start"
          className="inline-flex items-center gap-1.5 rounded-full bg-indigo/95 px-4 py-2.5 text-[13.5px] font-medium text-bone shadow-lg shadow-ink/20 backdrop-blur"
        >
          Begär offert <ArrowRight size={14} />
        </Link>
      </div>
      <RevealBoot />
    </>
  );
}
