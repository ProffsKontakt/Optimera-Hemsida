/**
 * Guide-hubben på /guider – kunskapsbankens fördjupningar. Här ligger
 * det som inte hör hemma i Solcellsfrågor eller Batteriskolan: värmepump,
 * laddbox, elpris och elområden, stöd och avdrag, pris och återbetalning.
 *
 * Nya guider skrivs i AI-sökformatet (se guide-content.ts): kort svar
 * först, faktaruta, H2:or som frågor, källor. Äldre guider utan källor
 * visas som "Uppdaterad" i stället för "Faktagranskad" tills de gåtts
 * igenom.
 *
 * Status:
 *   "published" – fullskriven, indexeras, ligger i sitemap
 *   "draft"     – placeholder med noindex, exkluderas från sitemap
 *
 * När en draft fylls med innehåll, byt status till "published" och
 * uppdatera updatedAt + sitemap-LAST_MOD.
 */

import type { KbSource } from "./kb-types";
import type { ServiceSlug } from "./services";

export type GuideStatus = "published" | "draft";

export type Guide = {
  slug: string;
  status: GuideStatus;
  /** Gärna frågan som folk söker på. */
  title: string;
  excerpt: string;
  category: "Solceller" | "Batteri" | "Värmepump" | "Laddbox" | "Elpris" | "Ekonomi";
  /** Saknas på de äldsta guiderna – då gäller updatedAt. */
  publishedAt?: string;
  /** Senast uppdaterad eller faktagranskad. */
  updatedAt: string;
  /** Estimerad lästid i minuter. */
  readTimeMin: number;
  /** Sökfraser guiden besvarar – keywords i schemat och underlag för kb-check. */
  searchPhrases?: string[];
  /** Tjänstesidor guiden länkar vidare till. */
  services?: ServiceSlug[];
  /** Källorna guiden bygger på – visas under texten och blir citation i schemat. */
  sources?: KbSource[];
  /** Egen hjältebild (annars kategorins foto eller en uppladdad bild). */
  heroImage?: { src: string; alt: string; wide?: boolean };
};

export const GUIDES: Guide[] = [
  {
    slug: "nya-regler-varmepumpar-2027",
    status: "published",
    title: "Vilka nya regler gäller för värmepumpar 2027?",
    excerpt:
      "Från 1 januari 2027 får nya luft-vattenvärmepumpar upp till 12 kW inte ha köldmedier med GWP 150 eller mer. Så påverkas luft-vatten, luft-luft och din befintliga pump.",
    category: "Värmepump",
    publishedAt: "2026-12-28",
    updatedAt: "2026-12-28",
    readTimeMin: 6,
    searchPhrases: [
      "nya regler värmepumpar 2027",
      "nya regler värmepump 2027",
      "nya regler luftvärmepump",
      "r32 förbud",
      "nytt köldmedium värmepump",
      "luft vatten värmepump propan",
    ],
    services: ["vaermepumpar"],
    sources: [
      {
        title: "Förordning (EU) 2024/573 om fluorerade växthusgaser – bilaga IV, förbud mot utsläppande på marknaden",
        publisher: "Europeiska unionen",
        url: "https://eur-lex.europa.eu/eli/reg/2024/573/oj/swe",
      },
      {
        title: "Kort om reglerna om växthusgaser",
        publisher: "Kemikalieinspektionen",
        url: "https://www.kemi.se/lagar-och-regler/lagstiftningar-inom-kemikalieomradet/eu-gemensam-lagstiftning/fluorerade-vaxthusgaser/kort-om-reglerna-om-vaxthusgaser",
      },
      {
        title: "Begrepp och definitioner – fluorerade växthusgaser",
        publisher: "Naturvårdsverket",
        url: "https://www.naturvardsverket.se/vagledning-och-stod/kemikalier/fluorerade-vaxthusgaser/begrepp-och-definitioner/",
      },
    ],
  },
  {
    slug: "luft-vattenvarmepump-vinter",
    status: "published",
    title: "Hur kallt klarar en luft-vattenvärmepump – och fungerar den på vintern?",
    excerpt: "En luft-vattenvärmepump värmer även vid minusgrader, men effekten sjunker när det blir riktigt kallt. Så klarar den vintern, och därför behövs elpatronen ibland.",
    category: "Värmepump",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
    readTimeMin: 5,
    searchPhrases: [
      "luft vatten värmepump vinter",
      "luft vatten värmepump vintertid",
      "hur kallt klarar en luftvärmepump",
      "luftvärmepump minusgrader",
      "luft vattenvärmepump kallt klimat",
    ],
    services: [
      "vaermepumpar",
    ],
    sources: [
      {
        title: "Välj rätt värmepump (Husguiden, uppdaterad 19 oktober 2026)",
        publisher: "Energimyndigheten",
        url: "https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/se-over-husets-uppvarmningssystem/valj-ratt-varmepump/",
      },
      {
        title: "Värmepumpar – en guide från energi- och klimatrådgivningen (ET 2025:05)",
        publisher: "Energi- och klimatrådgivningen",
        url: "https://energiochklimatradgivningen.se/download/18.5e9a579b195c021e865e6618/1742900645694/V%C3%A4rmepumpar_en%20guide%20fr%C3%A5n%20energi-%20och%20klimatr%C3%A5dgivningen%202025.pdf.pdf",
      },
      {
        title: "Installation av luft-vattenvärmepump eller luft-luftvärmepump (Energiguiden)",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/energiguiden/energirenovera-smahus/5.valja_atgarder/luftvarmepump/",
      },
      {
        title: "Faktablad – olika typer av värmepumpar (2022, för kommunernas energi- och klimatrådgivare)",
        publisher: "Kramfors kommun",
        url: "https://kramfors.se/download/18.14dbdabf188ba20c9756dcba/1688986585472/Infoblad%20typer%20av%20v%C3%A4rmepumpar.pdf",
      },
    ],
  },
  {
    slug: "varmepump-vattenburen-varme",
    status: "published",
    title: "Vilken värmepump passar vattenburen värme – och fungerar den med golvvärme?",
    excerpt: "Berg-, jord-, luft-vatten- och frånluftsvärmepumpar värmer radiatorer, golvvärme och varmvatten. Så väljer du, och därför blir pumpen effektivare med golvvärme.",
    category: "Värmepump",
    publishedAt: "2026-11-23",
    updatedAt: "2026-11-23",
    readTimeMin: 6,
    searchPhrases: [
      "värmepump vatten",
      "värmepump vattenburen värme",
      "värmepump vattenburen golvvärme",
      "värmepump vattenburen",
      "värmepump vattentank",
    ],
    services: [
      "vaermepumpar",
    ],
    sources: [
      {
        title: "Välj rätt värmepump (Husguiden, uppdaterad 19 oktober 2026)",
        publisher: "Energimyndigheten",
        url: "https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/se-over-husets-uppvarmningssystem/valj-ratt-varmepump/",
      },
      {
        title: "Tips till dig som ska byta till vattenburet värmesystem (ET 2023:11)",
        publisher: "Energimyndigheten",
        url: "https://energimyndigheten.a-w2m.se/System/TemplateView.aspx?p=Arkitektkopia&id=67478ad19c764c2097e2453e53149d3d&q=2023%3A11&lstqty=1",
      },
      {
        title: "Värmepumpar – en guide från energi- och klimatrådgivningen (ET 2025:05)",
        publisher: "Energi- och klimatrådgivningen",
        url: "https://energiochklimatradgivningen.se/download/18.5e9a579b195c021e865e6618/1742900645694/V%C3%A4rmepumpar_en%20guide%20fr%C3%A5n%20energi-%20och%20klimatr%C3%A5dgivningen%202025.pdf.pdf",
      },
      {
        title: "Installation av berg-, sjö- och jordvärmepumpar med smart styrning (Energiguiden)",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/energiguiden/energirenovera-smahus/5.valja_atgarder/berg--sjo--och-jordvarme/",
      },
      {
        title: "Möjliga åtgärder vid ansökan om bidrag för energieffektivisering i småhus",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/mojliga-energieffektiviseringsatgarder/",
      },
      {
        title: "Förordning (2023:402) om bidrag för energieffektivisering i småhus",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-2023402-om-bidrag-for_sfs-2023-402/",
      },
    ],
  },
  {
    slug: "byta-bergvarmepump",
    status: "published",
    title: "När ska man byta bergvärmepump – och kan man behålla borrhålet?",
    excerpt: "Så vet du när bergvärmepumpen behöver bytas, när det gamla borrhålet räcker och vad du får i rotavdrag och Villaeffekten för en ny pump 2026.",
    category: "Värmepump",
    publishedAt: "2026-11-23",
    updatedAt: "2026-11-23",
    readTimeMin: 6,
    searchPhrases: [
      "byta bergvärmepump",
      "byta värmepump bergvärme",
      "bergvärmepump livslängd",
      "värmepump bergvärme livslängd",
      "villaeffekten byta bergvärmepump",
    ],
    services: [
      "vaermepumpar",
    ],
    sources: [
      {
        title: "Installation av berg-, sjö- och jordvärmepumpar med smart styrning (Energiguiden)",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/energiguiden/energirenovera-smahus/5.valja_atgarder/berg--sjo--och-jordvarme/",
      },
      {
        title: "Värmepumpar – en guide från energi- och klimatrådgivningen (ET 2025:05)",
        publisher: "Energi- och klimatrådgivningen",
        url: "https://energiochklimatradgivningen.se/download/18.5e9a579b195c021e865e6618/1742900645694/V%C3%A4rmepumpar_en%20guide%20fr%C3%A5n%20energi-%20och%20klimatr%C3%A5dgivningen%202025.pdf.pdf",
      },
      {
        title: "Välj rätt värmepump (Husguiden, uppdaterad 19 oktober 2026)",
        publisher: "Energimyndigheten",
        url: "https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/se-over-husets-uppvarmningssystem/valj-ratt-varmepump/",
      },
      {
        title: "Ger arbetet rätt till rotavdrag?",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/rotochrut/gerarbetetratttillrotavdrag.4.5c1163881590be297b5173bf.html",
      },
      {
        title: "Förordning (2023:402) om bidrag för energieffektivisering i småhus",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-2023402-om-bidrag-for_sfs-2023-402/",
      },
      {
        title: "Bidrag för energieffektivisering i småhus",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/",
      },
      {
        title: "Möjliga åtgärder vid ansökan om bidrag för energieffektivisering i småhus",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/mojliga-energieffektiviseringsatgarder/",
      },
      {
        title: "Förordning (1998:899) om miljöfarlig verksamhet och hälsoskydd, 17 §",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-1998899-om-miljofarlig-verksamhet-och_sfs-1998-899/",
      },
    ],
  },
  {
    slug: "varmvattenberedare-med-inbyggd-varmepump",
    status: "published",
    title: "Vad är en varmvattenberedare med inbyggd värmepump – och ger den bidrag?",
    excerpt: "En värmepumpsberedare värmer varmvattnet med värme ur luften och drar mindre el än en vanlig elberedare. Så fungerar den och så får du Villaeffekten 2026.",
    category: "Värmepump",
    publishedAt: "2026-11-16",
    updatedAt: "2026-11-16",
    readTimeMin: 5,
    searchPhrases: [
      "varmvattenberedare med inbyggd värmepump",
      "installation av en styrbar varmvattenberedare med inbyggd värmepump",
      "värmepumpsberedare",
      "värmepumpsberedare bidrag",
      "varmvattenberedare med värmepump",
    ],
    services: [
      "vaermepumpar",
    ],
    sources: [
      {
        title: "Möjliga åtgärder vid ansökan om bidrag för energieffektivisering i småhus",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/mojliga-energieffektiviseringsatgarder/",
      },
      {
        title: "Bidrag för energieffektivisering i småhus",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/",
      },
      {
        title: "Husguiden: För dig med direktverkande el",
        publisher: "Energimyndigheten",
        url: "https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/se-over-husets-uppvarmningssystem/for-dig-med-direktverkande-el/",
      },
      {
        title: "Husguiden: Varmvatten",
        publisher: "Energimyndigheten",
        url: "https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/minska-behovet-av-varme-och-varmvatten/varmvatten/",
      },
      {
        title: "Ger arbetet rätt till rotavdrag?",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/rotochrut/gerarbetetratttillrotavdrag.4.5c1163881590be297b5173bf.html",
      },
    ],
  },
  {
    slug: "monoblock-eller-split-luft-vattenvarmepump",
    status: "published",
    title: "Monoblock eller split – vilken luft-vattenvärmepump ska man välja?",
    excerpt: "Skillnaden mellan monoblock och split: var köldmediet sitter, vem som får installera, köldmediereglerna från 2027 och vad du ska tänka på för ditt hus.",
    category: "Värmepump",
    publishedAt: "2026-11-16",
    updatedAt: "2026-11-16",
    readTimeMin: 6,
    searchPhrases: [
      "monoblock eller split",
      "monoblock eller split värmepump",
      "monoblock värmepump",
      "luft-vattenvärmepump monoblock",
      "split luft vatten värmepump",
    ],
    services: [
      "vaermepumpar",
    ],
    sources: [
      {
        title: "Privatpersoner måste anlita certifierad personal för installation av värmepump",
        publisher: "Naturvårdsverket",
        url: "https://www.naturvardsverket.se/vagledning-och-stod/kemikalier/fluorerade-vaxthusgaser/privatpersoner-maste-anlita-certifierad-personal-for-installation-av-varmepump/",
      },
      {
        title: "Förordning (EU) 2024/573 om fluorerade växthusgaser, bilaga I och IV",
        publisher: "EUR-Lex",
        url: "https://eur-lex.europa.eu/legal-content/SV/TXT/?uri=CELEX:32024R0573",
      },
      {
        title: "Luft/vattenvärmepump",
        publisher: "Energi- och klimatrådgivningen",
        url: "https://energiochklimatradgivningen.se/hushall/uppvarmning/olikavarmesystem/varmepumpar/luftvattenvarmepump.858.html",
      },
      {
        title: "Värmepumpar – en guide från energi- och klimatrådgivningen (ET 2025:05)",
        publisher: "Energimyndigheten",
        url: "https://energiochklimatradgivningen.se/download/18.5e9a579b195c021e865e6618/1742900645694/V%C3%A4rmepumpar_en%20guide%20fr%C3%A5n%20energi-%20och%20klimatr%C3%A5dgivningen%202025.pdf.pdf",
      },
      {
        title: "Vad får jag göra själv med el?",
        publisher: "Elsäkerhetsverket",
        url: "https://elsakerhetsverket.se/privatpersoner/detta-far-du-gora-sjalv-med-el/vad-far-jag-gora-sjalv-med-el",
      },
      {
        title: "Ger arbetet rätt till rotavdrag? (schablon vid installation av värmesystem)",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/rotochrut/gerarbetetratttillrotavdrag.4.5c1163881590be297b5173bf.html",
      },
      {
        title: "Möjliga åtgärder vid ansökan om bidrag för energieffektivisering i småhus",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/mojliga-energieffektiviseringsatgarder/",
      },
      {
        title: "Monoblock luft/vattenvärmepump (teknisk beskrivning)",
        publisher: "Viessmann",
        url: "https://www.viessmann.se/sv/information/teknik-och-system/monoblock-luft-vattenvarmepump.html",
      },
    ],
  },
  {
    slug: "vad-ar-bergvarme",
    status: "published",
    title: "Vad är bergvärme och hur fungerar det?",
    excerpt: "Bergvärme hämtar värme ur ett borrhål i berget. Så fungerar bergvärmepumpen, hur mycket värme den ger per kWh el och vad den kräver av huset.",
    category: "Värmepump",
    publishedAt: "2026-11-09",
    updatedAt: "2026-11-09",
    readTimeMin: 6,
    searchPhrases: [
      "vad är bergvärme",
      "vad är en bergvärmepump",
      "hur fungerar bergvärme",
      "hur fungerar ett bergvärmesystem",
      "vad är köldmedium i en bergvärmepump",
    ],
    services: [
      "vaermepumpar",
    ],
    sources: [
      {
        title: "Berg-, jord- eller sjövärmepump",
        publisher: "Energi- och klimatrådgivningen",
        url: "https://energiochklimatradgivningen.se/hushall/uppvarmning/olikavarmesystem/varmepumpar/bergjordellersjovarmepump.845.html",
      },
      {
        title: "Värmepumpar – en guide från energi- och klimatrådgivningen (ET 2025:05)",
        publisher: "Energimyndigheten",
        url: "https://energiochklimatradgivningen.se/download/18.5e9a579b195c021e865e6618/1742900645694/V%C3%A4rmepumpar_en%20guide%20fr%C3%A5n%20energi-%20och%20klimatr%C3%A5dgivningen%202025.pdf.pdf",
      },
      {
        title: "Installation av berg-, sjö- och jordvärmepumpar med smart styrning (Energiguiden)",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/energiguiden/energirenovera-smahus/5.valja_atgarder/berg--sjo--och-jordvarme/",
      },
      {
        title: "Ger arbetet rätt till rotavdrag? (schablon vid installation av värmesystem)",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/rotochrut/gerarbetetratttillrotavdrag.4.5c1163881590be297b5173bf.html",
      },
      {
        title: "Privatpersoner måste anlita certifierad personal för installation av värmepump",
        publisher: "Naturvårdsverket",
        url: "https://www.naturvardsverket.se/vagledning-och-stod/kemikalier/fluorerade-vaxthusgaser/privatpersoner-maste-anlita-certifierad-personal-for-installation-av-varmepump/",
      },
      {
        title: "Frågor och svar (energibrunnar)",
        publisher: "SGU",
        url: "https://www.sgu.se/om-sgu/fragor-och-svar/",
      },
    ],
  },
  {
    slug: "varmepump-service",
    status: "published",
    title: "Hur ofta behöver en värmepump service – och vad ingår?",
    excerpt: "En värmepump bör servas vart eller vartannat år, helst före eldningssäsongen. Vad som ingår, vad du gör själv, läckagekontroll och varför service inte ger rotavdrag.",
    category: "Värmepump",
    publishedAt: "2026-11-09",
    updatedAt: "2026-11-09",
    readTimeMin: 6,
    searchPhrases: [
      "värmepump service",
      "värmepump service hur ofta",
      "behöver man serva värmepump",
      "serva värmepump själv",
      "service värmepump rotavdrag",
      "läckagekontroll värmepump",
    ],
    services: [
      "vaermepumpar",
    ],
    sources: [
      {
        title: "Värmepumpar – en guide från energi- och klimatrådgivningen (ET 2025:05)",
        publisher: "Energimyndigheten",
        url: "https://energiochklimatradgivningen.se/download/18.5e9a579b195c021e865e6618/1742900645694/V%C3%A4rmepumpar_en%20guide%20fr%C3%A5n%20energi-%20och%20klimatr%C3%A5dgivningen%202025.pdf.pdf",
      },
      {
        title: "Privatpersoner måste anlita certifierad personal för installation av värmepump",
        publisher: "Naturvårdsverket",
        url: "https://www.naturvardsverket.se/vagledning-och-stod/kemikalier/fluorerade-vaxthusgaser/privatpersoner-maste-anlita-certifierad-personal-for-installation-av-varmepump/",
      },
      {
        title: "Läckagekontroll (fluorerade växthusgaser)",
        publisher: "Naturvårdsverket",
        url: "https://www.naturvardsverket.se/vagledning-och-stod/kemikalier/fluorerade-vaxthusgaser/lackagekontroll/",
      },
      {
        title: "Ger arbetet rätt till rotavdrag?",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/rotochrut/gerarbetetratttillrotavdrag.4.5c1163881590be297b5173bf.html",
      },
      {
        title: "Installation av berg-, sjö- och jordvärmepumpar med smart styrning (Energiguiden)",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/energiguiden/energirenovera-smahus/5.valja_atgarder/berg--sjo--och-jordvarme/",
      },
      {
        title: "Behöver jag serva värmepumpen?",
        publisher: "NIBE",
        url: "https://www.nibe.eu/sv-se/support/vanliga-fragor/faq-items/behover-jag-serva-varmepumpen",
      },
    ],
  },
  {
    slug: "sigenergy-sigenstor-granskning",
    status: "published",
    heroImage: {
      wide: true,
      src: "/kb/guider-sigenergy-sigenstor-granskning-v3.webp",
      alt: "Tre installerade hembatterier: Sigenergy SigenStor 27 kWh med Energy Controller mot mörk träpanel, Fox ESS CQ7 35 kWh mot putsad fasad och Eway 30,72 kWh med Solinteg hybridväxelriktare i ett garage",
    },
    title: "Kungen utan krona? Så står sig Sigenergy SigenStor mot ett öppet batterisystem",
    excerpt:
      "Recension av Sigenergy SigenStor: optimerare i varje modul, ingen publicerad verkningsgrad, AI-löften utan oberoende belägg och låst system – mot ett öppet system.",
    category: "Batteri",
    publishedAt: "2026-10-31",
    updatedAt: "2026-10-31",
    readTimeMin: 11,
    searchPhrases: [
      "Sigenergy SigenStor nackdelar",
      "är Sigenergy bra",
      "Sigenergy SigenStor recension",
      "Sigenergy eller Eway",
      "Sigenergy pris Sverige",
      "Sigenergy återkallelse",
      "Sigenergy AI besparing",
    ],
    services: ["batterier"],
    sources: [
      { title: "SIGEN Brochure (AU)", publisher: "Sigenergy", url: "https://www.superiorsolar.com.au/wp-content/uploads/2025/08/SIGEN-Brochure-AU.pdf" },
      { title: "Datenblatt Sigen Energy Controller 5.0–30.0 kW TP", publisher: "Sigenergy", url: "https://cdn.tepto.de/media/3b/7b/f2/1737749687/Datenblatt_Sigen%20Energy%20Controller.pdf" },
      { title: "SigenStor BAT 6.0/10.0 – datablad", publisher: "Sigenergy", url: "https://b2b.aprilice.com/se_sv/mpattachment/file/download/id/916/" },
      { title: "Factory Limited Warranty for SigenStor (Europa)", publisher: "Sigenergy", url: "https://portal.segen.co.uk/reseller/docs/Sigenergy%20Sigenstor.pdf" },
      { title: "Sigenergy wants to conquer the commercial photovoltaic storage market with artificial intelligence", publisher: "pv magazine (2024-08-07)", url: "https://www.pv-magazine.com/2024/08/07/sigenergy-wants-to-conquer-the-commercial-photovoltaic-storage-market-with-artificial-intelligence/" },
      { title: "The power of AI in optimizing energy bills: a case study of a UK household", publisher: "Sigenergy via PV Tech (2024-12-08)", url: "https://www.pv-tech.org/industry-updates/the-power-of-ai-in-optimizing-energy-bills-a-case-study-of-a-uk-household/" },
      { title: "Sigenergy SigenStor Binding", publisher: "openHAB community", url: "https://community.openhab.org/t/sigenergy-sigenstor-binding/170324" },
      { title: "Sigenergy-Local-Modbus", publisher: "GitHub (TypQxQ)", url: "https://github.com/TypQxQ/Sigenergy-Local-Modbus" },
      { title: "Sigenergy Energy Controllers – voluntary recall notice", publisher: "Clean Energy Council (Australien)", url: "https://cleanenergycouncil.org.au/getmedia/5184a1e4-1492-4303-85ef-8be3034ce1dc/sigenergy-energy-controllers-voluntary-recall-cec-approved-models.pdf" },
      { title: "Recall issued: Sigenergy single phase 8/10/12 kW Energy Controllers", publisher: "Clean Energy Regulator (Australien, 2025-11-20)", url: "https://cer.gov.au/news-and-media/news/2025/november/recall-issued-sigenergy-single-phase-81012-kw-energy-controllers" },
      { title: "Sigenergy points to installation practices for product recall", publisher: "pv magazine Australia (2025-11-24)", url: "https://www.pv-magazine-australia.com/2025/11/24/sigenergy-points-to-installation-practices-for-product-recall/" },
      { title: "ACCC publishes Sigenergy recall notice", publisher: "SolarQuotes (2025-11-20)", url: "https://www.solarquotes.com.au/blog/accc-issues-sigenergy-recall-over-safety-concerns/" },
      { title: "Batteri i Norrland lönsamt efter 7 år när 60-öringen avskaffas", publisher: "Elinstallatören (2025-12-15)", url: "https://elinstallatoren.se/2025/12/batteri-i-norrland-lonsamt-efter-7-ar-nar-60-oringen-avskaffas" },
      { title: "Åtta steg till en klockren solcellsinstallation", publisher: "Elinstallatören (2024-10-07)", url: "https://elinstallatoren.se/2024/10/atta-steg-till-en-klockren-solcellsinstallation" },
      { title: "Optimerad energilagring med inbyggd AI", publisher: "Sonepar Sverige (2025-07-11)", url: "https://www.mynewsdesk.com/se/sonepar/news/optimerad-energilagring-med-inbyggd-ai-499235" },
      { title: "Sigenergy SigenStor batteri", publisher: "Järfälla Energi", url: "https://www.jarfallaenergi.se/product-page/sigenergy-sigenstor-batteri-stockholm" },
      { title: "Sigenergy batterilagring", publisher: "Gosol Energi", url: "https://gosol.se/batterier/sigenergy-batteri/" },
      { title: "Stromspeicher-Inspektion 2025", publisher: "HTW Berlin", url: "https://solar.htw-berlin.de/wp-content/uploads/HTW-Stromspeicher-Inspektion-2025.pdf" },
      { title: "Stromspeicher-Inspektion 2026", publisher: "HTW Berlin / aquu", url: "https://solar.htw-berlin.de/wp-content/uploads/HTW-aquu-Stromspeicher-Inspektion-2026.pdf" },
      { title: "UNIV7600(HP) – installations- och användarmanual B4", publisher: "Eway Energy Technology (Wuhan)", url: "https://api.energygroup.se/wp-content/uploads/2026/02/Eway-UNIV7600HP-Installations-Anvandarmanual.pdf" },
      { title: "UNIV7600 (H) – produktblad", publisher: "Eway Energy", url: "https://optimeraenergi.se/produktblad/eway-univ7600.pdf" },
      { title: "MHT-4–12K-25 – datasheet", publisher: "Solinteg", url: "https://solarshop.baywa-re.lv/en/documents/solinteg-inverters-mht-12k-25-mht-12k-25-0/380/729.pdf" },
      { title: "Compatibility List of Battery for Solinteg Hybrid Inverter v2.03 (2025-07-22)", publisher: "Solinteg", url: "https://www.memodo.cz/mwdownloads/d8c896b4dffe5b50bcbf6c60b78c4641" },
      { title: "S6-EH3P(5-10)K2-H Compatible Battery List V1.6 (2025-06)", publisher: "Solis (Ginlong)", url: "https://res.cloudinary.com/gpceurope/image/upload/v1751614148/nuf9u3zvbjhfwiv4wvkn.pdf" },
      { title: "KeepAI – AI-styrning för ditt hembatteri", publisher: "El Plus Plus AB", url: "https://keepai.se/" },
    ],
  },
  {
    slug: "franluftsvarmepump",
    status: "published",
    title: "Hur fungerar en frånluftsvärmepump, och vad kostar den?",
    excerpt: "En frånluftsvärmepump kostar cirka 80 000–140 000 kr installerad (2023). Så fungerar den, nackdelarna, jämförelsen med bergvärme och FTX och vad som gäller vid byte.",
    category: "Värmepump",
    publishedAt: "2026-10-26",
    updatedAt: "2026-10-26",
    readTimeMin: 7,
    searchPhrases: [
      "frånluftsvärmepump pris",
      "frånluftsvärmepump hur fungerar",
      "frånluftsvärmepump nackdelar",
      "frånluftsvärmepump eller bergvärme",
      "frånluftsvärmepump eller ftx",
      "byta frånluftsvärmepump",
    ],
    services: [
      "vaermepumpar",
    ],
    sources: [
      {
        title: "Frånluftsvärmepump",
        publisher: "Energi- och klimatrådgivningen",
        url: "https://energiochklimatradgivningen.se/hushall/uppvarmning/olikavarmesystem/varmepumpar/franluftsvarmepump.856.html",
      },
      {
        title: "Välj rätt värmepump (Husguiden)",
        publisher: "Energimyndigheten",
        url: "https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/se-over-husets-uppvarmningssystem/valj-ratt-varmepump/",
      },
      {
        title: "Värmepumpar – en guide från energi- och klimatrådgivningen (ET 2025:05)",
        publisher: "Energimyndigheten",
        url: "https://energiochklimatradgivningen.se/download/18.5e9a579b195c021e865e6618/1742900645694/V%C3%A4rmepumpar_en%20guide%20fr%C3%A5n%20energi-%20och%20klimatr%C3%A5dgivningen%202025.pdf.pdf",
      },
      {
        title: "Berg-, jord-, eller sjövärmepump",
        publisher: "Energi- och klimatrådgivningen",
        url: "https://energiochklimatradgivningen.se/hushall/uppvarmning/olikavarmesystem/varmepumpar/bergjordellersjovarmepump.845.html",
      },
      {
        title: "Luftvärmepump – Energiguiden (frånluftsventilation och FTX)",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/energiguiden/energirenovera-smahus/5.valja_atgarder/luftvarmepump/",
      },
      {
        title: "Bidrag för energieffektivisering i småhus",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/",
      },
      {
        title: "Möjliga åtgärder vid ansökan om bidrag för energieffektivisering i småhus",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/mojliga-energieffektiviseringsatgarder/",
      },
      {
        title: "Ger arbetet rätt till rotavdrag? (schablon för arbetskostnad vid installation av värmepump)",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/rotochrut/gerarbetetratttillrotavdrag.4.5c1163881590be297b5173bf.html",
      },
    ],
  },
  {
    slug: "borra-bergvarme",
    status: "published",
    title: "Hur djupt borrar man för bergvärme – och vad kostar borrningen?",
    excerpt: "Ett borrhål för bergvärme är vanligen 100–300 meter djupt enligt SGU. Så påverkar jorddjup och foderrör priset – plus anmälan, avstånd och kartan 2026.",
    category: "Värmepump",
    publishedAt: "2026-10-19",
    updatedAt: "2026-11-23",
    readTimeMin: 8,
    searchPhrases: [
      "borra bergvärme",
      "borrhål bergvärme",
      "borra bergvärme pris",
      "borra bergvärme hur djupt",
      "bergvärme hur djupt ska man borra",
      "borra bergvärme karta",
      "borra bergvärme tillstånd",
      "bergvärme borrhål avstånd tomtgräns",
      "vad är foderrör bergvärme",
      "installera bergvärme",
    ],
    services: [
      "vaermepumpar",
    ],
    sources: [
      {
        title: "Geologisk information för geoenergianläggningar – en översikt (SGU-rapport 2016:16)",
        publisher: "Sveriges geologiska undersökning (SGU)",
        url: "https://resource.sgu.se/produkter/sgurapp/s1616-rapport.pdf",
      },
      {
        title: "Frågor och svar: energibrunnar, jorddjup och brunnsprotokoll",
        publisher: "Sveriges geologiska undersökning (SGU)",
        url: "https://www.sgu.se/om-sgu/fragor-och-svar/",
      },
      {
        title: "Databasen Brunnar (Brunnsarkivet) och kartvisaren Brunnar",
        publisher: "Sveriges geologiska undersökning (SGU)",
        url: "https://www.sgu.se/grundvatten/brunnar-och-dricksvatten/brunnsarkivet/",
      },
      {
        title: "Berg-, jord-, eller sjövärmepump",
        publisher: "Energi- och klimatrådgivningen",
        url: "https://energiochklimatradgivningen.se/hushall/uppvarmning/olikavarmesystem/varmepumpar/bergjordellersjovarmepump.845.html",
      },
      {
        title: "Checklista: Offertstöd värmepump",
        publisher: "Energi- och klimatrådgivningen",
        url: "https://energiochklimatradgivningen.se/download/18.3d15037219348d535c85119/1732099076428/Checklista%20offertstod%20varmepumpar.pdf",
      },
      {
        title: "Värmepumpar – en guide från energi- och klimatrådgivningen (ET 2025:05)",
        publisher: "Energimyndigheten",
        url: "https://energiochklimatradgivningen.se/download/18.5e9a579b195c021e865e6618/1742900645694/V%C3%A4rmepumpar_en%20guide%20fr%C3%A5n%20energi-%20och%20klimatr%C3%A5dgivningen%202025.pdf.pdf",
      },
      {
        title: "Förordning (1998:899) om miljöfarlig verksamhet och hälsoskydd, 17 och 19 §§",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-1998899-om-miljofarlig-verksamhet-och_sfs-1998-899/",
      },
      {
        title: "Förordning (2012:259) om miljösanktionsavgifter, 3 kap. 2 §",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-2012259-om-miljosanktionsavgifter_sfs-2012-259/",
      },
      {
        title: "Ger arbetet rätt till rotavdrag? (schablon vid borrning och installation av värmesystem)",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/rotochrut/gerarbetetratttillrotavdrag.4.5c1163881590be297b5173bf.html",
      },
      {
        title: "Bidrag för energieffektivisering i småhus",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/",
      },
      {
        title: "Informationsblad: Bergvärmepump (reviderat 2024-03-18)",
        publisher: "Solna stad",
        url: "https://www.solna.se/download/18.93f508818e5a765bd5632c/1711100375272/Infoblad%20bergv%C3%A4rmepump%20(Rev%20240318).pdf",
      },
      {
        title: "Faktablad nr 26: Bergvärme (mars 2022)",
        publisher: "Härnösands kommun",
        url: "https://harnosand.se/download/18.4fcf6f0616a83e7042ee9d47/1710842509144/Faktablad%20om%20bergv%C3%A4rme.pdf",
      },
    ],
  },
  {
    slug: "jordvarme-eller-bergvarme",
    status: "published",
    title: "Jordvärme eller bergvärme – vad är skillnaden och vilket passar?",
    excerpt: "Jordvärme är i regel 20 000–30 000 kr billigare än bergvärme men kräver en stor tomt. Så skiljer de sig i djup, nackdelar, kyla och bidrag 2026.",
    category: "Värmepump",
    publishedAt: "2026-10-19",
    updatedAt: "2026-11-16",
    readTimeMin: 7,
    searchPhrases: [
      "jordvärme eller bergvärme",
      "bergvärme eller jordvärme",
      "jordvärme vs bergvärme",
      "jordvärme vs bergvärme kostnad",
      "jordvärmepump vs bergvärmepump",
      "jordvärme pris",
      "jordvärme hur djupt",
      "jordvärme slang",
      "jordvärme nackdelar",
      "frikyla bergvärme",
    ],
    services: [
      "vaermepumpar",
    ],
    sources: [
      {
        title: "Berg-, jord-, eller sjövärmepump",
        publisher: "Energi- och klimatrådgivningen",
        url: "https://energiochklimatradgivningen.se/hushall/uppvarmning/olikavarmesystem/varmepumpar/bergjordellersjovarmepump.845.html",
      },
      {
        title: "Geologisk information för geoenergianläggningar – en översikt (SGU-rapport 2016:16)",
        publisher: "Sveriges geologiska undersökning (SGU)",
        url: "https://resource.sgu.se/produkter/sgurapp/s1616-rapport.pdf",
      },
      {
        title: "Värmepumpar – en guide från energi- och klimatrådgivningen (ET 2025:05)",
        publisher: "Energimyndigheten",
        url: "https://energiochklimatradgivningen.se/download/18.5e9a579b195c021e865e6618/1742900645694/V%C3%A4rmepumpar_en%20guide%20fr%C3%A5n%20energi-%20och%20klimatr%C3%A5dgivningen%202025.pdf.pdf",
      },
      {
        title: "Berg-, sjö- och jordvärmepump (Energiguiden)",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/energiguiden/energirenovera-smahus/5.valja_atgarder/berg--sjo--och-jordvarme/",
      },
      {
        title: "Bidrag för energieffektivisering i småhus",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/",
      },
      {
        title: "Möjliga åtgärder vid ansökan om bidrag för energieffektivisering i småhus",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/mojliga-energieffektiviseringsatgarder/",
      },
      {
        title: "Förordning (1998:899) om miljöfarlig verksamhet och hälsoskydd, 17 §",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-1998899-om-miljofarlig-verksamhet-och_sfs-1998-899/",
      },
      {
        title: "Ger arbetet rätt till rotavdrag? (markarbete och schablon vid installation av värmesystem)",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/rotochrut/gerarbetetratttillrotavdrag.4.5c1163881590be297b5173bf.html",
      },
      {
        title: "Checklista: Offertstöd värmepump",
        publisher: "Energi- och klimatrådgivningen",
        url: "https://energiochklimatradgivningen.se/download/18.3d15037219348d535c85119/1732099076428/Checklista%20offertstod%20varmepumpar.pdf",
      },
      {
        title: "Frågor och svar: avstånd mellan energibrunnar",
        publisher: "Sveriges geologiska undersökning (SGU)",
        url: "https://www.sgu.se/om-sgu/fragor-och-svar/",
      },
    ],
  },
  {
    slug: "luft-luftvarmepump",
    status: "published",
    title: "Vad kostar en luft-luftvärmepump och hur mycket sparar den?",
    excerpt: "En luft-luftvärmepump kostar vanligtvis 18 000–30 000 kr med installation (2025). Här är vad den sparar, hur den klarar vintern och vad rotavdraget ger 2026.",
    category: "Värmepump",
    publishedAt: "2026-10-12",
    updatedAt: "2026-10-12",
    readTimeMin: 9,
    searchPhrases: [
      "luft värmepump",
      "luft luft värmepump",
      "luft luft värmepump pris",
      "luft luft värmepump installation",
      "luft värmepump med ac",
      "luft luft värmepump 2 innedelar",
      "luft luft värmepump vinter",
    ],
    services: [
      "vaermepumpar",
    ],
    sources: [
      {
        title: "Välj rätt värmepump",
        publisher: "Energimyndigheten",
        url: "https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/se-over-husets-uppvarmningssystem/valj-ratt-varmepump/",
      },
      {
        title: "Värmepumpar – en guide från energi- och klimatrådgivningen (ET 2025:05)",
        publisher: "Energimyndigheten",
        url: "https://energiochklimatradgivningen.se/download/18.5e9a579b195c021e865e6618/1742900645694/V%C3%A4rmepumpar_en%20guide%20fr%C3%A5n%20energi-%20och%20klimatr%C3%A5dgivningen%202025.pdf.pdf",
      },
      {
        title: "Ny energistatistik för fritidshus (undersökning för 2023)",
        publisher: "Energimyndigheten",
        url: "https://www.energimyndigheten.se/nyhetsarkiv/2024/ny-energistatistik-for-fritidshus/",
      },
      {
        title: "Installation av luft-vattenvärmepump eller luft-luftvärmepump (Energiguiden)",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/energiguiden/energirenovera-smahus/5.valja_atgarder/luftvarmepump/",
      },
      {
        title: "Möjliga åtgärder vid ansökan om bidrag för energieffektivisering i småhus",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/mojliga-energieffektiviseringsatgarder/",
      },
      {
        title: "Ger arbetet rätt till rotavdrag? (schablon för arbetskostnad vid installation av värmepump)",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/rotochrut/gerarbetetratttillrotavdrag.4.5c1163881590be297b5173bf.html",
      },
      {
        title: "Så fungerar skattereduktionen för grön teknik",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik/safungerarskattereduktionenforgronteknik.4.676f4884175c97df4192870.html",
      },
      {
        title: "Privatpersoner måste anlita certifierad personal för installation av värmepump",
        publisher: "Naturvårdsverket",
        url: "https://www.naturvardsverket.se/vagledning-och-stod/kemikalier/fluorerade-vaxthusgaser/privatpersoner-maste-anlita-certifierad-personal-for-installation-av-varmepump/",
      },
      {
        title: "Värmepumpar",
        publisher: "Elsäkerhetsverket",
        url: "https://www.elsakerhetsverket.se/privatpersoner/dina-elprodukter/produkter/varmepumpar/",
      },
      {
        title: "Luft-luftvärmepump",
        publisher: "Energi- och klimatrådgivningen",
        url: "https://energiochklimatradgivningen.se/hushall/uppvarmning/olikavarmesystem/varmepumpar/luftluftvarmepump.857.html",
      },
    ],
  },
  {
    slug: "jamfora-elavtal",
    status: "published",
    title: "Hur jämför man elavtal – och vilket passar en villa?",
    excerpt: "Jämför elavtal på jämförpriset i öre/kWh i Ei:s Elpriskollen. Så väljer du avtal till villan, byter gratis inom tre veckor och undviker brytavgift 2026.",
    category: "Elpris",
    publishedAt: "2026-10-12",
    updatedAt: "2026-11-09",
    readTimeMin: 8,
    searchPhrases: [
      "elavtal jämför",
      "byta elavtal",
      "binda elavtal",
      "fast elavtal",
      "rörligt elavtal",
      "teckna elavtal",
      "bästa elavtal",
      "elavtal billigast",
      "bästa elavtal villa",
      "fast elavtal eller rörligt",
      "bästa elavtalet villa med solceller",
      "säga upp elavtal",
      "säga upp elavtal vid flytt",
      "teckna elavtal innan flytt",
    ],
    services: [
      "batterier",
      "solpaneler",
    ],
    sources: [
      {
        title: "Olika avtalstyper",
        publisher: "Energimarknadsinspektionen",
        url: "https://ei.se/konsument/el/elavtal/olika-avtalstyper",
      },
      {
        title: "Elhandelsavtal",
        publisher: "Energimarknadsinspektionen",
        url: "https://ei.se/konsument/el/elavtal/elhandelsavtal",
      },
      {
        title: "Elhandelsavtal med kvartspris",
        publisher: "Energimarknadsinspektionen",
        url: "https://ei.se/konsument/anvand-el-smartare/elhandelsavtal-med-kvartspris",
      },
      {
        title: "Frågor och svar för dig som är elkonsument",
        publisher: "Energimarknadsinspektionen",
        url: "https://ei.se/konsument/el/fragor-och-svar-for-dig-som-ar-elkonsument",
      },
      {
        title: "Byte av elhandelsföretag och brytavgifter",
        publisher: "Energimarknadsinspektionen",
        url: "https://ei.se/bransch/ellagens-kundnara-bestammelser/kundnara-bestammelser---elhandelsforetag/byte-av-elhandelsforetag-och-brytavgifter",
      },
      {
        title: "Mikroproduktion av el",
        publisher: "Energimarknadsinspektionen",
        url: "https://ei.se/konsument/el/mikroproduktion-av-el",
      },
      {
        title: "Ellag (1997:857), 9 kap. Leverans av el och aggregeringstjänster",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/ellag-1997857_sfs-1997-857/",
      },
      {
        title: "Nya lagar om elsystemet (betänkande 2025/26:NU25, beslut 15 juni 2026)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/betankande/nya-lagar-om-elsystemet_hd01nu25/",
      },
      {
        title: "Ångra ett elavtal",
        publisher: "Konsumentverket",
        url: "https://www.konsumentverket.se/varor-och-tjanster/angra-ett-elavtal/",
      },
      {
        title: "Fördjupning om löpande intäkter (Solelportalen)",
        publisher: "Energimyndigheten",
        url: "https://www.energimyndigheten.se/effektiv-energianvandning/guider/solelportalen/vilka-stod-och-intakter-kan-jag-fa/fordjupning-om-lopande-intakter/",
      },
      {
        title: "Välja fast eller rörligt elpris – vad passar dig?",
        publisher: "Konsumenternas Energimarknadsbyrå",
        url: "https://www.energimarknadsbyran.se/el/dina-elavtal-och-kostnader/elhandelsavtalet/valja-elavtal/olika-avtalstyper/valja-fast-eller-rorligt-elpris/",
      },
      {
        title: "3 saker du bör göra när du byter elavtal",
        publisher: "Konsumenternas Energimarknadsbyrå",
        url: "https://www.energimarknadsbyran.se/el/dina-elavtal-och-kostnader/elhandelsavtalet/valja-elavtal/jamfora-elpriser/3-saker-du-bor-gora-nar-du-byter-elavtal/",
      },
    ],
  },
  {
    slug: "installera-laddbox-hemma",
    status: "published",
    title: "Vad kostar det att installera en laddbox hemma 2026, och vad krävs?",
    excerpt: "En laddbox kostar cirka 5 000–12 000 kr plus installation (2024). Här är vad som höjer priset, vem som får installera och vad grönt avdrag ger 2026.",
    category: "Laddbox",
    publishedAt: "2026-10-05",
    updatedAt: "2026-10-19",
    readTimeMin: 8,
    searchPhrases: [
      "laddbox hemma",
      "laddbox hemma pris",
      "laddbox elbil",
      "installera laddbox",
      "installation laddbox",
      "installera laddbox hemma pris",
      "vad kostar laddbox med installation",
      "vad kostar en laddbox",
      "installera laddbox själv",
      "bidrag laddbox",
      "laddbox dubbla uttag",
    ],
    services: [
      "laddboxar",
    ],
    sources: [
      {
        title: "Installera din laddningspunkt",
        publisher: "Elsäkerhetsverket",
        url: "https://www.elsakerhetsverket.se/privatpersoner/din-elanlaggning/bygga-och-renovera/installation-av-elbilsladdare/installera-din-laddningspunkt/",
      },
      {
        title: "Planera din laddningspunkt",
        publisher: "Elsäkerhetsverket",
        url: "https://www.elsakerhetsverket.se/privatpersoner/din-elanlaggning/bygga-och-renovera/installation-av-elbilsladdare/planera-din-laddningspunkt/",
      },
      {
        title: "Säker utbyggnad och användning av laddinfrastruktur för laddbara fordon (vägledning MSB2559, maj 2025)",
        publisher: "MSB, Boverket och Elsäkerhetsverket",
        url: "https://rib.msb.se/filer/pdf/31090.pdf",
      },
      {
        title: "Så fungerar skattereduktion för grön teknik",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik/safungerarskattereduktionenforgronteknik.4.676f4884175c97df4192870.html",
      },
      {
        title: "Godkända arbeten – grön teknik",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik/godkandaarbetengronteknik.4.676f4884175c97df419290e.html",
      },
      {
        title: "Ökade möjligheter till hemmaladdning av elfordon (prop. 2025/26:148, antagen av riksdagen)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/proposition/okade-mojligheter-till-hemmaladdning-av-elfordon_hd03148/",
      },
      {
        title: "Ladda bilen för föreningar och boendeorganisationer",
        publisher: "Naturvårdsverket",
        url: "https://www.naturvardsverket.se/amnesomraden/klimatomstallningen/ladda-bilen/ladda-bilen-for-foreningar-och-boendeorganisationer/",
      },
      {
        title: "Installera laddplats hemma – så gör du",
        publisher: "Energi- och klimatrådgivningen",
        url: "https://energiochklimatradgivningen.se/hushall/resahallbart/laddaelbilenhemma.852.html",
      },
      {
        title: "Goda råd: Ladda din elbil säkert! (reviderad juni 2026)",
        publisher: "Brandskyddsföreningen",
        url: "https://www.brandskyddsforeningen.se/globalassets/artikelsidor/sakra-hemmet/goda-rad-blad/goda-rad-blad-pdf/goda_rad_elbilar-revidering-20260603.pdf",
      },
    ],
  },
  {
    slug: "villaeffekten-bidrag",
    status: "published",
    heroImage: { src: "/kb/guide-villaeffekten-v2.jpg", alt: "Luft-vattenvärmepumpens utedel på betongplintar intill en gul träfasad" },
    title: "Vad är Villaeffekten och vem kan söka bidraget 2026?",
    excerpt: "Villaeffekten ger 30 % av materialkostnaden, högst 60 000 kr, för energiåtgärder i småhus med värdeår före 1990. Så söker du hos Boverket och Länsstyrelsen.",
    category: "Ekonomi",
    publishedAt: "2026-10-04",
    updatedAt: "2026-10-04",
    readTimeMin: 7,
    searchPhrases: [
      "villaeffekten",
      "villaeffekten bidrag 2026",
      "bidrag för energieffektivisering i småhus",
      "villaeffekten hur söker man",
      "villaeffekten värmepump",
      "villaeffekten luft luft",
      "villaeffekten rotavdrag",
      "villaeffekten söka före eller efter",
    ],
    services: [
      "vaermepumpar",
    ],
    sources: [
      {
        title: "Bidrag för energieffektivisering i småhus",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/",
      },
      {
        title: "Möjliga åtgärder vid ansökan om bidrag för energieffektivisering i småhus",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/mojliga-energieffektiviseringsatgarder/",
      },
      {
        title: "Förordning (2023:402) om bidrag för energieffektivisering i småhus",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-2023402-om-bidrag-for_sfs-2023-402/",
      },
      {
        title: "Bidrag för energieffektivisering i småhus",
        publisher: "Länsstyrelsen Stockholm",
        url: "https://www.lansstyrelsen.se/stockholm/samhalle/planera-bygga-och-bo/bidrag-for-bostader/bidrag-for-energieffektivisering-i-smahus.html",
      },
      {
        title: "Frågor och svar om bidraget för energieffektivisering i småhus",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-bidraget-for-energieffektivisering-i-smahus/",
      },
      {
        title: "Så fungerar rotavdraget",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/rotarbeteochrutarbete/safungerarrotavdraget.4.5947400c11f47f7f9dd80004014.html",
      },
    ],
  },
  {
    slug: "ladda-elbil-hemma-kostnad",
    status: "published",
    heroImage: { src: "/kb/guide-ladda-elbil-hemma-v2.jpg", alt: "Elbil som laddar vid en laddbox på garagets vägg en höstkväll" },
    title: "Vad kostar det att ladda elbilen hemma – och behöver man en laddbox?",
    excerpt: "Att ladda elbilen hemma kostar cirka 4 kr per mil vid 2 kr/kWh och 2 kWh/mil. Elsäkerhetsverket avråder från vanligt vägguttag. Laddbox ger 50 % avdrag 2026.",
    category: "Laddbox",
    publishedAt: "2026-10-04",
    updatedAt: "2026-10-04",
    readTimeMin: 7,
    searchPhrases: [
      "vad kostar det att ladda elbil hemma",
      "ladda elbil hemma kostnad per mil",
      "behöver man laddbox",
      "ladda elbil i vanligt uttag",
      "laddbox 11 kW eller 22 kW",
      "grönt avdrag laddbox 2026",
      "laddbox bostadsrätt avdrag",
      "lastbalansering laddbox",
    ],
    services: [
      "laddboxar",
    ],
    sources: [
      {
        title: "PM Vägtrafikens utsläpp 2025 (tabell 4, nya personbilars förbrukning enligt WLTP)",
        publisher: "Trafikverket",
        url: "https://bransch.trafikverket.se/contentassets/bdc6eaecf796497dbf5720a71e607fd1/pm-vagtrafikens-utslapp-2025.pdf",
      },
      {
        title: "Installation av elbilsladdare",
        publisher: "Elsäkerhetsverket",
        url: "https://www.elsakerhetsverket.se/privatpersoner/din-elanlaggning/bygga-och-renovera/installation-av-elbilsladdare/",
      },
      {
        title: "Säker utbyggnad och användning av laddinfrastruktur för laddbara fordon (vägledning MSB2559, maj 2025)",
        publisher: "MSB, Boverket och Elsäkerhetsverket",
        url: "https://rib.msb.se/filer/pdf/31090.pdf",
      },
      {
        title: "Godkända arbeten – grön teknik",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik/godkandaarbetengronteknik.4.676f4884175c97df419290e.html",
      },
      {
        title: "Så fungerar skattereduktion för grön teknik",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik/safungerarskattereduktionenforgronteknik.4.676f4884175c97df4192870.html",
      },
      {
        title: "Säkringsabonnemang för privatkunder villa eller radhus – prislista 2026",
        publisher: "Vattenfall Eldistribution",
        url: "https://www.vattenfalleldistribution.se/abonnemang-och-avgifter/avtal-och-avgifter/elnatsavgifter/sakringsabonnemang-16-63a/",
      },
    ],
  },
  {
    slug: "spotpris-och-elomraden",
    status: "published",
    title: "Vad är spotpris och elområden (SE1–SE4)?",
    excerpt: "Spotpriset är elbörsens pris i ditt elområde, satt per kvart sedan 1 oktober 2025. Så funkar SE1–SE4, varför söder ofta är dyrare och vad mer du betalar.",
    category: "Elpris",
    publishedAt: "2026-10-04",
    updatedAt: "2026-10-31",
    readTimeMin: 6,
    searchPhrases: [
      "vad är spotpris",
      "vilket elområde bor jag i",
      "elområde stockholm",
      "varför är elen dyrare i södra sverige",
      "energiskatt el 2026",
      "vad består elräkningen av",
      "skillnad kvartspris månadspris fast pris",
    ],
    services: [
      "batterier",
    ],
    sources: [
      {
        title: "Elområden",
        publisher: "Energimarknadsinspektionen",
        url: "https://ei.se/konsument/el/elmarknaden/elomraden",
      },
      {
        title: "Elområden och prisskillnader",
        publisher: "Svenska kraftnät",
        url: "https://www.svk.se/om-kraftsystemet/om-elmarknaden/elomraden/elomraden-och-prisskillnader/",
      },
      {
        title: "15 Minute MTU Implemented in SDAC",
        publisher: "Nord Pool",
        url: "https://www.nordpoolgroup.com/en/message-center-container/newsroom/exchange-message-list/2025/q4/15-minute-mtu-in-sdac-was-implemented/",
      },
      {
        title: "Sänkt skatt på el 1 januari 2026",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/nyheterinompunktskatter/2025/nyheterinompunktskatter/sanktskattpael1januari2026.5.1522bf3f19aea8075ba96f.html",
      },
      {
        title: "Energiskatt",
        publisher: "Energimarknadsinspektionen",
        url: "https://ei.se/konsument/el/elmarknaden/energiskatt",
      },
      {
        title: "Dagen före-priser, års- och dagsmedel för SE1–SE4 i SEK",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=latest&currency=SEK&aggregation=Yearly&deliveryAreas=SE1,SE2,SE3,SE4",
      },
      {
        title: "Elnätspriser för hus",
        publisher: "Ellevio",
        url: "https://www.ellevio.se/abonnemang/elnatspriser/hus/",
      },
      {
        title: "Tidstariff – avgifter för elnät",
        publisher: "Vattenfall Eldistribution",
        url: "https://www.vattenfalleldistribution.se/abonnemang-och-avgifter/avtal-och-avgifter/energiskatt/",
      },
      {
        title: "Olika avtalstyper",
        publisher: "Energimarknadsinspektionen",
        url: "https://ei.se/konsument/el/elavtal/olika-avtalstyper",
      },
    ],
  },
  {
    slug: "luft-vatten-eller-bergvarme",
    status: "published",
    title: "Luft-vatten eller bergvärme – vilken värmepump passar mitt hus?",
    excerpt: "Bergvärme har högre årsvärmefaktor och påverkas inte av kyla men kostar mer. Luft-vatten är billigare men tappar i kyla. Kostnad, krav, ROT och bidrag 2026.",
    category: "Värmepump",
    publishedAt: "2026-10-04",
    updatedAt: "2026-10-04",
    readTimeMin: 7,
    searchPhrases: [
      "luft vatten eller bergvärme",
      "skillnad bergvärme och luft vatten värmepump",
      "vad kostar bergvärme",
      "luft vatten värmepump kallt klimat",
      "scop bergvärme luft vatten",
      "anmälan bergvärme kommun",
      "rotavdrag bergvärme 2026",
    ],
    services: [
      "vaermepumpar",
    ],
    sources: [
      {
        title: "Välj rätt värmepump",
        publisher: "Energimyndigheten",
        url: "https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/se-over-husets-uppvarmningssystem/valj-ratt-varmepump/",
      },
      {
        title: "Värmepumpar – en guide från energi- och klimatrådgivningen (ET 2025:05)",
        publisher: "Energimyndigheten",
        url: "https://energiochklimatradgivningen.se/download/18.5e9a579b195c021e865e6618/1742900645694/V%C3%A4rmepumpar_en%20guide%20fr%C3%A5n%20energi-%20och%20klimatr%C3%A5dgivningen%202025.pdf.pdf",
      },
      {
        title: "Berg-, jord-, eller sjövärmepump",
        publisher: "Energi- och klimatrådgivningen",
        url: "https://energiochklimatradgivningen.se/hushall/uppvarmning/olikavarmesystem/varmepumpar/bergjordellersjovarmepump.845.html",
      },
      {
        title: "Luft-vattenvärmepump",
        publisher: "Energi- och klimatrådgivningen",
        url: "https://energiochklimatradgivningen.se/hushall/uppvarmning/olikavarmesystem/varmepumpar/luftvattenvarmepump.858.html",
      },
      {
        title: "Ger arbetet rätt till rotavdrag?",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/rotochrut/gerarbetetratttillrotavdrag.4.5c1163881590be297b5173bf.html",
      },
      {
        title: "Bidrag för energieffektivisering i småhus",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/",
      },
    ],
  },
  {
    slug: "aterbetalningstid-solceller",
    status: "published",
    title: "Hur räknar man ut återbetalningstiden för solceller 2026?",
    excerpt: "Nettopris delat med årlig nytta. Räkneexempel 2026 steg för steg: egenanvändning, SE3 mot SE4, med och utan batteri och vad slopade 60-öringen betydde.",
    category: "Ekonomi",
    publishedAt: "2026-05-24",
    updatedAt: "2026-11-09",
    readTimeMin: 9,
    searchPhrases: [
      "hur räknar man ut återbetalningstid på solceller",
      "räkna på återbetalningstid solceller",
      "återbetalningstid solceller kalkyl",
      "återbetalningstid solceller räkneexempel",
      "återbetalningstid solceller utan 60 öre",
      "kalkyl solceller med batteri",
      "energimyndigheten solceller kalkyl",
    ],
    services: [
      "solpaneler",
      "batterier",
    ],
    sources: [
      {
        title: "Så fungerar skattereduktion för grön teknik",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik/safungerarskattereduktionenforgronteknik.4.676f4884175c97df4192870.html",
      },
      {
        title: "Mikroproduktion av förnybar el – privatbostad",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/inkomsterfranbostad/mikroproduktionavfornybarelprivatbostad.4.12815e4f14a62bc048f41a7.html",
      },
      {
        title: "Skatt på el (skattesats 2026)",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/energiskatter/skattpael",
      },
      {
        title: "Solelkalkylen (förifyllda antaganden för privatperson)",
        publisher: "Energimyndigheten (Solelportalen)",
        url: "https://www.energimyndigheten.se/effektiv-energianvandning/guider/solelportalen/vad-kostar-det/solelkalkyl/",
      },
      {
        title: "Koppla batterier till solcellerna",
        publisher: "Energimyndigheten (Solelportalen)",
        url: "https://www.energimyndigheten.se/effektiv-energianvandning/guider/solelportalen/hur-stor-anlaggning-passar-mig/batterier-kopplat-till-solceller/",
      },
      {
        title: "Säkringsabonnemang – priser från 1 juni 2026",
        publisher: "Ellevio",
        url: "https://www.ellevio.se/globalassets/content/priserabonnemang-pdf/2026/sakring/sakringsabonnemang-16-63a_260601.pdf",
      },
      {
        title: "Dagen före-priser, års- och dagsmedel för SE1–SE4 i SEK",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=latest&currency=SEK&aggregation=Yearly&deliveryAreas=SE1,SE2,SE3,SE4",
      },
      {
        title: "Day-ahead prices (kvartspriser för SE3 och SE4)",
        publisher: "Energinet, Energi Data Service",
        url: "https://www.energidataservice.dk/tso-electricity/DayAheadPrices",
      },
      {
        title: "PVGIS – beräkning av solelproduktion (Stockholm och Malmö)",
        publisher: "EU-kommissionens forskningscentrum JRC",
        url: "https://re.jrc.ec.europa.eu/pvg_tools/en/",
      },
      {
        title: "Vad är stödtjänster – allt du behöver veta (utbetalningar via FlexME)",
        publisher: "Mölndal Energi",
        url: "https://www.molndalenergi.se/kunskap/vad-ar-stodtjanster",
      },
    ],
  },
  {
    slug: "gront-avdrag-2026",
    status: "published",
    heroImage: { src: "/kb/guide-gront-avdrag-v2.jpg", alt: "Fox ESS-batteri, en vit stapel med moduler, mot en grå vägg" },
    title: "Hur mycket grönt avdrag får man 2026 – och vad gäller 2027?",
    excerpt: "Grönt avdrag 2026: 15 % för solceller, 50 % för batteri och laddbox, högst 50 000 kr per person och år. Villkor, vad som ingår, värmepump och läget inför 2027.",
    category: "Ekonomi",
    publishedAt: "2026-05-24",
    updatedAt: "2026-11-23",
    readTimeMin: 8,
    searchPhrases: [
      "grönt avdrag 2026",
      "grönt avdrag 2027",
      "grönt avdrag skatteverket",
      "skattereduktion grön teknik",
      "grön teknik avdrag",
      "grönt avdrag per person",
      "grönt avdrag värmepump",
      "grönt avdrag och rotavdrag",
    ],
    services: [
      "solpaneler",
      "batterier",
      "laddboxar",
      "vaermepumpar",
    ],
    sources: [
      {
        title: "Så fungerar skattereduktionen för grön teknik",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik/safungerarskattereduktionenforgronteknik.4.676f4884175c97df4192870.html",
      },
      {
        title: "Godkända arbeten – grön teknik",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik/godkandaarbetengronteknik.4.676f4884175c97df419290e.html",
      },
      {
        title: "Grön teknik – med vanliga frågor om växelriktare, elcentral och batteri",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik.4.676f4884175c97df4192860.html",
      },
      {
        title: "Grön teknik i deklarationen",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik/gronteknikideklarationen.4.676f4884175c97df419292e.html",
      },
      {
        title: "Grönt avdrag för batterier (nytt ställningstagande 4 juli 2024)",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/omoss/pressochmedia/nyheter/2024/nyheter/grontavdragforbatterier.5.5dc1d8b31903014b1bf172d.html",
      },
      {
        title: "Ger arbetet rätt till rotavdrag?",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/rotochrut/gerarbetetratttillrotavdrag.4.5c1163881590be297b5173bf.html",
      },
      {
        title: "Betänkande 2024/25:SkU17 Förändrade skattesubventioner för solceller och mikroproduktion av el",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/betankande/forandrade-skattesubventioner-for-solceller-och_hc01sku17/",
      },
      {
        title: "Förslag till statens budget för 2027, finansplan m.m. (prop. 2026/27:1, bilaga 1: budgetens inkomster 2027)",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/contentassets/8fc046c8c0af47b487c3263425c3780a/forslag-till-statens-budget-for-2027-finansplan-kapitel-1-12-bilagor-1-5.pdf",
      },
      {
        title: "Budgetpropositionen för 2027 (prop. 2026/27:1), utgiftsområde 21 Energi – principer för övergångsbudgeten",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/contentassets/8fc046c8c0af47b487c3263425c3780a/utgiftsomrade-21-energi.pdf",
      },
      {
        title: "Betänkande 2026/27:SkU3 Effektivare kontrollmöjligheter i systemen för rot, rut, grön teknik och personalliggare (beslut 11 november 2026)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/betankande/effektivare-kontrollmojligheter-i-systemen-for-rot_he01sku3/",
      },
      {
        title: "Proposition 2025/26:282 Effektivare kontrollmöjligheter i systemen för rot, rut, grön teknik och personalliggare",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/proposition/effektivare-kontrollmojligheter-i-systemen-for-rot_hd03282/",
      },
    ],
  },
  {
    slug: "solceller-pris-2026-stockholm",
    status: "published",
    title: "Vad kostar solceller i Stockholm 2026?",
    excerpt: "Energimyndighetens prisexempel: 92 500 kr för 5 kW före avdrag. Så påverkar grönt avdrag, bygglov, nätbolag och elområde SE3 solcellspriset i Stockholm.",
    category: "Solceller",
    publishedAt: "2026-06-14",
    updatedAt: "2026-10-05",
    readTimeMin: 8,
    searchPhrases: [
      "vad kostar solceller i stockholm",
      "solceller pris stockholm",
      "solceller stockholm 2026",
      "solceller stockholm bygglov",
      "hur mycket el ger solceller i stockholm",
      "nätnytta ellevio",
    ],
    services: [
      "solpaneler",
      "batterier",
    ],
    sources: [
      {
        title: "Välj en anläggning som passar dina behov (prisexempel 5 och 15 kW)",
        publisher: "Energimyndigheten (Solelportalen)",
        url: "https://www.energimyndigheten.se/effektiv-energianvandning/guider/solelportalen/hur-stor-anlaggning-passar-mig/valj-en-anlaggning-som-passar-dina-behov/",
      },
      {
        title: "Så fungerar skattereduktionen för grön teknik",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik/safungerarskattereduktionenforgronteknik.4.676f4884175c97df4192870.html",
      },
      {
        title: "Ändra fasad eller tak",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/byggande/bygglov-rivningslov-marklov-och-anmalan/vad-far-jag-bygga-utan-bygglov/andra-fasad-eller-tak/",
      },
      {
        title: "Ellag (1997:857), 4 kap. 11 och 38 §§ – lagen upphävs 1 januari 2027",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/ellag-1997857_sfs-1997-857/",
      },
      {
        title: "Elområden",
        publisher: "Svenska kraftnät",
        url: "https://www.svk.se/om-kraftsystemet/om-elmarknaden/elomraden/",
      },
      {
        title: "Solenergianläggningar – solceller och solfångare",
        publisher: "Stockholms stad",
        url: "https://bygglov.stockholm/nar-behovs-bygglov/bygga-nytt-och-bygga-till/solenergianlaggningar--solceller-och-solfangare/",
      },
      {
        title: "Taxa för stadsbyggnadsnämnden, prisjusterad för 2024 (tabell 1a, en- och tvåbostadshus)",
        publisher: "Stockholms stad",
        url: "https://start.stockholm/globalassets/start/om-stockholms-stad/organisation/fackforvaltningar/stadsbyggnadskontoret/taxa/faststalld-taxa-for-stadsbyggnadsnamnden-prisjusterad-for-2024-ta.pdf",
      },
      {
        title: "Solceller och solfångare",
        publisher: "Solna stad",
        url: "https://www.solna.se/bygga-bo--miljo/bygga/vanliga-byggatgarder/solceller-och-solfangare",
      },
      {
        title: "Abonnemang för elproduktion (mikroproduktion under 63 A)",
        publisher: "Ellevio",
        url: "https://www.ellevio.se/abonnemang/abonnemang-mikroproduktion/",
      },
      {
        title: "Mikroproduktion 16–25 A: ersättning för överskottsproduktion från 1 januari 2026",
        publisher: "Ellevio",
        url: "https://www.ellevio.se/globalassets/content/priserabonnemang-pdf/2026/produktion/prislista_mikro_16-25a_260101.pdf",
      },
      {
        title: "Ersättning för egenproducerad el 2026",
        publisher: "Vattenfall Eldistribution",
        url: "https://www.vattenfalleldistribution.se/elnatsanslutning/anslut-elproduktion/ersattning-egen-el/",
      },
      {
        title: "PVGIS 5.3: Stockholm (59,33° N, 18,07° E), 1 kWp, söder respektive öster/väster, 30° lutning, 14 % förluster, soldata 2005–2023",
        publisher: "EU-kommissionens gemensamma forskningscentrum (JRC)",
        url: "https://re.jrc.ec.europa.eu/pvg_tools/en/",
      },
      {
        title: "Månadspriser på elbörsen mellan 1996 och 2025",
        publisher: "Konsumenternas energimarknadsbyrå",
        url: "https://www.energimarknadsbyran.se/media/1834/manadspriser-pa-elborsen-mellan-1996-och-2025.pdf",
      },
    ],
  },
  {
    slug: "solcellsbatteri-pris",
    status: "draft",
    title: "Solcellsbatteri pris 2026: Easyway, SAJ HS3, Enershare och SigenStor jämförda",
    excerpt:
      "Vad ett batteri faktiskt kostar inklusive moms, hårdvara, växelriktare, installation och vår marginal. Inga dolda påslag.",
    category: "Batteri",
    updatedAt: "2026-05-24",
    readTimeMin: 9,
  },
  {
    slug: "solceller-bast-i-test-2026",
    status: "draft",
    title: "Bästa solpaneler för villa 2026: vår handplockning",
    excerpt:
      "Vi installerar JA Solar 500 W och 455 W. Här går vi igenom varför, och vad du ska titta på när du jämför med andra varumärken.",
    category: "Solceller",
    updatedAt: "2026-05-24",
    readTimeMin: 6,
  },
];

/** "Faktagranskad" kräver källor att granska mot. */
export function guideReviewLabel(g: Guide): string {
  return g.sources?.length ? "Faktagranskad" : "Uppdaterad";
}

export function findGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function publishedGuides(): Guide[] {
  return GUIDES.filter((g) => g.status === "published");
}
