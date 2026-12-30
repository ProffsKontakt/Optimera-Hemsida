/**
 * Nyhetssektionen på /nyheter – kunskapsbas för energinyheter som påverkar
 * villaägare: valet 2026, elpriser, stöd och avdrag.
 *
 * Status:
 *   "published" – indexeras, ligger i sitemap, visas klickbar på hubben
 *   "draft"     – noindex, exkluderas från sitemap, "Snart" på hubben
 *
 * Publiceringsflöde: ny artikel var tredje dag. Utkastet går ut för
 * godkännande (Viktor/Julian) via draft-PR + mejl innan merge – inget
 * publiceras på sajten utan godkännande.
 *
 * Metadata här, brödtext i news-content.ts – samma mönster som guides.ts.
 */

export type NewsStatus = "published" | "draft";

export type NewsSource = {
  title: string;
  publisher: string;
  url: string;
};

export type NewsCategory =
  | "Valet 2026"
  | "Elpriser"
  | "Stöd & avdrag"
  | "Energipolitik"
  | "Marknad";

export type NewsArticle = {
  slug: string;
  status: NewsStatus;
  title: string;
  excerpt: string;
  category: NewsCategory;
  /** Första publiceringsdatum (ISO). Styr sorteringen på hubben. */
  publishedAt: string;
  /** Bumpas bara när innehållet faktiskt ändras (lastmod i sitemap). */
  updatedAt: string;
  /** Estimerad lästid i minuter. */
  readTimeMin: number;
  /**
   * Hero-bild som visas ovanför rubriken på kortet och artikeln, samt som
   * OG-/schema-bild. Ligger versionshanterad i public/news/ så att bilden
   * granskas i samma PR som texten. Kan ersättas via media-CMS:en
   * (slot "news:<slug>") utan kodändring.
   *
   * Bildpolicy (Julian 18/11 2026, skärpt efter upphovsrättskrav):
   * ENDAST eget material. Tillåtet är egen datagrafik ("Grafik: Optimera
   * Energi · Källa: …"), egna foton ("Foto: Optimera Energi") och egna
   * genererade bilder utan verkliga personer, logotyper eller varumärken
   * (märk dem "(genererad bild)" i credit). Nyhetsbilder ska vara färgstarka:
   * ett eget/genererat foto av ämnet med nyckeltalen ovanpå.
   * FÖRBJUDET: bilder från nyhetsbyråer (TT, Getty m.fl.), tidningar,
   * TV-skärmdumpar, bildsök, pressbilder och mediebanker (riksdagen,
   * myndigheter, Vattenfall m.fl. – villkoren gäller redaktionellt bruk,
   * inte ett företags webbplats) samt Wikimedia/CC-bilder. Hittar du ingen
   * egen bild: gör en grafik av artikelns siffror. `npm run check:news`
   * och bygget stoppar allt annat.
   *
   * credit – måste börja med "Grafik: Optimera Energi" eller
   * "Foto: Optimera Energi". Visas under bilden.
   * creditUrl – valfri länk till datakällan bakom grafiken.
   */
  image?: { src: string; alt: string; credit?: string; creditUrl?: string };
  /**
   * Sökfrågor artikeln är skriven för att besvara, hämtade från aktuella
   * söktrender (Google-autocomplete sv/SE) vid publicering. Frågorna ska
   * återfinnas ordagrant eller nära ordagrant i rubrik, H2:or eller FAQ.
   * Läggs som keywords i NewsArticle-schemat.
   */
  searchPhrases?: string[];
  /**
   * Källorna artikeln bygger på. Visas i artikelns källblock och läggs i
   * NewsArticle-schemats citation – trovärdighetssignal för läsare,
   * Google och AI-search.
   */
  sources: NewsSource[];
};

export const NEWS: NewsArticle[] = [
  {
    slug: "blir-det-elstod-i-december-elomrade-4-men-inte-elomrade-3",
    status: "published",
    title:
      "Blir det elstöd i december? Ja i elområde 4 – men elområde 3 hamnar under gränsen efter julens billiga el",
    excerpt:
      "Blir det elstöd i december? Ja, men bara i elområde 4. Efter 30 av decembers 31 dagar är snittpriset där 1,92 kronor per kilowattimme, medan elområde 3 har sjunkit till 1,41 kronor efter julveckans låga priser. Därför får elområde 3, där Stockholm och Göteborg ligger, inget elstöd för december, och inte heller elområde 1 och 2. Så mycket blir stödet i område 4, och så betalas elstödet för oktober, november och december ut.",
    category: "Stöd & avdrag",
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    readTimeMin: 6,
    image: {
      src: "/news/blir-det-elstod-i-december-elomrade-4-men-inte-elomrade-3-grafik.jpg",
      alt: "Grafik med ett mörkgrönt trähus en snöig vinterkväll, en utslängd julgran lutad mot väggen, en snöskyffel vid trappan och en röd pulka i snön. Ett stapeldiagram visar decembers snittpris den 1–30 december per elområde med en streckad gräns för elstöd vid 1,50 kronor: SE1 0,60, SE2 0,64, SE3 1,41 och SE4 1,92 kronor per kilowattimme. Nyckeltal: 1,92 kronor i elområde 4 över gränsen, 1,41 kronor i elområde 3 under gränsen, cirka 39 öre i elstöd per kWh i elområde 4 för 90 procent av förbrukningen och utbetalning under vårvintern utan ansökan",
      credit: "Grafik: Optimera Energi · Källa: Nord Pool, Regeringen, Försäkringskassan",
      creditUrl: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-12-30&currency=SEK&aggregation=Monthly&deliveryAreas=SE1,SE2,SE3,SE4",
    },
    searchPhrases: [
      "blir det elstöd i december",
      "elstöd område 3 december",
      "får elområde 3 elstöd",
      "varför får inte elområde 3 elstöd",
      "elstöd område 3 och 4",
      "elstöd område 4 hur mycket",
      "elstöd oktober november december 2026",
      "elstöd göteborg",
    ],
    sources: [
      {
        title: "Förordning om elstöd till konsumenter för oktober–december 2026 (10–11 §§ om december)",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/contentassets/4bbcc3b3671740ea9dc5f2c16d5bded7/forordning-om-elstod-till-konsumenter-for-oktober-december-2026.pdf",
      },
      {
        title: "Frågor och svar om elstödet (högkostnadsskyddet)",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-hogkostnadsskyddet-for-el/",
      },
      {
        title: "Regeringen har beslutat om utbetalningarna av elstödet (17 december 2026)",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/pressmeddelanden/2026/12/regeringen-har-beslutat-om-utbetalningarna-av-elstodet/",
      },
      {
        title: "Utbetalning av elstöd 2027",
        publisher: "Försäkringskassan",
        url: "https://www.forsakringskassan.se/privatperson/utbetalning-av-elstod-2027",
      },
      {
        title: "Dagen före-priser, månadssnitt för SE1–SE4 (december 2026, till och med den 30 december)",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-12-30&currency=SEK&aggregation=Monthly&deliveryAreas=SE1,SE2,SE3,SE4",
      },
      {
        title: "Elstödet för december kan bli 0 eller 3 300 kronor – beroende på var du bor (8 december 2026)",
        publisher: "Dagens PS",
        url: "https://www.dagensps.se/privatekonomi/elstodet-for-december-kan-bli-0-3-300-kronor-beroende-pa-var-du-bor/",
      },
      {
        title: "Regeringen föreslår återställd elskatt från och med februari 2027 (21 december 2026)",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/pressmeddelanden/2026/12/regeringen-foreslar-aterstalld-elskatt-fran-och-med-februari-2027/",
      },
      {
        title: "Extra ändringsbudget för 2027 – Återställd energiskatt på elektrisk kraft för 2027 (prop. 2026/27:34)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/_HE0334/",
      },
    ],
  },
  {
    slug: "vilka-laddboxar-forbjuds-1-januari-2027-iso-15118-20",
    status: "published",
    title:
      "Vilka laddboxar förbjuds 1 januari? Ingen befintlig – men nya måste klara ISO 15118-20",
    excerpt:
      "Vilka laddboxar förbjuds 1 januari? Ingen laddbox som redan sitter på väggen behöver bytas. Men enligt en EU-förordning ska privata laddpunkter som installeras eller renoveras från och med den 1 januari 2027 klara kommunikationsstandarden EN ISO 15118-20:2022. Det stoppar flera äldre modeller, och för de nya hänger det på programuppdateringar. Här är de nya reglerna för laddbox 2027, vilka modeller som berörs och vad du ska kontrollera före installationen.",
    category: "Marknad",
    publishedAt: "2026-12-27",
    updatedAt: "2026-12-27",
    readTimeMin: 6,
    image: {
      src: "/news/vilka-laddboxar-forbjuds-1-januari-2027-iso-15118-20-grafik.jpg",
      alt: "Grafik med ett blågrått trähus en snöig vinterkväll, en laddbox utan märke på gaveln med laddkabel till en vit elbil på uppfarten, en snöskyffel och en kvarglömd pulka. En panel visar hur kravet gäller enligt EU-förordning 2025/656: laddbox installerad före 1 januari 2027 får användas som vanligt, ny eller renoverad från 1 januari måste klara EN ISO 15118-20:2022, kravet gäller privata laddboxar i läge 3 och 4 och elbilen behöver inte stödja standarden. Nyckeltal: 1 januari 2027, ISO 15118-20, inget byte för laddboxar som redan sitter på väggen och installationsdatumet avgör, inte köpdatumet",
      credit: "Grafik: Optimera Energi · Källa: EU:s förordning 2025/656, Zaptec, Easee",
      creditUrl: "https://eur-lex.europa.eu/eli/reg_del/2025/656/oj/swe",
    },
    searchPhrases: [
      "vilka laddboxar förbjuds 1 januari",
      "nya regler laddbox 2027",
      "laddbox förbjuden",
      "iso 15118-20 laddbox",
      "iso 15118-20 zaptec go 2",
      "laddbox regler 2027",
      "laddbox afir",
      "laddbox nya krav",
    ],
    sources: [
      {
        title: "Kommissionens delegerade förordning (EU) 2025/656 om ändring av förordning (EU) 2023/1804 – bilaga II punkt 2.1.3 om privata laddningspunkter (EUT L, 18.6.2025)",
        publisher: "Europeiska unionen",
        url: "https://eur-lex.europa.eu/eli/reg_del/2025/656/oj/swe",
      },
      {
        title: "Förordning (EU) 2023/1804 om utbyggnad av infrastrukturen för alternativa drivmedel (AFIR)",
        publisher: "Europeiska unionen",
        url: "https://eur-lex.europa.eu/eli/reg/2023/1804/oj/swe",
      },
      {
        title: "AFIR compliance 2027: Zaptec Pro and Zaptec Go 2",
        publisher: "Zaptec",
        url: "https://help.zaptec.com/product-information/afir-compliance-2027-zaptec-pro-and-zaptec-go-2",
      },
      {
        title: "AFIR and ISO 15118-20: what the 2027 EU requirement means for Easee chargers",
        publisher: "Easee",
        url: "https://support.easee.com/hc/en-gb/articles/52240202900113-AFIR-and-ISO-15118-20-The-new-EU-requirement-for-bidirectional-charging-and-what-it-means-for-your-Easee-charger",
      },
      {
        title: "Easee streamlines its EU charger range to two products, ending the guessing game on AFIR and ISO 15118 (23 september 2026)",
        publisher: "Easee",
        url: "https://easee.com/en/2026/09/easee-streamlines-its-eu-charger-range-to-two-products-ending-the-guessing-game-on-afir-and-iso-15118/",
      },
      {
        title: "Nya krav på laddboxar – äldre modeller säljs fortfarande (9 december 2026)",
        publisher: "Vi Bilägare",
        url: "https://www.vibilagare.se/nyheter/nya-krav-pa-laddboxar-aldre-modeller-saljs-fortfarande",
      },
      {
        title: "EU:s stopp – då förbjuds de billigaste laddstationerna (15 september 2026)",
        publisher: "Dagens PS",
        url: "https://www.dagensps.se/motor/eus-stopp-da-forbjuds-de-billigaste-laddstationerna/",
      },
    ],
  },
  {
    slug: "maste-man-betala-for-att-salja-solel-2027-inmatningsavgift",
    status: "published",
    title:
      "Måste man betala för att sälja solel 2027? Undantaget slopas vid nyår – så gör Ellevio och Vattenfall",
    excerpt:
      "Måste man betala för att sälja solel 2027? Den 1 januari ersätts ellagen av den nya elmarknadslagen, och undantaget som har låtit villaägare med högst 63 ampere och 43,5 kilowatt mata in el utan avgift försvinner. Nätbolagen får då ta ut en inmatningsavgift, men Ellevio skriver i sina prislistor för 2027 att ingen avgift tas ut, och Vattenfall Eldistribution höjer ersättningen för nätnytta. Här är de nya reglerna för solceller 2027 och vad de betyder för kalkylen.",
    category: "Energipolitik",
    publishedAt: "2026-12-24",
    updatedAt: "2026-12-24",
    readTimeMin: 6,
    image: {
      src: "/news/maste-man-betala-for-att-salja-solel-2027-inmatningsavgift-grafik.jpg",
      alt: "Grafik med ett gult trähus en snöig vinterkväll med solen nere vid horisonten, en elmätare på väggen, en pil mot elledningen för såld el, en snöskyffel och en kvarglömd pulka. Ett stapeldiagram visar ersättningen för nätnytta 2027 i öre per kilowattimme exklusive moms: Vattenfall Eldistribution 10,5 dygnet runt och Ellevio under låglasttid 6,90 på Västkusten, 5,90 i Västra Svealand, 4,20 i Stockholm och 3,20 i Dalarna–Södra Norrland. Nyckeltal: 1 januari upphävs undantaget för högst 63 ampere och 43,5 kilowatt, 0 kronor i inmatningsavgift hos Ellevio enligt prislistan för 2027, 10,5 öre per kWh i nätnytta hos Vattenfall Eldistribution och minst 15 dagars varsel innan en ny avgift får börja gälla",
      credit: "Grafik: Optimera Energi · Källa: Energimarknadsinspektionen, Ellevio, Vattenfall Eldistribution",
      creditUrl:
        "https://ei.se/bransch/tariffer-nattariffer/fragor-och-svar-om-slopad-reduktion-av-natavgifter-for-smaskaliga-produktionsanlaggningar",
    },
    searchPhrases: [
      "solceller nya regler 2027",
      "betala för att sälja el solceller",
      "inmatningsavgift solel",
      "elmarknadslagen 2027",
      "mikroproducent el nya regler",
      "nätnytta ersättning",
      "nätnytta vattenfall",
      "nätnytta ellevio",
    ],
    sources: [
      {
        title: "Frågor och svar om slopad reduktion av nätavgifter för småskaliga produktionsanläggningar",
        publisher: "Energimarknadsinspektionen",
        url: "https://ei.se/bransch/tariffer-nattariffer/fragor-och-svar-om-slopad-reduktion-av-natavgifter-for-smaskaliga-produktionsanlaggningar",
      },
      {
        title: "Elmarknadslag (2026:1281): 2 kap. 14 § om ersättning vid inmatning, 6 kap. 3 § om anslutning och 12 kap. 13 § om elleverantörens skyldighet att ta emot el",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/elmarknadslag-20261281_sfs-2026-1281/",
      },
      {
        title: "Mikroproduktion 16–25 A: ersättning för överskottsproduktion, gäller från 1 januari 2027 (PDF)",
        publisher: "Ellevio",
        url: "https://www.ellevio.se/globalassets/content/priserabonnemang-pdf/2027/produktion/prislista_mikro_16-25a_270101.pdf",
      },
      {
        title: "Mikroproduktion 35–63 A: ersättning för överskottsproduktion, gäller från 1 januari 2027 (PDF)",
        publisher: "Ellevio",
        url: "https://www.ellevio.se/globalassets/content/priserabonnemang-pdf/2027/produktion/prislista_mikro_35-63a_270101.pdf",
      },
      {
        title: "Ersättning för egenproducerad el 2026 och 2027",
        publisher: "Vattenfall Eldistribution",
        url: "https://www.vattenfalleldistribution.se/elnatsanslutning/anslut-elproduktion/ersattning-egen-el/",
      },
      {
        title: "Egen elproduktion 2027, privat: gäller från 2027-01-01 (PDF)",
        publisher: "Vattenfall Eldistribution",
        url: "https://www.vattenfalleldistribution.se/globalassets/1.-privat/abonnemang-och-avgifter/om-avtal-och-avgifter/ersattning-och-avgifter-elproduktion/ersattning-egen-elproduktion-privat-2027-01-01.pdf",
      },
      {
        title: "Mikroproduktion av förnybar el – privatbostad (ingen skattereduktion för el som levereras efter 2025)",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/mikroproduktionavfornybarel.4.12815e4f14a62bc048f41a7.html",
      },
    ],
  },
  {
    slug: "elpris-januari-2027-terminer-prognos",
    status: "published",
    title:
      "Vad blir elpriset i januari 2027? Terminerna pekar på 1,61 kronor i elområde 4 och 1,32 i elområde 3",
    excerpt:
      "Vad blir elpriset i januari 2027? Terminsmarknaden ger en fingervisning: vid stängningen den 18 december motsvarade januarikontrakten cirka 1,61 kronor per kilowattimme i elområde 4 och 1,32 kronor i elområde 3, exklusive moms och skatter. Det är en tredjedel respektive knappt en fjärdedel lägre än snittet hittills i december, men mer än i januari 2026. Här är prognosen för vintern, om elpriset kommer att gå ner under 2027 och vad det kan betyda för elräkningen.",
    category: "Elpriser",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    readTimeMin: 6,
    image: {
      src: "/news/elpris-januari-2027-terminer-prognos-grafik.jpg",
      alt: "Grafik med ett rött trähus en snöig vinterkväll, en spark och en snöskyffel vid trappan, elstolpar och ett stapeldiagram över elpriset i kronor per kilowattimme exklusive moms och skatt: i elområde 3 1,08 kronor i januari 2026, 1,72 kronor 1–21 december 2026 och 1,32 kronor i terminspris för januari 2027, i elområde 4 1,13, 2,39 och 1,61 kronor. Nyckeltal: 1,61 och 1,32 kronor per kWh i januari i elområde 4 och 3 enligt terminen den 18 december, 1,02 kronor för helåret 2027 i elområde 4 och 2 miljarder kronor avsatta för ett möjligt elstöd första halvåret 2027",
      credit: "Grafik: Optimera Energi · Källa: Euronext, Nord Pool, Riksbanken, Regeringen",
      creditUrl: "https://live.euronext.com/en/product/commodities-futures/NSBM-DAMS/market-information",
    },
    searchPhrases: [
      "vad blir elpriset i januari 2027",
      "elpris januari 2027",
      "prognos elpris januari 2027",
      "elpris februari 2027",
      "kommer elpriset gå ner",
      "elpris prognos 2027",
      "hur blir elpriset 2027",
      "vad var elpriset i januari 2026",
    ],
    sources: [
      {
        title: "Nordic System Price Electricity Base Load Month Future: stängningskurser för januari–mars 2027 (18 december 2026)",
        publisher: "Euronext",
        url: "https://live.euronext.com/en/product/commodities-futures/NSBM-DAMS/market-information",
      },
      {
        title: "Nordic EPAD Electricity Base Load Month Future, Malmö (elområde 4): stängningskurser för januari–mars 2027 (18 december 2026)",
        publisher: "Euronext",
        url: "https://live.euronext.com/en/product/commodities-futures/MABM-DAMS/market-information",
      },
      {
        title: "Nordic EPAD Electricity Base Load Month Future, Stockholm (elområde 3): stängningskurser för januari–mars 2027 (18 december 2026)",
        publisher: "Euronext",
        url: "https://live.euronext.com/en/product/commodities-futures/STBM-DAMS/market-information",
      },
      {
        title: "Nordic System Price Electricity Base Load Year Future: stängningskurs för 2027 (18 december 2026)",
        publisher: "Euronext",
        url: "https://live.euronext.com/en/product/commodities-futures/NSBY-DAMS/market-information",
      },
      {
        title: "Nordic EPAD Electricity Base Load Year Future, Malmö (elområde 4): stängningskurs för 2027 (18 december 2026)",
        publisher: "Euronext",
        url: "https://live.euronext.com/en/product/commodities-futures/MABY-DAMS/market-information",
      },
      {
        title: "Nordic EPAD Electricity Base Load Year Future, Stockholm (elområde 3): stängningskurs för 2027 (18 december 2026)",
        publisher: "Euronext",
        url: "https://live.euronext.com/en/product/commodities-futures/STBY-DAMS/market-information",
      },
      {
        title: "Sök räntor och valutakurser: euro (EUR/SEK) 18 december 2026",
        publisher: "Sveriges riksbank",
        url: "https://www.riksbank.se/sv/statistik/rantor-och-valutakurser/sok-rantor-och-valutakurser/",
      },
      {
        title: "Day-ahead-priser per elområde: kvarts-, månads- och årssnitt 2025–2026 (till och med 21 december 2026)",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-12-21&currency=SEK&aggregation=Monthly&deliveryAreas=SE3,SE4",
      },
      {
        title: "Bixias vinterprognos: Dyr vinter väntar – elpriset nästan tre gånger högre i syd än i norr (17 november 2026)",
        publisher: "Bixia",
        url: "https://news.cision.com/se/bixia/r/bixias-vinterprognos--dyr-vinter-vantar---elpriset-nastan-tre-ganger-hogre-i-syd-an-i-norr,c4424996",
      },
      {
        title: "Regeringen har beslutat om utbetalningarna av elstödet – med avsnittet Elstöd under 2027 (17 december 2026)",
        publisher: "Regeringskansliet",
        url: "https://www.regeringen.se/pressmeddelanden/2026/12/regeringen-har-beslutat-om-utbetalningarna-av-elstodet/",
      },
    ],
  },
  {
    slug: "nar-far-man-pengar-tillbaka-pa-elen-elstod-flaskhalsintakter",
    status: "published",
    title:
      "När får man pengar tillbaka på elen? Elstödet betalas ut i vår – för flaskhalspengarna finns inget datum",
    excerpt:
      "När får man pengar tillbaka på elen? Elstödet för hösten är beslutat och betalas ut av Försäkringskassan under vårvintern 2027. Statsminister Ulf Kristersson lovar att även flaskhalsintäkterna ska gå tillbaka till hushåll och företag, men för de pengarna finns varken datum eller belopp, och EU-brevet som regeringen stöder sig på har villkor. Här är vad som är beslutat och vad som återstår.",
    category: "Stöd & avdrag",
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-18",
    readTimeMin: 6,
    image: {
      src: "/news/nar-far-man-pengar-tillbaka-pa-elen-elstod-flaskhalsintakter-grafik.jpg",
      alt: "Grafik med ett blågrått trähus en snöig vinterkväll, en brevlåda med uppfälld flagga, elstolpar och ett stapeldiagram över elstödet per kilowattimme för 90 procent av förbrukningen: 0,07 kronor i elområde 4 för oktober, 0,35 kronor i elområde 3 och 1,14 kronor i elområde 4 för november. Nyckeltal: 1,14 kronor per kWh i elområde 4, utbetalas under vårvintern, 35 öre i elområde 3, 97 miljarder kronor i outnyttjade flaskhalsintäkter i slutet av september och 14 januari, då Svenska kraftnät redovisar hur pengarna kan återföras",
      credit: "Grafik: Optimera Energi · Källa: Regeringen, Svenska kraftnät",
      creditUrl:
        "https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-hogkostnadsskyddet-for-el/",
    },
    searchPhrases: [
      "när får man pengar tillbaka på elen",
      "vilka får pengar tillbaka på elen",
      "hur mycket pengar får man tillbaka på elen",
      "får alla tillbaka pengar på elen",
      "flaskhalsintäkter eu",
      "flaskhalsintäkter elstöd",
      "kristersson elstöd",
    ],
    sources: [
      {
        title:
          "Regeringen har beslutat om utbetalningarna av elstödet (17 december 2026)",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/pressmeddelanden/2026/12/regeringen-har-beslutat-om-utbetalningarna-av-elstodet/",
      },
      {
        title: "Frågor och svar om elstödet (högkostnadsskyddet)",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-hogkostnadsskyddet-for-el/",
      },
      {
        title:
          "Brevet från danska EU-kommissionären som regeringen lutar sig emot (17 december 2026)",
        publisher: "SVT Nyheter",
        url: "https://www.svt.se/nyheter/inrikes/brevet-fran-danska-eu-kommissionaren-som-regeringen-lutar-sig-emot",
      },
      {
        title:
          "Sågar regeringen – trots löfte om ersättning: ”Kan inte vänta” (16 december 2026)",
        publisher: "TV4 Nyheterna",
        url: "https://www.tv4.se/artikel/5w0GOszmsFynPHPeUeWmMx/sagar-regeringen-trots-loefte-om-ersaettning-kan-inte-vaenta",
      },
      {
        title:
          "Bohlins svar efter elilskan: ”Kan inte ge dig ett exakt datum” (15 december 2026)",
        publisher: "TV4 Nyheterna",
        url: "https://www.tv4.se/artikel/3n4eVB1RzWkjOxnUpPbRJO/bohlins-svar-efter-eliskan-kan-inte-ge-dig-ett-exakt-datum",
      },
      {
        title: "Kristersson öppnar för sänkt elskatt (16 december 2026)",
        publisher: "Placera",
        url: "https://www.placera.se/nyheter/kristersson-oppnar-for-sankt-elskatt-2026-12-16",
      },
      {
        title:
          "Energiminister Bohlin tar flaskhalsstriden till EU-kollegorna (TT, 10 december 2026)",
        publisher: "Europaportalen",
        url: "https://www.europaportalen.se/2026/12/energiminister-bohlin-tar-flaskhalsstriden-till-eu-kollegorna",
      },
      {
        title:
          "Lär av det norska elstödet – ge stöd till hushåll med gemensam el (17 december 2026)",
        publisher: "Fastighetsägarna",
        url: "https://via.tt.se/pressmeddelande/4695903/lar-av-det-norska-elstodet-ge-stod-till-hushall-med-gemensam-el?publisherId=3235504",
      },
      {
        title:
          "Mikroproduktion av förnybar el privat – bostad (ingen energiskatt på solel under 500 kW)",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/inkomsterfranbostad/mikroproduktionavfornybarelprivatbostad.4.12815e4f14a62bc048f41a7.html",
      },
    ],
  },
  {
    slug: "slopad-indexering-av-elskatten-bohlin-inget-datum",
    status: "published",
    title:
      "När slopas indexeringen av elskatten? Bohlin: den ska bort – men inget datum, och 36,2 öre gäller från nyår",
    excerpt:
      "Regeringen ska slopa indexeringen av elskatten, sa energiminister Carl-Oskar Bohlin (M) i SVT:s Agenda den 13 december. Men något datum finns inte, och den nya elskatten för 2027 – 36,2 öre per kilowattimme – är redan fastställd. För en villa handlar slopad indexering om 50 kronor nästa år och några hundra kronor om året längre fram. Här är vad som gäller, och när elskatten kan sänkas.",
    category: "Energipolitik",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    readTimeMin: 6,
    image: {
      src: "/news/slopad-indexering-av-elskatten-bohlin-inget-datum-grafik.jpg",
      alt: "Grafik med ett gult trähus en snöig vinterkväll, elstolpar och en tidslinje: den 9 december antog riksdagen budgeten för 2027 utan slopad indexering, den 13 december sa energiministern i SVT:s Agenda att indexeringen ska tas bort, och den 1 januari blir elskatten 36,2 öre per kWh. För ett lagförslag finns inget datum. Nyckeltal: 36,0 öre om indexeringen slopas, 50 kronor mindre per år för en villa med 20 000 kWh och 2,2 öre lägre skatt 2029 enligt Finansdepartementets beräkning",
      credit:
        "Grafik: Optimera Energi · Källa: Skatteverket, Finansdepartementet, Sveriges riksdag",
      creditUrl:
        "https://regeringen.se/rattsliga-dokument/departementsserien-och-promemorior/2026/03/slopad-indexering-av-energiskatten-pa-el/",
    },
    searchPhrases: [
      "slopad indexering av energiskatten på el",
      "indexeringen av elskatten",
      "ny elskatt 2027",
      "när sänks elskatten",
      "hur mycket ska elskatten sänkas",
      "sänkt moms på el",
      "hur mycket tjänar staten på elskatten",
      "carl-oskar bohlin intervju svt",
    ],
    sources: [
      {
        title:
          "Carl-Oskar Bohlin: ”Vi ska ta bort indexeringen av elskatten” (14 december 2026)",
        publisher: "Tidningen Energi",
        url: "https://www.energi.se/artiklar/2026/december-2026/carl-oskar-bohlin-vi-ska-ta-bort-indexeringen-av-elskatten/",
      },
      {
        title:
          "Energiministerns besked: Indexeringen av elskatt stoppas (TT, 13 december 2026)",
        publisher: "Ny Teknik",
        url: "https://www.nyteknik.se/energi/energiministerns-besked-indexeringen-av-elskatt-stoppas/4522247",
      },
      {
        title:
          "Villaägarna: ”Våra medlemmar är förtvivlade” (14 december 2026)",
        publisher: "TV4 Nyheterna",
        url: "https://tv4.se/artikel/2bQHCI9EXefrWx7iPbc4Od/sa-lite-tjaenar-du-pa-bohlins-skattesaenkning",
      },
      {
        title:
          "Genomför tillfällig sänkning av elskatt och moms – utöver slopad indexering (14 december 2026)",
        publisher: "Energiföretagen Sverige",
        url: "https://www.energiforetagen.se/pressrum/nyheter/2026/december/genomfor-tillfallig-sankning-av-elskatt-och-moms--utover-slopad-indexering/",
      },
      {
        title:
          "Slopad indexering av energiskatten på el (promemoria Fi2026/00776, mars 2026)",
        publisher: "Regeringen",
        url: "https://regeringen.se/rattsliga-dokument/departementsserien-och-promemorior/2026/03/slopad-indexering-av-energiskatten-pa-el/",
      },
      {
        title: "Skatt på el – skattesats för 2027 och tidigare år",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/energiskatter/skattpael",
      },
      {
        title:
          "Mikroproduktion av förnybar el privat – bostad (ingen energiskatt på solel under 500 kW)",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/inkomsterfranbostad/mikroproduktionavfornybarelprivatbostad.4.12815e4f14a62bc048f41a7.html",
      },
      {
        title:
          "Statens budget 2027 – Rambeslutet (betänkande 2026/27:FiU1, motioner om elskatten och inkomstberäkning för skatt på elektrisk kraft)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/betankande/statens-budget-2027-rambeslutet_he01fiu1/",
      },
      {
        title:
          "Budgetbråk: SD nobbar M, KD och L:s förslag – vill förhandla om extra ändringsbudget efter nyår",
        publisher: "TV4 Nyheterna",
        url: "https://www.tv4.se/artikel/2ZYYqgmRXucC7iRI4iE0i1/budgetbrak-sd-nobbar-m-kd-och-l-s-foerslag",
      },
      {
        title:
          "Bohlin bjuder in Dadgostar till elpriskris-möte (Anderssons krav på sänkt elskatt, 11 december 2026)",
        publisher: "TV4 Nyheterna",
        url: "https://www.tv4.se/artikel/4v1w6CE1Q4krODYM5CT56g/bohlin-bjuder-in-dadgostar-till-elpriskris-moete-tackat-ja",
      },
    ],
  },
  {
    slug: "sankt-elskatt-2027-elskatten-hojs-36-2-ore",
    status: "published",
    title:
      "Blir det sänkt elskatt 2027? Elskatten höjs till 36,2 öre – här är vad partierna vill",
    excerpt:
      "Elskatten höjs 2027 med 0,2 öre till 36,2 öre per kilowattimme, eller 45,25 öre inklusive moms. Samtidigt kräver Socialdemokraterna sänkt elskatt mitt i elpriskrisen, och energiminister Carl-Oskar Bohlin säger att han inte har några nya skattebesked. Här är hur mycket elskatten är, varför den räknas upp varje år och vad som krävs för en sänkning.",
    category: "Energipolitik",
    publishedAt: "2026-12-12",
    updatedAt: "2026-12-12",
    readTimeMin: 6,
    image: {
      src: "/news/sankt-elskatt-2027-elskatten-hojs-36-2-ore-grafik.jpg",
      alt: "Grafik med en tecknad vinterkväll där ett rött hus med tända fönster och elstolpar syns i snön, ett stapeldiagram över elskatten 2022–2027 och nyckeltal: elskatten blir 36,2 öre per kWh 2027, 45,25 öre med moms, cirka 50 kronor mer om året för en villa som använder 20 000 kWh, och Danmarks elafgift är 0,8 danska öre per kWh 2026–2027",
      credit: "Grafik: Optimera Energi · Källa: Skatteverket, Skattestyrelsen (Danmark)",
    },
    searchPhrases: [
      "sänkt elskatt 2027",
      "elskatten höjs 2027",
      "hur mycket är elskatten",
      "elskatt per kwh",
      "elskatt inkl moms",
      "hur mycket har elskatten höjts sedan 2022",
      "vad är indexering av elskatten",
      "elskatt eu miniminivå",
      "elskatten i danmark",
    ],
    sources: [
      {
        title: "Skatt på el – skattesats för 2027 och tidigare år",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/energiskatter/skattpael",
      },
      {
        title: "Mikroproduktion av förnybar el privat – bostad (ingen energiskatt på solel under 500 kW)",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/inkomsterfranbostad/mikroproduktionavfornybarelprivatbostad.4.12815e4f14a62bc048f41a7.html",
      },
      {
        title: "Promemoria: Slopad indexering av energiskatten på el (mars 2026)",
        publisher: "Regeringen",
        url: "https://regeringen.se/rattsliga-dokument/departementsserien-och-promemorior/2026/03/slopad-indexering-av-energiskatten-pa-el/",
      },
      {
        title: "Statens budget 2027 – Rambeslutet (betänkande 2026/27:FiU1, motioner och reservation om elskatten)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/betankande/statens-budget-2027-rambeslutet_he01fiu1/",
      },
      {
        title: "Votering om budgetens ramar, FiU1 punkt 2, 9 december 2026 (resultat per parti)",
        publisher: "Sveriges riksdag",
        url: "https://data.riksdagen.se/voteringlista/?rm=2026%2F27&bet=FiU1&punkt=2&gruppering=parti&utformat=html",
      },
      {
        title: "Elskatten höjs vid årsskiftet – ny nivå fastställd",
        publisher: "Nyheter24",
        url: "https://nyheter24.se/nyheter/ekonomi/privatekonomi/1529764-elskatten-hojs-vid-arsskiftet-ny-niva-faststalld",
      },
      {
        title: "Andersson kräver sänkt elskatt (TT, 11 december 2026)",
        publisher: "Upsala Nya Tidning",
        url: "https://www.unt.se/ekonomi/politik/artikel/andersson-kraver-sankt-elskatt/r0ene7dj",
      },
      {
        title: "Bohlin: Inga nya besked om sänkt elskatt (TT, 10 december 2026)",
        publisher: "Fokus",
        url: "https://www.fokus.se/nyheter/bohlin-inga-nya-besked-om-sankt-elskatt/",
      },
      {
        title: "Midlertidig nedsættelse af elafgiften i 2026 og 2027",
        publisher: "Skattestyrelsen (Danmark)",
        url: "https://skat.dk/erhverv/afgifter-paa-varer-og-ydelser-punktafgifter/nyhedsbrev-afgifter/midlertidig-nedsaettelse-af-elafgiften-i-2026-og-2027",
      },
      {
        title: "Rådets direktiv 2003/96/EG om beskattning av energiprodukter och elektricitet (minimiskattenivåer, tabell C)",
        publisher: "EUR-Lex",
        url: "https://eur-lex.europa.eu/legal-content/SV/TXT/HTML/?uri=CELEX:32003L0096",
      },
    ],
  },
  {
    slug: "vem-ar-energiminister-carl-oskar-bohlin-svar-vinter-elpriser",
    status: "published",
    title:
      "Vem är energiminister? Carl-Oskar Bohlin tar över – och varnar för en ”mycket, mycket svår vinter”",
    excerpt:
      "Vem är energiminister i Sverige? Sedan den 4 december är det Carl-Oskar Bohlin (M), som tog över efter Ebba Busch (KD) när den nya regeringen tillträdde. Hans första besked är att vintern blir svår och att elkonsumenterna behöver stöd på kort sikt. Här är vad regeringens energipolitik innebär enligt regeringsförklaringen, vad som redan är beslutat om elstöd och vad som fortfarande är öppet.",
    category: "Energipolitik",
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-14",
    readTimeMin: 5,
    image: {
      src: "/news/vem-ar-energiminister-carl-oskar-bohlin-svar-vinter-elpriser-grafik.jpg",
      alt: "Grafik med en tecknad vinterkväll där ett kärnkraftverk och havsbaserade vindkraftverk syns vid horisonten, med nyckeltal: Carl-Oskar Bohlin tillträdde som energiminister den 4 december, budgetuppgörelsen har 2 miljarder kronor till elstöd 2027, och snittpriset den 1–9 december var 2,90 kronor per kWh i elområde 4 och 1,87 kronor i elområde 3",
      credit: "Grafik: Optimera Energi · Källa: Regeringen, TT, Nord Pool",
    },
    searchPhrases: [
      "vem är energiminister",
      "vem är energiminister i sverige",
      "vem är sveriges energiminister",
      "energiminister 2026",
      "energiminister bohlin",
      "förra energiministern",
      "regeringens energipolitik",
      "regeringsförklaringen 2026",
      "regeringen om elpriserna",
    ],
    sources: [
      {
        title: "Regeringsförklaringen den 4 december 2026",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/tal/2026/12/regeringsforklaringen-den-4-december-2026/",
      },
      {
        title: "Energi – ansvariga statsråd (Carl-Oskar Bohlin, energiminister)",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/regeringens-politik/energi/",
      },
      {
        title: "Carl-Oskar Bohlin blir ny energiminister (4 december 2026)",
        publisher: "Energiföretagen Sverige (tidningen Energi)",
        url: "https://www.energi.se/artiklar/2026/december-2026/carl-oskar-bohlin-blir-ny-energiminister/",
      },
      {
        title: "Nya regeringen: här är alla ministrar (december 2026)",
        publisher: "Företagarna",
        url: "https://www.foretagarna.se/nyheter/riks/2026/december/nya-regeringen-har-ar-alla-ministrar/",
      },
      {
        title: "Bohlin om elpriserna: ”Mycket, mycket svår vinter” (8 december 2026)",
        publisher: "TV4 Nyheterna",
        url: "https://www.tv4.se/just-nu/Nava8TM3pYFFnLoR791eu/bohlin-om-elpriserna-mycket-mycket-svar-vinter",
      },
      {
        title: "Besked om kärnkraft och elbilspremie – men inget konkret om AI eller ingenjörer (4 december 2026)",
        publisher: "Ny Teknik",
        url: "https://www.nyteknik.se/samhaelle/besked-om-kaernkraft-och-elbilspremie-men-inget-konkret-om-ai-eller-ingenjoerer/4520043",
      },
      {
        title: "S kräver ytterligare miljarder i elstöd: ”Bör ske utan dröjsmål” (TT, 8 december 2026)",
        publisher: "Ny Teknik",
        url: "https://www.nyteknik.se/energi/s-kraever-ytterligare-miljarder-i-elstoed-boer-ske-utan-droejsmal/4520782",
      },
      {
        title: "Statens budget 2027 – Rambeslutet (betänkande 2026/27:FiU1, beslut 9 december 2026)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/betankande/statens-budget-2027-rambeslutet_he01fiu1/",
      },
      {
        title: "Frågor och svar om högkostnadsskyddet för el",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-hogkostnadsskyddet-for-el/",
      },
      {
        title: "Day-ahead-priser per elområde, 1–9 december 2026",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-12-09&currency=SEK&aggregation=Daily&deliveryAreas=SE1,SE2,SE3,SE4",
      },
    ],
  },
  {
    slug: "nytt-elstod-2027-budgeten-2-miljarder-riksdagen-9-december",
    status: "published",
    title:
      "Nytt elstöd 2027: riksdagen sa ja till budgeten med 2 miljarder – men hur mycket blir det?",
    excerpt:
      "Blir det ett nytt elstöd 2027? Pengarna finns i budgeten: cirka 2 miljarder kronor till elstöd, som tillägg till övergångsbudgeten, och riksdagen sa ja till budgetens ramar onsdagen den 9 december. Hur stödet ska räknas och hur mycket varje hushåll får är däremot inte bestämt. Här är vad partierna föreslår, vad som gäller för november och december och vad EU:s besked om flaskhalspengarna betyder.",
    category: "Stöd & avdrag",
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-14",
    readTimeMin: 6,
    image: {
      src: "/news/nytt-elstod-2027-budgeten-2-miljarder-riksdagen-9-december-grafik.jpg",
      alt: "Grafik med stapeldiagram över spotpriset i elområde 3 och 4 mot gränsen 1,50 kronor per kWh: 0,82 och 1,57 kronor i oktober, 1,85 och 2,64 i november och 1,93 och 3,04 under 1–6 december 2026. Nyckeltal: 2 miljarder kronor till elstöd 2027 i budgetuppgörelsen, riksdagen sa ja till budgetens ramar 9 december och stödet för november blir 35 öre per kWh i elområde 3 och 1,14 kronor i elområde 4",
      credit: "Grafik: Optimera Energi · Källa: Nord Pool, Regeringen, Sveriges riksdag",
    },
    searchPhrases: [
      "nytt elstöd 2027",
      "nya elstödet hur mycket",
      "övergångsbudget elstöd",
      "elstöd budget",
      "när röstar riksdagen om budgeten",
      "elstöd december 2026",
      "elstöd januari februari",
      "när betalas elstödet ut 2027",
    ],
    sources: [
      {
        title: "Tidöpartierna överens om budgeten – elstöd på två miljarder kronor (TT, 4 december 2026)",
        publisher: "Ny Teknik",
        url: "https://www.nyteknik.se/samhaelle/tidoepartierna-oeverens-om-budgeten-elstoed-pa-tva-miljarder-kronor/4519993",
      },
      {
        title: "Elisabeth Svantesson: Regeringen överens om budgeten (5 december 2026)",
        publisher: "TV4 Nyheterna",
        url: "https://www.tv4.se/artikel/5UbeA7YdliEsAG0ZDUPwM6/svantessons-besked-om-budgeten-regeringen-oeverens",
      },
      {
        title: "Klart med nytt stöd – miljarder på väg till hushållen (4 december 2026)",
        publisher: "Nu.se",
        url: "https://nu.se/klart-med-nytt-stod-miljarder-pa-vag-till-hushallen/",
      },
      {
        title: "Budgetmotion 2027 (motion 2026/27:2981 av Mattias Karlsson m.fl., M, KD, L)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/motion/budgetmotion-2027_he022981/",
      },
      {
        title: "Utgiftsområde 21 Energi (motion 2026/27:2799 av Martin Kinnunen m.fl., SD)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/motion/utgiftsomrade-21-energi_he022799/",
      },
      {
        title: "Statens budget 2027 – Rambeslutet (betänkande 2026/27:FiU1, beslut 9 december 2026)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/betankande/statens-budget-2027-rambeslutet_he01fiu1/",
      },
      {
        title: "Förordning (2026:502) om elstöd till konsumenter för januari–februari 2026",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-2026502-om-elstod-till-konsumenter_sfs-2026-502/",
      },
      {
        title: "Frågor och svar om högkostnadsskyddet för el (med stödet för oktober och november)",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-hogkostnadsskyddet-for-el/",
      },
      {
        title: "Day-ahead-priser per elområde, oktober och november samt 1–6 december 2026",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-12-06&currency=SEK&aggregation=Monthly&deliveryAreas=SE1,SE2,SE3,SE4",
      },
      {
        title: "Sverige får behålla elmiljarderna – men EU säger nej till elstöd (december 2026)",
        publisher: "Företagarna",
        url: "https://www.foretagarna.se/nyheter/riks/2026/december/sverige-far-behalla-elmiljarderna--men-eu-sager-nej-till-elstod/",
      },
    ],
  },
  {
    slug: "hur-mycket-hojs-elnatsavgiften-2027-vattenfall-ellevio",
    status: "published",
    title:
      "Hur mycket höjs elnätsavgiften 2027? Vattenfall och Ellevio höjer runt 5 procent – så mycket blir det för villan",
    excerpt:
      "Hur mycket höjs elnätsavgiften 2027? Vattenfall höjer med i snitt 5 procent och Ellevio med 4,8 procent den 1 januari. För en villa med elvärme blir det omkring 50–70 kronor mer i månaden, enligt bolagens egna exempel. Här är prislistorna, varför elnätsavgiften höjs trots att Svenska kraftnät sänker sina avgifter med flaskhalsintäkter, och vad du själv kan påverka.",
    category: "Elpriser",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    readTimeMin: 6,
    image: {
      src: "/news/hur-mycket-hojs-elnatsavgiften-2027-vattenfall-ellevio-grafik.jpg",
      alt: "Grafik med en tecknad vinterkväll, elstolpar och upplysta villor, med nyckeltal: Vattenfall höjer elnätsavgiften med i snitt 5 procent och Ellevio med 4,8 procent den 1 januari 2027. En villa med 20 A och 20 000 kWh får betala 810 kronor mer per år hos Vattenfall, och elnätsbolagens intäktsramar för 2024–2027 höjdes från 168 till 270 miljarder kronor",
      credit: "Grafik: Optimera Energi · Källa: Vattenfall Eldistribution, Ellevio, Konkurrensverket",
    },
    searchPhrases: [
      "hur mycket höjs elnätsavgiften",
      "ellevio höjer elnätsavgiften",
      "vattenfall elnätsavgift 2027",
      "vattenfall höjer elnätsavgift",
      "höjd elnätsavgift",
      "varför höjs elnätsavgiften",
      "kan man byta elnätsbolag",
      "elnätsavgift villa",
    ],
    sources: [
      {
        title: "Din elnätsavgift höjs 2027 – här är förklaringen (30 november 2026)",
        publisher: "Ellevio",
        url: "https://www.ellevio.se/nyheter/nyheter/din-elnatsavgift-hojs-2027--har-ar-forklaringen/",
      },
      {
        title: "Säkringsabonnemang 16–63 A: prislistor för 2026 och 2027",
        publisher: "Vattenfall Eldistribution",
        url: "https://www.vattenfalleldistribution.se/abonnemang-och-avgifter/avtal-och-avgifter/elnatsavgifter/sakringsabonnemang-16-63a/",
      },
      {
        title: "Egen elproduktion 2027, privat: ersättning för inmatning (pdf)",
        publisher: "Vattenfall Eldistribution",
        url: "https://www.vattenfalleldistribution.se/globalassets/1.-privat/abonnemang-och-avgifter/om-avtal-och-avgifter/ersattning-och-avgifter-elproduktion/ersattning-egen-elproduktion-privat-2027-01-01.pdf",
      },
      {
        title: "Elpriset stiger – Vattenfall höjer elnätsavgiften (26 november 2026)",
        publisher: "Aftonbladet",
        url: "https://www.aftonbladet.se/nyheter/a/8Pmrwr/vattenfall-hojer-elnatsavgiften",
      },
      {
        title: "E.ON kommenterar: Rätt att flaskhalsintäkterna kommer elnätskunderna till del (1 oktober 2026)",
        publisher: "E.ON Sverige via TT",
        url: "https://via.tt.se/pressmeddelande/4575218/eon-kommenterar-ratt-att-flaskhalsintakterna-kommer-elnatskunderna-till-del",
      },
      {
        title: "Frågor och svar om elnätsreglering och elnätsavgifter",
        publisher: "Energimarknadsinspektionen",
        url: "https://ei.se/konsument/el/elnatsavgiften-och-elnatsreglering/fragor-och-svar-om-elnatsreglering-och-elnatsavgifter",
      },
      {
        title: "Prisbildningen på elnätsmarknaden (Analys i korthet 2026:3)",
        publisher: "Konkurrensverket",
        url: "https://www.konkurrensverket.se/globalassets/dokument/informationsmaterial/rapporter-och-broschyrer/analys-i-korthet/analys-i-korthet_2026-3.pdf",
      },
      {
        title: "Så ska elnätsavgifterna bromsas (TT, 2 november 2026)",
        publisher: "TV4 Nyheterna",
        url: "https://www.tv4.se/artikel/tt-261102-elnatsavgift1-6ffc0cdc/sa-ska-elnatsavgifterna-bromsas",
      },
      {
        title: "Så mycket höjs din elräkning 2027 – bolag för bolag (2 december 2026)",
        publisher: "Nu.se",
        url: "https://nu.se/sa-mycket-hojs-din-elrakning-2027-bolag-for-bolag/",
      },
    ],
  },
  {
    slug: "ny-elbilspremie-2027-36-000-kronor-oavsett-inkomst",
    status: "published",
    title:
      "Blir det en ny elbilspremie 2027? M, KD och L föreslår 36 000 kronor oavsett inkomst och bostadsort",
    excerpt:
      "Blir det en ny elbilspremie 2027? Inget är beslutat. I en gemensam budgetmotion föreslår M, KD och L 1 000 kronor i månaden i tre år till den som köper eller leasar en ny elbil för högst 550 000 kronor – utan krav på inkomst eller bostadsort. I överenskommelsen inför en ny regering med C står att elbilspremien ska breddas. Här är förslagen, vilka villkor som gäller för dagens premie och vad det betyder om du funderar på elbil.",
    category: "Stöd & avdrag",
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
    readTimeMin: 6,
    image: {
      src: "/news/ny-elbilspremie-2027-36-000-kronor-oavsett-inkomst-foto.jpg",
      alt: "Genererad bild av en elbil som laddas vid en Zaptec-laddbox på en villavägg med nyckeltal. Blir det en ny elbilspremie 2027? M, KD och L föreslår 36 000 kronor på tre år för nya bilar upp till 550 000 kronor som skaffas 2027–2028. Dagens premie ger 46 800 kronor på landsbygden under en inkomstgräns, 46 procent av 28 262 ansökningar fick avslag fram till 15 november och C vill utreda en bilbonus på 50 000 kronor",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Sveriges riksdag, Naturvårdsverket",
    },
    searchPhrases: [
      "ny elbilspremie 2027",
      "elbilspremie 2027",
      "elbilspremie ny regering",
      "ny regering elbil",
      "elbilspremie leasing",
      "elbilspremie begagnad bil",
      "elbilspremie 2026 inkomst",
      "elbilspremien villkor",
    ],
    sources: [
      {
        title: "Budgetmotion 2027 (motion 2026/27:2981 av Mattias Karlsson m.fl., M, KD, L)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/motion/budgetmotion-2027_he022981/",
      },
      {
        title: "Regeringens inriktning – utgångspunkter (inriktningsöverenskommelse mellan M, C, KD och L)",
        publisher: "Centerpartiet",
        url: "https://www.centerpartiet.se/download/18.4e79d75f1a217be647248f6/1795796828079/Inriktningoverenskommelse.pdf",
      },
      {
        title: "Villkor för elbilspremien",
        publisher: "Naturvårdsverket",
        url: "https://www.naturvardsverket.se/bidrag/elbilspremien/villkor-for-elbilspremien/",
      },
      {
        title: "Om elbilspremien – statistik över ansökningar 18 mars–15 november 2026",
        publisher: "Naturvårdsverket",
        url: "https://www.naturvardsverket.se/bidrag/elbilspremien/om-elbilspremien/",
      },
      {
        title: "Klimat och energi (motion 2026/27:2535 av Rickard Nordin m.fl., C)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/motion/klimat-och-energi_he022535/",
      },
      {
        title: "En budget som tar Sverige på allvar (motion 2026/27:2942 av Magdalena Andersson m.fl., S)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/motion/en-budget-som-tar-sverige-pa-allvar_he022942/",
      },
      {
        title: "Miljöpartiets budgetmotion för 2027 (motion 2026/27:2940 av Amanda Lind m.fl., MP)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/motion/miljopartiets-budgetmotion-for-2027-_he022940/",
      },
      {
        title: "Transporteffektivt och hållbart samhälle (motion 2026/27:2172 av Malin Östh m.fl., V)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/motion/transporteffektivt-och-hallbart-samhalle_he022172/",
      },
      {
        title: "Sverigedemokraternas budgetmotion 2027 – Full fart framåt (motion 2026/27:2924 av Jimmie Åkesson, SD)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/motion/sverigedemokraternas-budgetmotion-2027-full-fart_he022924/",
      },
      {
        title: "Så fungerar skattereduktionen för grön teknik",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik/safungerarskattereduktionenforgronteknik.4.676f4884175c97df4192870.html",
      },
    ],
  },
  {
    slug: "kommer-60-oringen-tillbaka-centerpartiet-kristersson-regering",
    status: "published",
    title:
      "Kommer 60-öringen tillbaka? C vill återinföra den – och kan bli regeringsparti med Kristersson",
    excerpt:
      "Kommer 60-öringen tillbaka? Inget är beslutat. Skattereduktionen för såld solel slopades den 1 januari 2026, och Centerpartiet vill återinföra den. Nu rekommenderar C-ledningen att partiet röstar ja till Ulf Kristersson (M) som statsminister den 30 november och går in i en fyrpartiregering med M, KD och L – tre partier som svarade nej till att återinföra 60-öringen före valet. Här är vad som är känt, vad skattereduktionen var värd och vad det betyder för solcellskalkylen.",
    category: "Stöd & avdrag",
    publishedAt: "2026-11-27",
    updatedAt: "2026-11-27",
    readTimeMin: 7,
    image: {
      src: "/news/kommer-60-oringen-tillbaka-centerpartiet-kristersson-regering-foto.jpg",
      alt: "Genererad bild av en vit villa med solceller på taket med nyckeltal. Kommer 60-öringen tillbaka? Riksdagen röstar den 30 november om Ulf Kristersson som statsminister för M, C, KD och L. I Ny Tekniks valenkät svarade C ja till att återinföra 60-öringen och M, KD och L nej. Den högsta skattereduktionen var 18 000 kronor per år",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Skatteverket, Ny Teknik, Sveriges riksdag",
    },
    searchPhrases: [
      "kommer 60 öringen tillbaka",
      "återinföra 60 öringen",
      "60 öringen beslut",
      "blir kristersson statsminister",
      "när röstar riksdagen om kristersson",
      "vad händer om kristersson blir statsminister",
      "förtroenderådet centerpartiet",
      "fyrpartiregering",
    ],
    sources: [
      {
        title: "Mikroproduktion av förnybar el – privatbostad (skattereduktionen försvinner från 1 januari 2026)",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/inkomsterfranbostad/mikroproduktionavfornybarelprivatbostad.4.12815e4f14a62bc048f41a7.html",
      },
      {
        title: "Talmannen lägger fram Ulf Kristersson (M) som förslag till statsminister (24 november 2026)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/aktuellt/aktuelltnotiser/2026/nov/24/talmannen-lagger-fram-ulf-kristersson-m-som_cmsb026a253-0745-4baf-835b-ad90ad447402sv/",
      },
      {
        title: "Så bildas regeringen",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/sa-fungerar-riksdagen/demokrati/sa-bildas-regeringen/",
      },
      {
        title: "Den nya riksdagen efter valet (mandatfördelningen)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/aktuellt/aktuelltnotiser/2026/sep/19/den-nya-riksdagen-efter-valet_cmsad780a37-f1ae-4d47-a4a7-b6ea2a69a21esv/",
      },
      {
        title: "Centerpartiets partistyrelse och riksdagsgrupp rekommenderar förtroenderådet att ställa sig bakom att rösta grönt i tredje statsministeromröstningen (26 november 2026)",
        publisher: "Centerpartiet",
        url: "https://www.centerpartiet.se/nyheter/arkiv-2026/2026-11-26-centerpartiets-partistyrelse-och-riksdagsgrupp-rekommenderar-fortroenderadet-att-stalla-sig-bakom-att-rosta-gront-i-tredje-statsministeromrostningen",
      },
      {
        title: "Besked från Centerpartiet: Partistyrelse säger ja till Kristersson-regering (26 november 2026)",
        publisher: "Ny Teknik",
        url: "https://www.nyteknik.se/samhaelle/besked-fran-centerpartiet-partistyrelse-saeger-ja-till-kristersson-regering/4517387",
      },
      {
        title: "Partiernas energipolitik inför valet 2026",
        publisher: "Elbruk",
        url: "https://www.elbruk.se/blogg/partiernas-energipolitik-2026",
      },
      {
        title: "Centerpartiets förtroenderåd möts på söndag (26 november 2026)",
        publisher: "Aftonbladet",
        url: "https://www.aftonbladet.se/nyheter/a/3BJWOL/centerpartiets-fortroenderad-mots-pa-sondag",
      },
      {
        title: "Åkesson: Beredd att tolerera Kristersson-regering (24 november 2026)",
        publisher: "EFN",
        url: "https://efn.se/akesson-beredd-att-tolerera-kristersson-regering",
      },
      {
        title: "SD vill sänka hushållens utgifter med nytt elstöd (TT, 25 november 2026)",
        publisher: "Omni",
        url: "https://omni.se/sd-vill-sanka-hushallens-utgifter-med-nytt-elstod/a/BrRpp9",
      },
    ],
  },
  {
    slug: "vem-far-elstod-2026-regler-flytt-lagenhet-fritidshus",
    status: "published",
    title:
      "Vem får elstöd 2026? Förslaget på remiss: elnätsavtalet sista dagen i månaden avgör – och stödet har ett tak",
    excerpt:
      "Vem får elstöd 2026? Enligt regeringens förslag till förordning, som skickades på remiss den 23 november, går stödet för oktober–december till den som har ett elnätsavtal för bostaden den sista dagen i månaden. Reglerna avgör också hur det nya elstödet fungerar för den som har flyttat, bor i lägenhet eller har fritidshus, och enligt promemorian kan Kronofogden ta pengarna. Här är reglerna, läget för november och vad som återstår innan regeringen tar ställning.",
    category: "Stöd & avdrag",
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-24",
    readTimeMin: 7,
    image: {
      src: "/news/vem-far-elstod-2026-regler-flytt-lagenhet-fritidshus-foto.jpg",
      alt: "Genererad bild av ett bostadsområde med tända fönster i skymningen med nyckeltal. Enligt regeringens förslag till elstöd för oktober–december 2026 får den som har elnätsavtalet den 30 november stödet för hela novembers förbrukning. Stöd ges för 90 procent av förbrukningen, taket är 5 000 kWh i månaden per uttagspunkt, och snittpriset i elområde 3 var 1,75 kronor per kWh den 1–24 november, över gränsen 1,50 kronor",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Regeringen, Nord Pool",
    },
    searchPhrases: [
      "vem får elstöd 2026",
      "hur fungerar nya elstödet",
      "regler elstöd 2026",
      "elstöd om man flyttat",
      "elstöd om man bor i lägenhet",
      "får bostadsrättsföreningar elstöd",
      "får man elstöd för fritidshus",
      "elstöd dödsbo",
      "tar kronofogden elstöd",
    ],
    sources: [
      {
        title: "Remiss av promemoria och utkast till förordning om elstöd till konsumenter för oktober–december 2026, KN2026/02195 (23 november 2026)",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/remisser/2026/11/remiss-av-promemoria-och-utkast-till-forordning-om-elstod-till-konsumenter-for-oktoberdecember-2026/",
      },
      {
        title: "Promemoria: Elstöd till konsumenter för oktober–december 2026 (KN2026/02195)",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/contentassets/d581053ed819488491c1a6d08eee33ac/elstod-till-konsumenter-for-oktoberdecember-2026.pdf",
      },
      {
        title: "Utkast till förordning om elstöd till konsumenter för oktober–december 2026",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/contentassets/d581053ed819488491c1a6d08eee33ac/utkast-till-forordning-om-elstod-till-konsumenter-for-oktoberdecember-2026.pdf",
      },
      {
        title: "Frågor och svar om högkostnadsskyddet för el (publicerad 9 november 2026)",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-hogkostnadsskyddet-for-el/",
      },
      {
        title: "Utbetalning av elstöd 2026 (elstödet för januari–februari 2026, uppdaterad 4 november 2026)",
        publisher: "Försäkringskassan",
        url: "https://www.forsakringskassan.se/privatperson/utbetalning-av-elstod-2026",
      },
      {
        title: "Day-ahead-priser per elområde, 1–24 november 2026",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-11-24&currency=SEK&aggregation=Monthly&deliveryAreas=SE1,SE2,SE3,SE4",
      },
      {
        title: "Elpriset kan nå över 2,50 kronor även i norra Sverige – kraftig prisuppgång väntas (23 november 2026)",
        publisher: "Fjordkraft Företag",
        url: "https://www.mynewsdesk.com/se/fjordkraft/pressreleases/elpriset-kan-naa-oever-250-kronor-aeven-i-norra-sverige-kraftig-prisuppgaang-vaentas-3481593",
      },
      {
        title: "Bättre ekonomi med rätt anläggningsstorlek (elanvändning i en villa med och utan elvärme)",
        publisher: "Energimyndigheten",
        url: "https://www.energimyndigheten.se/effektiv-energianvandning/guider/solelportalen/hur-stor-anlaggning-passar-mig/battre-ekonomi-med-ratt-anlaggningsstorlek/",
      },
      {
        title: "Ringhals 4 återstartar (uppdaterad 23 november 2026)",
        publisher: "Vattenfall",
        url: "https://group.vattenfall.com/se/nyheter-och-press/nyheter/2026/ringhals-4-aterstartar-24-november",
      },
    ],
  },
  {
    slug: "blir-det-elstod-2027-hogkostnadsskyddet-upphor-elomrade-3-november",
    status: "published",
    title:
      "Blir det elstöd 2027? Inget beslut – skyddet upphör vid nyår, men elområde 3 ser ut att få stöd för november",
    excerpt:
      "Blir det elstöd 2027? Som läget är nu blir det inget. Övergångsbudgeten som finansminister Elisabeth Svantesson (M) lade fram den 12 november förlänger inte regeringens högkostnadsskydd, som upphör vid årsskiftet, och ett nytt elstöd blir en fråga för nästa regering. För november ser hushållen i elområde 3, där Stockholm ligger, däremot ut att få stöd för första gången i år. Här är vad som gäller, hur mycket elstöd område 3 kan få och om det kommer ett nytt elstöd.",
    category: "Stöd & avdrag",
    publishedAt: "2026-11-21",
    updatedAt: "2026-11-21",
    readTimeMin: 7,
    image: {
      src: "/news/blir-det-elstod-2027-hogkostnadsskyddet-upphor-elomrade-3-november-foto.jpg",
      alt: "Genererad bild av ett vardagsrum en snöig vinterkväll med nyckeltal. Regeringens högkostnadsskydd för el gäller till och med 31 december 2026, och för 2027 finns inget beslut. Snittpriset 1–21 november 2026 var 1,76 kronor per kWh i elområde 3, 2,67 kronor i elområde 4 och 0,37 kronor i elområde 1 och 2, mot gränsen 1,50 kronor",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Regeringen, Nord Pool",
    },
    searchPhrases: [
      "blir det elstöd 2027",
      "blir det något elstöd 2027",
      "elstöd 2027",
      "får man elstöd 2027",
      "kommer det ett nytt elstöd",
      "hur mycket elstöd får område 3",
      "elstöd stockholm",
      "elstöd vinter 2027",
      "sänkt elskatt och högkostnadsskydd",
    ],
    sources: [
      {
        title: "Frågor och svar om högkostnadsskyddet för el (publicerad 9 november 2026)",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-hogkostnadsskyddet-for-el/",
      },
      {
        title: "Budgetpropositionen för 2027 (prop. 2026/27:1), utgiftsområde 21 Energi",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/contentassets/8fc046c8c0af47b487c3263425c3780a/utgiftsomrade-21-energi.pdf",
      },
      {
        title: "Förslag till statens budget för 2027, finansplan m.m. (prop. 2026/27:1, bilaga 1: budgetens inkomster 2027)",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/contentassets/8fc046c8c0af47b487c3263425c3780a/forslag-till-statens-budget-for-2027-finansplan-kapitel-1-12-bilagor-1-5.pdf",
      },
      {
        title: "Inget elstöd efter nyår: ”Upp till en ny regering” (TT, 12 november 2026)",
        publisher: "Kristianstadsbladet",
        url: "https://www.kristianstadsbladet.se/nyheter/inget-elstod-efter-nyar-upp-till-en-ny-regering/",
      },
      {
        title: "Day-ahead-priser per elområde, månadssnitt 2025–2026 och 1–21 november 2026",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-11-21&currency=SEK&aggregation=Monthly&deliveryAreas=SE1,SE2,SE3,SE4",
      },
      {
        title: "Bixias vinterprognos: Dyr vinter väntar – elpriset nästan tre gånger högre i syd än i norr (17 november 2026)",
        publisher: "Bixia",
        url: "https://news.cision.com/se/bixia/r/bixias-vinterprognos--dyr-vinter-vantar---elpriset-nastan-tre-ganger-hogre-i-syd-an-i-norr,c4424996",
      },
      {
        title: "SD:s krav – för att pressa elpriserna (20 november 2026)",
        publisher: "Expressen",
        url: "https://www.expressen.se/nyheter/politik/sds-krav-for-att--pressa-elpriserna/",
      },
      {
        title: "Partiernas energipolitik inför valet 2026",
        publisher: "Elbruk",
        url: "https://www.elbruk.se/blogg/partiernas-energipolitik-2026",
      },
      {
        title: "Talmannen har tagit emot rapport från Ulf Kristersson (M) (17 november 2026)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/aktuellt/aktuelltnotiser/2026/nov/17/talmannen-har-tagit-emot-rapport-fran-ulf_cms0e51d148-fb67-47ff-bd7d-05705c69738fsv/",
      },
      {
        title: "Talmannen möter partiföreträdare den 24 november (20 november 2026)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/aktuellt/aktuelltnotiser/2026/nov/20/talmannen-moter-partiforetradare-den-24-november_cms7a4814cd-5083-4349-93c6-9438679990c5sv/",
      },
    ],
  },
  {
    slug: "far-man-tillbaka-pengar-pa-elen-svenska-kraftnat-flaskhalsinkomster",
    status: "published",
    title:
      "Får man tillbaka pengar på elen? Svenska kraftnät vill återföra flaskhalsmiljarder till hårt drabbade elkunder",
    excerpt:
      "Kan man få tillbaka pengar på elen efter höstens höga priser i södra Sverige? Svenska kraftnäts generaldirektör Maja Lundbäck vill återföra delar av flaskhalsinkomsterna, som i år väntas bli minst 30 miljarder kronor, till de hushåll och företag som drabbas hårdast. Myndigheten ska utmana regelverket, men hur och hur mycket är inte klart. Här är vad förslaget innebär, vad som hände förra gången, vad Ebba Busch har sagt och vad som gäller för högkostnadsskyddet.",
    category: "Energipolitik",
    publishedAt: "2026-11-18",
    updatedAt: "2026-11-18",
    readTimeMin: 7,
    image: {
      src: "/news/far-man-tillbaka-pengar-pa-elen-svenska-kraftnat-flaskhalsinkomster-foto.jpg",
      alt: "Genererad bild av kraftledningar över en älvdal på hösten med nyckeltal. Svenska kraftnät väntar sig 30 miljarder kronor eller mer i flaskhalsinkomster 2026. Snittpriset 1–18 november 2026 var 0,32 kronor per kWh i elområde 1 och 2, 1,80 kronor i elområde 3 och 2,76 kronor i elområde 4",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Svenska kraftnät, Nord Pool",
    },
    searchPhrases: [
      "får man tillbaka pengar på elen",
      "när får vi tillbaka pengar på elen",
      "pengar tillbaka på elräkningen",
      "få tillbaka pengar för elen",
      "svenska kraftnät elstöd",
      "flaskhalsintäkter ebba busch",
      "nya elområden 2027",
      "ta bort elområden",
      "vilka partier vill ta bort elområden",
    ],
    sources: [
      {
        title: "”Vi vill återföra flaskhalsinkomster till hårt drabbade elkunder” (DN Debatt 13 november, publicerad på svk.se 16 november 2026)",
        publisher: "Svenska kraftnät",
        url: "https://www.svk.se/press-och-nyheter/nyheter/allmanna-nyheter/2026/vi-vill-aterfora-flaskhalsinkomster-till-hart-drabbade-elkunder/",
      },
      {
        title: "Day-ahead-priser per elområde, dygnssnitt 1–18 november 2026",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-11-18&currency=SEK&aggregation=Daily&deliveryAreas=SE1,SE2,SE3,SE4",
      },
      {
        title: "Användning av flaskhalsintäkter 2025 (Ei PM2026:01)",
        publisher: "Energimarknadsinspektionen",
        url: "https://ei.se/download/18.1128535519c985d003d168b/1772175289720/Anv%C3%A4ndning-av-flaskhalsint%C3%A4kter-2025-Ei-PM2026-01.pdf",
      },
      {
        title: "Ansökan om att finansiera ett stöd till elslutkunder genom intäkter från överbelastning (oktober 2022)",
        publisher: "Svenska kraftnät",
        url: "https://www.svk.se/siteassets/om-oss/vart-uppdrag/regeringsuppdrag/nodatgarder/ansokan-om-att-finansiera-ett-stod-till-elslutkund.pdf",
      },
      {
        title: "Användning av flaskhalsintäkter år 2023 (beslut 1 mars 2024)",
        publisher: "Energimarknadsinspektionen",
        url: "https://ei.se/download/18.49695d0118df2c18e1bcb4/1709289980289/Congestion-revenues-2024-Rapport-2024-anv%C3%A4ndning-av-flaskhalsint%C3%A4kter-%C3%A5r-2023.pdf",
      },
      {
        title: "Svenska kraftnät får i uppdrag att beräkna överskott av flaskhalsinkomster och föreslå hur de ska användas (1 september 2026)",
        publisher: "Regeringen",
        url: "https://regeringen.se/pressmeddelanden/2026/09/svenska-kraftnat-far-i-uppdrag-att-berakna-overskott-av-flaskhalsinkomster-och-foresla-hur-de-ska-anvandas/",
      },
      {
        title: "Frågor och svar om högkostnadsskyddet för el",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-hogkostnadsskyddet-for-el/",
      },
      {
        title: "”Nu tar vi steg mot färre elområden” (debattartikel 29 maj 2026)",
        publisher: "Regeringen",
        url: "https://regeringen.se/debattartiklar/2026/05/nu-tar-vi-steg-mot-farre-elomraden/",
      },
      {
        title: "Talmannen har tagit emot rapport från Ulf Kristersson (M) (17 november 2026)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/aktuellt/aktuelltnotiser/2026/nov/17/talmannen-har-tagit-emot-rapport-fran-ulf_cms0e51d148-fb67-47ff-bd7d-05705c69738fsv/",
      },
      {
        title: "Partiernas energipolitik inför valet 2026",
        publisher: "Elbruk",
        url: "https://www.elbruk.se/blogg/partiernas-energipolitik-2026",
      },
    ],
  },
  {
    slug: "forsmark-3-stopp-kortslutning-fyra-av-sex-reaktorer",
    status: "published",
    title:
      "Forsmark 3 stopp efter kortslutning – när startar den igen? Fyra av sex reaktorer står still",
    excerpt:
      "Forsmark 3 stoppades vid midnatt natten till lördagen den 14 november efter ett fel i en kabel till ett av reaktorns reservkylsystem. Därmed står fyra av Sveriges sex reaktorer still, och 4 485 megawatt kärnkraft saknas. Vattenfall räknar med att Forsmark 3 är tillbaka den 20 november, men i meddelandet till elbörsen kallas datumet osäkert. Här är läget reaktor för reaktor, när kärnkraften väntas tillbaka och vad stoppet kan betyda för elpriset.",
    category: "Elpriser",
    publishedAt: "2026-11-15",
    updatedAt: "2026-11-15",
    readTimeMin: 6,
    image: {
      src: "/news/forsmark-3-stopp-kortslutning-fyra-av-sex-reaktorer-foto.jpg",
      alt: "Genererad bild av ett kärnkraftverk vid kusten i solnedgång, med grafik över läget i kärnkraften den 15 november 2026: Forsmark 2 och Oskarshamn 3 är i drift, Forsmark 3 och Ringhals 4 planeras åter 20 november, Ringhals 3 den 27 november och Forsmark 1 på full effekt efter 3 december",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Vattenfall, OKG",
    },
    searchPhrases: [
      "forsmark 3 kortslutning",
      "forsmark 3 stopp",
      "när startar forsmark 3 igen",
      "forsmark 3 återstart",
      "när startar forsmark igen",
      "hur många reaktorer står stilla",
      "reaktorer ur drift",
      "kärnkraft sverige status",
    ],
    sources: [
      {
        title: "Forsmark 3 tillfälligt avställd (14 november 2026)",
        publisher: "Vattenfall",
        url: "https://group.vattenfall.com/se/nyheter-och-press/nyheter/2026/forsmark-3-tillfalligt-avstalld",
      },
      {
        title: "Marknadsmeddelanden (UMM) om otillgänglig kapacitet i Forsmark 1–3 och Ringhals 3–4, november 2026",
        publisher: "Nord Pool",
        url: "https://umm.nordpoolgroup.com/",
      },
      {
        title: "Control room: Production status O3",
        publisher: "OKG",
        url: "https://okg.se/en/our-business/control-room/",
      },
      {
        title: "Information från driften, vecka 46 (uppdaterad 9 november 2026)",
        publisher: "Svenska kraftnät",
        url: "https://www.svk.se/om-kraftsystemet/kraftsystemdata/information-fran-driften/",
      },
      {
        title: "Reaktorstopp på Forsmarks kärnkraftverk (14 november 2026)",
        publisher: "Upsala Nya Tidning",
        url: "https://unt.se/nyheter/osthammar/artikel/reaktorstopp-pa-forsmarks-karnkraftverk/rxqwyevj",
      },
      {
        title: "Forsmarkstopp – ännu högre elpriser väntas (TT, 14 november 2026)",
        publisher: "Sundsvalls Tidning",
        url: "https://www.st.nu/sverige/forsmarkstopp-kan-ge-dubbel-effekt-pa-elpriset",
      },
      {
        title: "JUST NU: Risk för rusande elpris – Forsmark 3 akutstoppad (14 november 2026)",
        publisher: "Skaraborgs Nyheter",
        url: "https://skaraborgsnyheter.se/ekonomi-och-naringsliv/just-nu-risk-for-rusande-elpris-forsmark-3-akutstoppad",
      },
      {
        title: "Day-ahead-priser per elområde, dygnssnitt 1–15 november 2026 (15 november preliminärt)",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-11-15&currency=SEK&aggregation=Daily&deliveryAreas=SE1,SE2,SE3,SE4",
      },
      {
        title: "Elisabeth Svantesson presenterar budget för 2027 (12 november 2026)",
        publisher: "Aktuell Hållbarhet",
        url: "https://www.aktuellhallbarhet.se/miljo-och-klimat/klimatpolitik/budget-utan-ny-politik-pengar-till-klimatklivet-kvar/",
      },
      {
        title: "Presentationsbilder från pressträff den 3 november 2026 om högkostnadsskyddets utformning",
        publisher: "Regeringskansliet",
        url: "https://www.regeringen.se/contentassets/47b2f5d87ff64cecb95afea2f98255dc/presentationsbilder-fran-presstraff-den-3-november-2026-om-hogkostnadsskyddets-utformning.pdf",
      },
    ],
  },
  {
    slug: "behover-man-soka-elstod-forsakringskassan-utbetalning-2027",
    status: "published",
    title:
      "Behöver man söka elstöd? Nej – Försäkringskassan betalar ut automatiskt, 48 kronor för en villa i oktober",
    excerpt:
      "Behöver man söka elstöd? Nej. Försäkringskassan betalar ut stödet automatiskt, samlat för oktober, november och december, under vårvintern 2027. Det beskedet gav regeringen den 3 november. För oktober blir det 48 kronor för en villa i elområde 4 som använder 10 000 kilowattimmar per år. Här är hur mycket elstöd man får tillbaka, hur det räknas per kWh och varför november kan ge mer – även i elområde 3.",
    category: "Stöd & avdrag",
    publishedAt: "2026-11-06",
    updatedAt: "2026-11-06",
    readTimeMin: 6,
    image: {
      src: "/news/behover-man-soka-elstod-forsakringskassan-utbetalning-2027-foto.jpg",
      alt: "Genererad bild av färgglada brevlådor en frostig morgon med nyckeltal. Diagrammets uppgifter: över elstödet för oktober 2026 i elområde 4 enligt regeringens exempel: 12 kronor för en mindre lägenhet med 2 500 kWh per år, 24 kronor för en större lägenhet med 5 000 kWh, 48 kronor för en villa med 10 000 kWh och 96 kronor för en villa med direktverkande el och 20 000 kWh",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Regeringskansliet",
      creditUrl:
        "https://www.regeringen.se/contentassets/47b2f5d87ff64cecb95afea2f98255dc/presentationsbilder-fran-presstraff-den-3-november-2026-om-hogkostnadsskyddets-utformning.pdf",
    },
    searchPhrases: [
      "behöver man söka elstöd",
      "elstöd försäkringskassan",
      "hur mycket elstöd får man tillbaka",
      "elstöd villa",
      "elstöd per kwh",
      "när betalas elstödet ut för privatpersoner",
      "elstöd elområde 3",
      "kommer elstödet automatiskt",
    ],
    sources: [
      {
        title: "Presentationsbilder från pressträff den 3 november 2026 om högkostnadsskyddets utformning",
        publisher: "Regeringskansliet",
        url: "https://www.regeringen.se/contentassets/47b2f5d87ff64cecb95afea2f98255dc/presentationsbilder-fran-presstraff-den-3-november-2026-om-hogkostnadsskyddets-utformning.pdf",
      },
      {
        title: "Högkostnadsskyddet aktiveras för elområde 4 (30 oktober 2026)",
        publisher: "Regeringskansliet",
        url: "https://www.regeringen.se/pressmeddelanden/2026/10/hogkostnadsskyddet-aktiveras-for-elomrade-4/",
      },
      {
        title: "Busch: Elstöd för oktober betalas ut nästa år (TT, 3 november 2026)",
        publisher: "Svenska Dagbladet",
        url: "https://www.svd.se/a/WgweEd/busch-elstod-for-oktober-betalas-ut-senare",
      },
      {
        title: "Osäkert om det blir något högkostnadsskydd för el nästa år (3 november 2026)",
        publisher: "Montel",
        url: "https://montelnews.com/nordic/news/08f21c0f-02ff-400e-8ed1-f5ef550fdc96/osaekert-om-det-blir-nagot-hoegkostnadsskydd-foer-el-naesta-ar",
      },
      {
        title: "Talmannen ger sonderingsuppdrag till Ulf Kristersson (3 november 2026)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/aktuellt/aktuelltnotiser/2026/nov/3/talmannen-ger-sonderingsuppdrag-till-ulf_cms54664e82-75f7-4a53-9b10-3b9fe6330da0sv/",
      },
      {
        title: "Day-ahead-priser per elområde, oktober och 1–6 november 2026",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-11-06&currency=SEK&aggregation=Monthly&deliveryAreas=SE1,SE2,SE3,SE4",
      },
      {
        title: "Nordic System Price Electricity Base Load Month Future: stängningskurser 5 november 2026",
        publisher: "Euronext",
        url: "https://live.euronext.com/en/product/commodities-futures/NSBM-DAMS/market-information",
      },
      {
        title: "Nordic EPAD Electricity Base Load Month Future, Malmö (elområde 4): stängningskurser 5 november 2026",
        publisher: "Euronext",
        url: "https://live.euronext.com/en/product/commodities-futures/MABM-DAMS/market-information",
      },
      {
        title: "Nordic EPAD Electricity Base Load Month Future, Stockholm (elområde 3): stängningskurser 5 november 2026",
        publisher: "Euronext",
        url: "https://live.euronext.com/en/product/commodities-futures/STBM-DAMS/market-information",
      },
      {
        title: "Sök räntor och valutakurser: euro (EUR/SEK) 5 november 2026",
        publisher: "Sveriges riksbank",
        url: "https://www.riksbank.se/sv/statistik/rantor-och-valutakurser/sok-rantor-och-valutakurser/",
      },
    ],
  },
  {
    slug: "elstod-oktober-2026-elomrade-4-hogkostnadsskydd",
    status: "published",
    title:
      "Blir det elstöd för oktober 2026? Elområde 4 landade på 1,57 kronor – över gränsen för första gången",
    excerpt:
      "Blir det elstöd för oktober 2026? I elområde 4 landade spotpriset på 1,57 kronor per kilowattimme i snitt, enligt Nord Pool. Det är första gången i år som ett elområde passerar gränsen 1,50 kronor för regeringens högkostnadsskydd, och fyra dyra dygn i slutet av månaden avgjorde. Här är vad som är bestämt om elstöd i elområde 4, om man får elstöd varje månad, vad en övergångsbudget innebär och varför skyddet ser ut att upphöra vid årsskiftet.",
    category: "Stöd & avdrag",
    publishedAt: "2026-10-30",
    updatedAt: "2026-10-30",
    readTimeMin: 6,
    image: {
      src: "/news/elstod-oktober-2026-elomrade-4-hogkostnadsskydd-foto.jpg",
      alt: "Genererad bild av havsbaserade vindkraftverk sedda från en strand med nyckeltal. Diagrammets uppgifter: över spotpriset per månad i elområde 4 2026: från 0,67 till 1,20 kronor per kWh januari–september, 1,57 kronor i oktober över en streckad linje vid 1,50 kronor, och terminspris på 2,03 kronor för november, 1,62 för december och 1,74 för januari 2027, efter en markering att skyddet gäller till och med 31 december",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Nord Pool och Euronext",
      creditUrl: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-10-31&currency=SEK&aggregation=Monthly&deliveryAreas=SE1,SE2,SE3,SE4",
    },
    searchPhrases: [
      "elstöd oktober 2026",
      "elstöd elområde 4",
      "elstöd 2026 elområde 4",
      "får man elstöd varje månad",
      "högkostnadsskydd el 2027",
      "vad innebär en övergångsbudget",
      "övergångsbudget",
    ],
    sources: [
      {
        title: "Day-ahead-priser per elområde, månads- och dygnssnitt 2025–2026",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-10-31&currency=SEK&aggregation=Monthly&deliveryAreas=SE1,SE2,SE3,SE4",
      },
      {
        title: "Frågor och svar om det tillfälliga el- och gasstödet (om högkostnadsskyddet för el)",
        publisher: "Regeringskansliet",
        url: "https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-det-tillfalliga-el--och-gasstodet/",
      },
      {
        title: "Principer för en övergångsbudget (27 oktober 2026)",
        publisher: "Regeringskansliet",
        url: "https://www.regeringen.se/pressmeddelanden/2026/10/principer-for-en-overgangsbudget/",
      },
      {
        title: "Dyrare el hotar – elstöd kan bli aktuellt (TT, 22 oktober 2026)",
        publisher: "Dagens industri",
        url: "https://www.di.se/nyheter/dyrare-el-hotar-elstod-kan-bli-aktuellt/",
      },
      {
        title: "Elpriset på årshögsta i Sydsverige (TT, 28 oktober 2026)",
        publisher: "Svenska Dagbladet",
        url: "https://www.svd.se/a/lKPqnL/elpriset-pa-arshogsta-i-sydsverige",
      },
      {
        title: "Missar elstöd med 11 öre (28 oktober 2026)",
        publisher: "Claes Hemberg",
        url: "https://claeshemberg.se/missar-elstod-med-4-ore/",
      },
      {
        title: "Nordic System Price Electricity Base Load Month Future: stängningskurser 29 oktober 2026",
        publisher: "Euronext",
        url: "https://live.euronext.com/en/product/commodities-futures/NSBM-DAMS/market-information",
      },
      {
        title: "Nordic EPAD Electricity Base Load Month Future, Malmö (elområde 4): stängningskurser 29 oktober 2026",
        publisher: "Euronext",
        url: "https://live.euronext.com/en/product/commodities-futures/MABM-DAMS/market-information",
      },
      {
        title: "Sök räntor och valutakurser: euro (EUR/SEK) 29 oktober 2026",
        publisher: "Sveriges riksbank",
        url: "https://www.riksbank.se/sv/statistik/rantor-och-valutakurser/sok-rantor-och-valutakurser/",
      },
      {
        title: "Talmannen lägger fram Elisabeth Thand Ringqvist (C) som förslag till statsminister (29 oktober 2026)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/aktuellt/aktuelltnotiser/2026/okt/29/talmannen-lagger-fram-elisabeth-thand-ringqvist_cmsde7b2cc3-ca41-472b-b946-7715715b2f5fsv/",
      },
    ],
  },
  {
    slug: "elpris-november-2026-terminer-prognos",
    status: "published",
    title:
      "Vad blir elpriset i november 2026? Terminerna pekar på 1,90 kronor i elområde 4 och 1,25 i elområde 3",
    excerpt:
      "Vad blir elpriset i november 2026? Terminsmarknaden ger en fingervisning: den 26 oktober motsvarade novemberkontrakten cirka 1,90 kronor per kilowattimme i elområde 4 och 1,25 kronor i elområde 3, exklusive moms och skatter. Det är mer än dubbelt så mycket som elpriset i november 2025 i elområde 4 och över gränsen för regeringens högkostnadsskydd. Här är terminerna, elbolagens prognos, vattenmagasinen och vad det kan betyda för din elräkning.",
    category: "Elpriser",
    publishedAt: "2026-10-27",
    updatedAt: "2026-10-27",
    readTimeMin: 7,
    image: {
      src: "/news/elpris-november-2026-terminer-prognos-foto.jpg",
      alt: "Genererad bild av kraftledningar över frostiga åkrar i soluppgången med nyckeltal. Diagrammets uppgifter: över spotpriset i november: i elområde 3 0,67 kronor per kWh 2024, 0,70 kronor 2025 och 1,25 kronor i terminspris för 2026, i elområde 4 0,85, 0,81 och 1,90 kronor. Oktober 2026 ligger på 0,73 respektive 1,38 kronor, och en streckad linje markerar 1,50 kronor, gränsen för högkostnadsskyddet",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Nord Pool och Euronext",
      creditUrl: "https://live.euronext.com/en/product/commodities-futures/NSBM-DAMS/market-information",
    },
    searchPhrases: [
      "elpris november 2026",
      "vad blir elpriset i november",
      "elpris prognos november",
      "elpris november 2025",
      "elpris december 2026",
      "när sjunker elpriset",
      "fyllnadsgrad vattenmagasin 2026",
      "terminspris el",
    ],
    sources: [
      {
        title: "Nordic System Price Electricity Base Load Month Future: stängningskurser för november 2026–april 2027 (19 och 26 oktober 2026)",
        publisher: "Euronext",
        url: "https://live.euronext.com/en/product/commodities-futures/NSBM-DAMS/market-information",
      },
      {
        title: "Nordic EPAD Electricity Base Load Month Future, Malmö (elområde 4): stängningskurser 19 och 26 oktober 2026",
        publisher: "Euronext",
        url: "https://live.euronext.com/en/product/commodities-futures/MABM-DAMS/market-information",
      },
      {
        title: "Nordic EPAD Electricity Base Load Month Future, Stockholm (elområde 3): stängningskurser 19 och 26 oktober 2026",
        publisher: "Euronext",
        url: "https://live.euronext.com/en/product/commodities-futures/STBM-DAMS/market-information",
      },
      {
        title: "Sök räntor och valutakurser: euro (EUR/SEK) 19 och 26 oktober 2026",
        publisher: "Sveriges riksbank",
        url: "https://www.riksbank.se/sv/statistik/rantor-och-valutakurser/sok-rantor-och-valutakurser/",
      },
      {
        title: "Day-ahead-priser per elområde, månads- och dygnssnitt 2024–2026",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-10-27&currency=SEK&aggregation=Monthly&deliveryAreas=SE1,SE2,SE3,SE4",
      },
      {
        title: "Kraftläget i Sverige, vecka 42 (12–18 oktober 2026)",
        publisher: "Energiföretagen",
        url: "https://www.energiforetagen.se/statistik/kraftlaget/",
      },
      {
        title: "Bixias höstprognos 2026: Elpriset över en krona när gaspriset fortsätter stiga",
        publisher: "Bixia",
        url: "https://bixia.se/press-nyheter/hostprognos-2026",
      },
      {
        title: "Dyrast el på flera år (26 oktober 2026)",
        publisher: "Claes Hemberg",
        url: "https://claeshemberg.se/dyrast-el-pa-manga-ar/",
      },
      {
        title: "Frågor och svar om det tillfälliga el- och gasstödet (om högkostnadsskyddet för el)",
        publisher: "Regeringskansliet",
        url: "https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-det-tillfalliga-el--och-gasstodet/",
      },
      {
        title: "Sänkt skatt på el 1 januari 2026",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/nyheterinompunktskatter/2025/nyheterinompunktskatter/sanktskattpael1januari2026.5.1522bf3f19aea8075ba96f.html",
      },
    ],
  },
  {
    slug: "nar-startar-ringhals-4-igen-karnkraft-ur-drift-november-2026",
    status: "published",
    title:
      "När startar Ringhals 4 igen? Tre av sex reaktorer står still – Ringhals tillbaka först 18–20 november",
    excerpt:
      "När startar Ringhals 4 igen, och varför står Ringhals still? Just nu är tre av Sveriges sex kärnkraftsreaktorer ur drift: Ringhals 3, Ringhals 4 och Forsmark 1. Enligt Vattenfalls senaste besked startar Ringhals 3 den 18 november och Ringhals 4 den 20 november, medan Forsmark 1 kommer tillbaka på knappt halv effekt den 17 november. Vi går igenom läget reaktor för reaktor och vad återstarterna kan betyda för elpriset i vinter.",
    category: "Elpriser",
    publishedAt: "2026-10-24",
    updatedAt: "2026-10-24",
    readTimeMin: 7,
    image: {
      src: "/news/nar-startar-ringhals-4-igen-karnkraft-ur-drift-november-2026-foto.jpg",
      alt: "Genererad bild av ett kärnkraftverk sett över vattnet en höstdag, med tidslinje över planerade återstarter: Forsmark 1 den 17 november med 520 av 1 098 megawatt, Ringhals 3 den 18 november och Ringhals 4 den 20 november",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Vattenfall",
    },
    searchPhrases: [
      "när startar ringhals 4 igen",
      "när startar ringhals 3 igen",
      "ringhals 4 återstart",
      "forsmark 1 återstart",
      "vilka kärnkraftverk står stilla",
      "hur många reaktorer är i drift i sverige",
      "varför står ringhals still",
      "när startar kärnkraften igen",
      "kärnkraft elpris",
    ],
    sources: [
      {
        title: "Nya tider för återstart av Ringhals 3 och 4 (20 oktober 2026)",
        publisher: "Vattenfall",
        url: "https://group.vattenfall.com/se/nyheter-och-press/nyheter/2026/uppdaterade-umm-for-ringhals-3-och-4",
      },
      {
        title: "Reparationen av generator på Ringhals 4 snart i hamn (21 oktober 2026)",
        publisher: "Vattenfall",
        url: "https://group.vattenfall.com/se/nyheter-och-press/nyheter/2026/reparationen-av-generator-pa-ringhals-4-ar-nu-klar",
      },
      {
        title: "Gummit gick sönder – har släckt ner Ringhals i månader (23 oktober 2026)",
        publisher: "Sveriges Radio P4 Halland",
        url: "https://www.sverigesradio.se/artikel/har-ar-gummit-som-slackt-ner-ringhals-i-flera-manader",
      },
      {
        title: "Marknadsmeddelande: Ringhals block 3, försenad återstart efter årlig revision (version 11, 23 oktober 2026)",
        publisher: "Nord Pool",
        url: "https://umm.nordpoolgroup.com/#/messages/b6cc4473-3c10-4421-88f8-3545a0f94b64/11",
      },
      {
        title: "Marknadsmeddelande: Ringhals block 4, försenad återstart efter årlig revision (version 3, 20 oktober 2026)",
        publisher: "Nord Pool",
        url: "https://umm.nordpoolgroup.com/#/messages/d0dc895b-1054-40f8-9309-67c602b78ce5/3",
      },
      {
        title: "Marknadsmeddelande: Forsmark block 1, årlig revision följd av turbinunderhåll (version 7, 15 oktober 2026)",
        publisher: "Nord Pool",
        url: "https://umm.nordpoolgroup.com/#/messages/f1364ca9-a7df-4d03-8215-b0af76077737/7",
      },
      {
        title: "Aktuell kärnkraftsproduktion i Forsmark och Ringhals",
        publisher: "Vattenfall",
        url: "https://group.vattenfall.com/se/var-verksamhet/vara-energislag/karnkraft/aktuell-karnkraftsproduktion",
      },
      {
        title: "Kontrollrummet: produktionsstatus för Oskarshamn 3",
        publisher: "OKG",
        url: "https://okg.se/var-verksamhet/kontrollrummet/",
      },
      {
        title: "Vinterns elpriser – fyra faktorer att hålla koll på (22 oktober 2026)",
        publisher: "Vattenfall",
        url: "https://www.vattenfall.se/fokus/tips-rad/vinterns-elpriser/",
      },
      {
        title: "Day-ahead-priser per elområde, dygnssnitt oktober 2026",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-10-24&currency=SEK&aggregation=Daily&deliveryAreas=SE1,SE2,SE3,SE4",
      },
    ],
  },
  {
    slug: "solcellsforetag-konkurs-garanti-forskott-2026",
    status: "published",
    title:
      "Vad händer om solcellsföretaget går i konkurs? Så gäller garantin, förskottet och fakturan",
    excerpt:
      "Konkurserna bland solcellsföretag fortsätter, och i slutet av september hamnade ett 80-tal pågående solcellsprojekt i ett konkursbo. Vad händer om solcellsföretaget går i konkurs – före, under eller efter installationen? Vi reder ut vad som gäller för garantin, förskottet och fakturan enligt Konsumentverket, och hur du skyddar dig.",
    category: "Marknad",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-21",
    readTimeMin: 7,
    image: {
      src: "/news/solcellsforetag-konkurs-garanti-forskott-2026-foto.jpg",
      alt: "Genererad bild av en villa med halvfärdig solcellsinstallation och byggnadsställning, med grafik med fyra rutor om vad som gäller när ett solcellsföretag går i konkurs: reklamationsrätten upphör, tillverkarens garanti gäller, förskott blir oftast en oprioriterad fordran och krav kan riktas mot kreditgivaren",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Konsumentverket",
    },
    searchPhrases: [
      "vad händer om solcellsföretag går i konkurs",
      "solcellsföretag konkurs 2026",
      "solcellsinstallatör konkurs",
      "solceller konkurs",
      "vad händer med garanti om företag går i konkurs",
      "garanti installation solceller",
      "förskottsbetalning konkurs",
      "invändningsrätt konkurs",
      "hålla inne betalning till hantverkare",
    ],
    sources: [
      {
        title: "När hantverkaren eller husbyggaren går i konkurs",
        publisher: "Konsumentverket",
        url: "https://www.konsumentverket.se/varor-och-tjanster/hantverkare-eller-husbyggare-i-konkurs/",
      },
      {
        title: "Solcellsföretaget Sesol i konkurs. Vad händer nu? (frågor och svar, uppdaterad 2026)",
        publisher: "Konsumentverket",
        url: "https://www.konsumentverket.se/fragor-och-svar/3225929/solcellsforetaget-sesol-i-konkurs-vad-hander-nu/",
      },
      {
        title: "Företaget har gått i konkurs – vad gäller?",
        publisher: "Konsumentverket",
        url: "https://www.konsumentverket.se/konsumentratt/foretag-i-konkurs/",
      },
      {
        title: "Garanti – vad är garanti och när gäller den?",
        publisher: "Konsumentverket",
        url: "https://www.konsumentverket.se/konsumentratt/garanti/",
      },
      {
        title: "Solcellsleverantören kan inte leverera (frågor och svar, uppdaterad 3 september 2026)",
        publisher: "Konsumentverket",
        url: "https://www.konsumentverket.se/fragor-och-svar/2655982/solcellsleverantoren-kan-inte-leverera/",
      },
      {
        title: "Storförluster knäckte solcellsföretag – 80 projekt drabbas (29 september 2026)",
        publisher: "Elinstallatören",
        url: "https://www.elinstallatoren.se/storforluster-knackte-solcellsforetag-80-projekt-drabbas/",
      },
      {
        title: "Stark finansiär räckte inte när miljonförlusterna radades upp (7 oktober 2026)",
        publisher: "Elinstallatören",
        url: "https://www.elinstallatoren.se/stark-finansiar-rackte-inte-nar-miljonforlusterna-radades-upp/",
      },
      {
        title: "Hack i konkurskurvan – högsta septembernivån på över 30 år (1 oktober 2026)",
        publisher: "Creditsafe",
        url: "https://www.mynewsdesk.com/se/creditsafe/pressreleases/hack-i-konkurskurvan-hoegsta-septembernivaan-paa-oever-30-aar-3469900",
      },
      {
        title: "Solpaneler har aldrig varit billigare – det är därför branschen blöder (21 augusti 2026)",
        publisher: "Realtid",
        url: "https://www.realtid.se/it-tech/solpaneler-har-aldrig-varit-billigare-det-ar-darfor-branschen-bloder/",
      },
      {
        title: "Solcellsföretag i konkurs – lista 2024–2026 (uppdaterad oktober 2026)",
        publisher: "Laddtorsk",
        url: "https://laddtorsk.se/solcellsforetag-i-konkurs-2025/",
      },
    ],
  },
  {
    slug: "blir-det-extra-val-andersson-nedrostad-budget-elskatt-elstod",
    status: "published",
    title:
      "Blir det extra val? Nej till Andersson – så påverkas budgeten, elskatten och elstödet",
    excerpt:
      "Riksdagen röstade nej till Magdalena Andersson som statsminister, och nu undrar många: blir det extra val? Vi reder ut vad som händer nu i valet, när ett extra val kan bli aktuellt och vad det kostar – och vad läget betyder för budgeten, energiskatten på el 2027 och elstödet.",
    category: "Valet 2026",
    publishedAt: "2026-10-18",
    updatedAt: "2026-10-18",
    readTimeMin: 8,
    image: {
      src: "/news/blir-det-extra-val-andersson-nedrostad-budget-elskatt-elstod-foto.jpg",
      alt: "Genererad bild av en hand som trycker på en röstknapp i en plenisal, med stapeldiagram över statsministeromröstningen om Magdalena Andersson: 99 ja, 248 nej, 0 avstår och 2 frånvarande",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Sveriges riksdag",
    },
    searchPhrases: [
      "blir det extra val",
      "när blir det extra val",
      "vad händer om det blir extra val",
      "extra val eller nyval",
      "extra val hur går det till",
      "vad kostar ett extra val",
      "vad händer nu i valet",
      "energiskatt el 2027",
      "vad händer med elstödet",
    ],
    sources: [
      {
        title: "Nej till Magdalena Andersson (S) som statsminister",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/aktuellt/aktuelltnotiser/2026/okt/15/nej-till-magdalena-andersson-s-som-statsminister_cmsd2ab1134-a03c-4be2-b345-af0aacff33d3sv/",
      },
      {
        title: "Pressträff med talman Andreas Norlén (16 oktober 2026)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/aktuellt/aktuelltnotiser/2026/okt/16/presstraff-med-talman-andreas-norlen_cmsdb45efd2-39d1-4b4b-8107-50eaab30dccfsv/",
      },
      {
        title: "Extra val",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/sa-fungerar-riksdagen/demokrati/val-till-riksdagen/extra-val/",
      },
      {
        title: "Omval och extra val",
        publisher: "Valmyndigheten",
        url: "https://www.val.se/det-svenska-valsystemet/grunderna-i-det-svenska-valsystemet/omval-och-extra-val",
      },
      {
        title: "Valmyndigheten: Så mycket skulle ett extraval kosta",
        publisher: "SVT Nyheter",
        url: "https://www.svt.se/nyheter/ekonomi/valmyndigheten-sa-mycket-skulle-ett-extraval-kostat",
      },
      {
        title: "Regeringen förbereder övergångsbudget – försvaret får mer pengar",
        publisher: "TV4 Nyheterna",
        url: "https://www.tv4.se/artikel/4WBi30KOaBFtclHvzY0r4N/regeringen-foerbereder-oevergangsbudget-foersvaret-far-mer-pengar",
      },
      {
        title: "Nytt hinder för Andersson: V blockar rödgrön budget",
        publisher: "TV4 Nyheterna",
        url: "https://www.tv4.se/artikel/1sSJ5BKTwghe8mVVLIwER4/nya-bakslaget-foer-andersson-v-blockar-roedgroen-budget",
      },
      {
        title: "Slopad indexering av energiskatten på el (promemoria, Fi2026/00776)",
        publisher: "Regeringen, Finansdepartementet",
        url: "https://www.regeringen.se/rattsliga-dokument/departementsserien-och-promemorior/2026/03/slopad-indexering-av-energiskatten-pa-el/",
      },
      {
        title: "Konsumentprisindex (KPI), juni 2026",
        publisher: "SCB",
        url: "https://www.scb.se/hitta-statistik/statistik-efter-amne/priser-och-ekonomiska-tendenser/priser/konsumentprisindex-kpi/pong/statistiknyhet/konsumentprisindex-kpi-juni-2026/",
      },
      {
        title: "Day-ahead-priser per elområde, dygnssnitt oktober 2026",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-10-18&currency=SEK&aggregation=Daily&deliveryAreas=SE1,SE2,SE3,SE4",
      },
    ],
  },
  {
    slug: "elbrist-i-vinter-svenska-kraftnat-effektbrist-elpriser",
    status: "published",
    title:
      "Blir det elbrist i vinter? Svenska kraftnät: låg risk för effektbrist – men stor risk för höga elpriser",
    excerpt:
      "Svenska kraftnät bedömer att risken för effektbrist i vinter är låg, men att det är stor risk för perioder med höga elpriser och stora prisskillnader i landet. Vi förklarar skillnaden mellan elbrist och effektbrist, vad som händer om elen inte räcker till, hur manuell förbrukningsfrånkoppling fungerar – och vad det betyder för dig som villaägare.",
    category: "Elpriser",
    publishedAt: "2026-10-15",
    updatedAt: "2026-10-15",
    readTimeMin: 8,
    image: {
      src: "/news/elbrist-i-vinter-svenska-kraftnat-effektbrist-elpriser-foto.jpg",
      alt: "Genererad bild av kraftledningar över ett snöigt landskap i skymningen, med grafik över Svenska kraftnäts vinterbedömning: låg risk för effektbrist, stor risk för höga elpriser, vattenmagasinen 75,3 procent fulla vecka 41 och 1,42 kronor per kWh i elområde 4 den 1–15 oktober",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Svenska kraftnät, Nord Pool",
    },
    searchPhrases: [
      "elbrist i vinter",
      "har sverige elbrist",
      "effektbrist vs elbrist",
      "effektbrist svenska kraftnät",
      "elbrist södra sverige",
      "manuell förbrukningsfrånkoppling",
      "strategisk reserv",
      "kommer elpriset bli högt i vinter",
    ],
    sources: [
      {
        title: "Redo för vinterns utmaningar",
        publisher: "Svenska kraftnät",
        url: "https://www.svk.se/press-och-nyheter/nyheter/allmanna-nyheter/2026/redo-for-vinterns-utmaningar/",
      },
      {
        title: "Effektläget vintern 2026-2027",
        publisher: "Svenska kraftnät",
        url: "https://www.svk.se/om-kraftsystemet/vintern-2026-2027/effektlaget-vintern-2026-2027/",
      },
      {
        title: "Elpriser vintern 2026-2027",
        publisher: "Svenska kraftnät",
        url: "https://www.svk.se/om-kraftsystemet/vintern-2026-2027/elpriser-vintern-2026-2027/",
      },
      {
        title: "Elbrist, effektbrist eller kapacitetsbrist?",
        publisher: "Svenska kraftnät",
        url: "https://www.svk.se/om-kraftsystemet/nar-elen-inte-racker-till/elbrist-effektbrist-eller-kapacitetsbrist/",
      },
      {
        title: "Så här funkar frånkoppling om elen inte räcker till",
        publisher: "Svenska kraftnät",
        url: "https://www.svk.se/om-kraftsystemet/nar-elen-inte-racker-till/sa-har-funkar-frankoppling-om-elen-inte-racker-till/",
      },
      {
        title: "Strategisk reserv",
        publisher: "Svenska kraftnät",
        url: "https://www.svk.se/aktorsportalen/bidra-med-reserver/om-olika-reserver/strategisk-reserv/",
      },
      {
        title: "Kraftläget i Sverige – veckorapport, vecka 41 2026",
        publisher: "Energiföretagen Sverige",
        url: "https://www.energiforetagen.se/statistik/kraftlaget/",
      },
      {
        title: "Day-ahead-priser per elområde, dygnssnitt oktober 2026",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-10-15&currency=SEK&aggregation=Daily&deliveryAreas=SE1,SE2,SE3,SE4",
      },
      {
        title: "Day-ahead-priser per elområde, månadssnitt 2026",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-10-15&currency=SEK&aggregation=Monthly&deliveryAreas=SE1,SE2,SE3,SE4",
      },
    ],
  },
  {
    slug: "elstod-2026-hogkostnadsskydd-elomrade-4-oktober",
    status: "published",
    title:
      "Kommer det elstöd 2026? Så nära är elområde 4 högkostnadsskyddet på 1,50 kronor",
    excerpt:
      "Regeringen har lovat ett högkostnadsskydd under resten av 2026 om spotpriset i ett elområde i snitt överstiger 1,50 kronor per kilowattimme under en kalendermånad. Efter oktobers första tolv dagar ligger elområde 4 på 1,36 kronor – högre än något helt månadssnitt hittills i år. Vi går igenom hur skyddet är tänkt att fungera, vad som är oklart och vad som gäller för elstödet som redan har betalats ut.",
    category: "Stöd & avdrag",
    publishedAt: "2026-10-12",
    updatedAt: "2026-10-12",
    readTimeMin: 9,
    image: {
      src: "/news/elstod-2026-hogkostnadsskydd-elomrade-4-oktober-foto.jpg",
      alt: "Genererad bild av en kullerstensgata med tända fönster en regnig kväll med nyckeltal. Diagrammets uppgifter: över spotpriset i elområde 4 per dygn den 1–12 oktober 2026: från 0,45 kronor den 9 oktober till 2,18 kronor den 7 oktober, med ett snitt på 1,36 kronor, under gränsen 1,50 kronor för högkostnadsskyddet",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Nord Pool",
      creditUrl: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-10-12&currency=SEK&aggregation=Daily&deliveryAreas=SE1,SE2,SE3,SE4",
    },
    searchPhrases: [
      "kommer det elstöd 2026",
      "elstöd 2026 utbetalning",
      "när betalas elstödet ut 2026",
      "hur mycket elstöd får man 2026",
      "högkostnadsskydd mot höga elpriser",
      "kommer det mer elstöd",
      "elprisstöd 2027",
    ],
    sources: [
      {
        title: "Frågor och svar om det tillfälliga el- och gasstödet",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-det-tillfalliga-el--och-gasstodet/",
      },
      {
        title: "Budgetpropositionen för 2026, utgiftsområde 21 Energi (prop. 2025/26:1)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/proposition/budgetpropositionen-for-2026-utgiftsomrade-21_hd031d23/",
      },
      {
        title:
          "Extra ändringsbudget för 2026 – Sänkt skatt på drivmedel samt el- och gasprisstöd (bet. 2025/26:FiU48)",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/betankande/extra-andringsbudget-for-2026-sankt-skatt-pa_hd01fiu48/",
      },
      {
        title: "Utbetalning av elstöd 2026",
        publisher: "Försäkringskassan",
        url: "https://www.forsakringskassan.se/privatperson/utbetalning-av-elstod-2026",
      },
      {
        title: "Day-ahead-priser per elområde, dygnssnitt oktober 2026",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-10-12&currency=SEK&aggregation=Daily&deliveryAreas=SE1,SE2,SE3,SE4",
      },
      {
        title: "Day-ahead-priser per elområde, månadssnitt 2026",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-10-12&currency=SEK&aggregation=Monthly&deliveryAreas=SE1,SE2,SE3,SE4",
      },
      {
        title: "Högkostnadsskydd för el högaktuellt: ”Oro att det ska skena”",
        publisher: "Sveriges Radio Ekot",
        url: "https://www.sverigesradio.se/artikel/regeringens-utlovade-el-stod-rycker-narmare",
      },
      {
        title: "Partiernas energipolitik inför valet 2026",
        publisher: "Elbruk",
        url: "https://www.elbruk.se/blogg/partiernas-energipolitik-2026",
      },
      {
        title: "Talmannen inleder process för regeringsbildning",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/aktuellt/aktuelltnotiser/2026/sep/17/talmannen-inleder-process-for-regeringsbildning_cms6291f93c-a728-4498-a0b9-e30f36627e3fsv/",
      },
      {
        title: "Talmannens sonderingsuppdrag till Magdalena Andersson återupptas",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/aktuellt/aktuelltnotiser/2026/okt/2/talmannens-sonderingsuppdrag-till-magdalena_cms77150d24-8e8b-479f-9da0-8df5bf84b9b6sv/",
      },
    ],
  },
  {
    slug: "elnatsavgift-2027-flaskhalsintakter-8-miljarder",
    status: "published",
    title:
      "Sänks elnätsavgiften 2027? 8,3 miljarder i flaskhalspengar – men ingen automatisk rabatt för hushållen",
    excerpt:
      "Svenska kraftnät använder drygt 8,3 miljarder kronor i flaskhalsintäkter för att sänka stamnätsavgifterna från den 1 januari 2027. Men pengarna går till nätbolagen, inte till hushållen – och den fasta stamnätsavgiften höjs ändå med cirka 20 procent i snitt. Vi förklarar vad flaskhalsintäkter är, om elnätsavgiften kommer att höjas och vad som händer med pengarna efter valet.",
    category: "Energipolitik",
    publishedAt: "2026-10-09",
    updatedAt: "2026-10-09",
    readTimeMin: 7,
    image: {
      src: "/news/elnatsavgift-2027-flaskhalsintakter-8-miljarder-foto.jpg",
      alt: "Genererad bild av en kraftledningsgata genom skog sedd från luften, med grafik över flaskhalsintäkterna 2027: drygt 8,3 miljarder kronor totalt, varav drygt 2 miljarder sänker energiavgiften och drygt 6,3 miljarder den fasta avgiften, medan den fasta stamnätsavgiften ändå höjs med cirka 20 procent",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Svenska kraftnät",
    },
    searchPhrases: [
      "elnätsavgift 2027",
      "sänkt elnätsavgift",
      "kommer elnätsavgiften höjas",
      "varför är elnätsavgiften så hög",
      "flaskhalsintäkter",
      "flaskhalsintäkter vad är det",
      "flaskhalsintäkter svenska kraftnät",
      "transmissionsnät regionnät lokalnät",
    ],
    sources: [
      {
        title:
          "Svenska kraftnät använder flaskhalsinkomster för att minska avgifter med 8,3 miljarder kronor",
        publisher: "Svenska kraftnät",
        url: "https://www.svk.se/press-och-nyheter/nyheter/allmanna-nyheter/2026/svenska-kraftnat-anvander-flaskhalsinkomster-for-att-minska-avgifter-med-83-miljarder-kronor/",
      },
      {
        title: "Beslutad transmissionsnätsavgift och avgifter för balansansvariga parter 2027",
        publisher: "Svenska kraftnät",
        url: "https://www.svk.se/press-och-nyheter/nyheter/elmarknad-allmant/2026/beslutad-transmissionsnatsavgift-och-avgifter-for-balansansvariga-parter-2027/",
      },
      {
        title: "Om flaskhalsinkomster",
        publisher: "Svenska kraftnät",
        url: "https://www.svk.se/om-kraftsystemet/om-elmarknaden/elomraden/om-flaskhalsinkomster/",
      },
      {
        title: "Flaskhalsinkomster används för att stärka elnätet",
        publisher: "Svenska kraftnät",
        url: "https://www.svk.se/om-kraftsystemet/om-elmarknaden/elomraden/om-flaskhalsinkomster/flaskhalsinkomster-anvands-for-att-starka-elnatet/",
      },
      {
        title: "E.ON kommenterar: Rätt att flaskhalsintäkterna kommer elnätskunderna till del",
        publisher: "E.ON",
        url: "https://via.tt.se/pressmeddelande/4575218/eon-kommenterar-ratt-att-flaskhalsintakterna-kommer-elnatskunderna-till-del?lang=sv",
      },
      {
        title:
          "Svenska kraftnät får i uppdrag att beräkna överskott av flaskhalsinkomster och föreslå hur de ska användas",
        publisher: "Regeringen",
        url: "https://regeringen.se/pressmeddelanden/2026/09/svenska-kraftnat-far-i-uppdrag-att-berakna-overskott-av-flaskhalsinkomster-och-foresla-hur-de-ska-anvandas/",
      },
      {
        title: "Nytt regeringsuppdrag: Nya användningsområden för flaskhalsinkomster",
        publisher: "Energimarknadsinspektionen",
        url: "https://ei.se/om-oss/nyheter/2026/2026-01-16-nytt-regeringsuppdrag-nya-anvandningsomraden-for-flaskhalsinkomster",
      },
      {
        title: "Talmannens sonderingsuppdrag till Magdalena Andersson återupptas",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/aktuellt/aktuelltnotiser/2026/okt/2/talmannens-sonderingsuppdrag-till-magdalena_cms77150d24-8e8b-479f-9da0-8df5bf84b9b6sv/",
      },
      {
        title: "Partiernas energipolitik inför valet 2026",
        publisher: "Elbruk",
        url: "https://www.elbruk.se/blogg/partiernas-energipolitik-2026",
      },
      {
        title: "Elmarknaden just nu: Svängiga elpriser inför uppvärmningssäsongen",
        publisher: "Vattenfall",
        url: "https://news.cision.com/se/vattenfall/r/elmarknaden-just-nu--svangiga-elpriser-infor-uppvarmningssasongen,c4403328",
      },
    ],
  },
  {
    slug: "varfor-ar-elpriset-sa-hogt-just-nu-oktober-2026",
    status: "published",
    title:
      "Varför är elpriset så högt just nu? September dyrast i söder sedan 2022 – och oktober pekar ännu högre",
    excerpt:
      "Elpriset i SE4 steg 49 procent från augusti till september, till 120 öre per kilowattimme – det dyraste i södra Sverige sedan december 2022. För oktober pekar marknaden mot omkring 140 öre. Vi reder ut varför, om elpriset kommer att stiga mer i vinter och om man ska binda elpriset nu – elområde för elområde.",
    category: "Elpriser",
    publishedAt: "2026-10-06",
    updatedAt: "2026-10-06",
    readTimeMin: 8,
    image: {
      src: "/news/varfor-ar-elpriset-sa-hogt-just-nu-oktober-2026-foto.jpg",
      alt: "Genererad bild av en vattenkraftsdamm med lågt vattenstånd med nyckeltal. Diagrammets uppgifter: över spotpriset i elområde 4 per månad från januari 2024 till september 2026, där september 2026 sticker ut med 1,20 kronor per kWh",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Nord Pool",
      creditUrl: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-09-30&currency=SEK&aggregation=Monthly&deliveryAreas=SE3,SE4",
    },
    searchPhrases: [
      "varför är elpriset så högt just nu",
      "varför är elpriset så högt i område 4",
      "varför stiger elpriset nu",
      "elpriset september",
      "elpris oktober",
      "kommer elpriset att stiga",
      "kärnkraft revision 2026",
      "ska man binda elpriset nu",
      "binda elpriset över vintern",
    ],
    sources: [
      {
        title:
          "E.ONs elprisexpert: Elpriset i södra Sverige högst sedan 2022 – väntas stiga ytterligare i oktober",
        publisher: "E.ON",
        url: "https://via.tt.se/pressmeddelande/4578878/eons-elprisexpert-elpriset-i-sodra-sverige-hogst-sedan-2022-vantas-stiga-ytterligare-i-oktober?lang=sv",
      },
      {
        title: "Elmarknaden just nu: Svängiga elpriser inför uppvärmningssäsongen",
        publisher: "Vattenfall",
        url: "https://news.cision.com/se/vattenfall/r/elmarknaden-just-nu--svangiga-elpriser-infor-uppvarmningssasongen,c4403328",
      },
      {
        title: "Billigaste elavtalet i vinter – där du bor",
        publisher: "Elskling (Zmarta)",
        url: "https://www.mynewsdesk.com/se/zmarta/pressreleases/billigaste-elavtalet-i-vinter-daer-du-bor-3470568",
      },
      {
        title: "Kraftläget i Sverige, vecka 39 2026",
        publisher: "Energiföretagen Sverige",
        url: "https://www.energiforetagen.se/globalassets/energiforetagen/statistik/kraftlaget/tidigare-kraftlagen/2026/kraftlaget-sverige-veckorapport-vecka-2026-39.pdf",
      },
      {
        title: "Day-ahead-priser SE1–SE4, månads- och dygnsmedel 2026",
        publisher: "Nord Pool",
        url: "https://data.nordpoolgroup.com/auction/day-ahead/prices?deliveryDate=2026-10-06&currency=SEK&aggregation=Monthly&deliveryAreas=SE1,SE2,SE3,SE4",
      },
      {
        title: "Så blir elpriserna hösten och vintern 2026",
        publisher: "Tibber",
        url: "https://tibber.com/se/magazine/power-hacks/elpriser-host-vinter",
      },
      {
        title: "Så fungerar skattereduktionen för grön teknik",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik/safungerarskattereduktionenforgronteknik.4.676f4884175c97df4192870.html",
      },
    ],
  },
  {
    slug: "andersson-sonderar-igen-statsministeromrostning-tidslinje",
    status: "published",
    title:
      "När blir det ny regering? Andersson sonderar igen – statsministeromröstning tidigast 14 oktober",
    excerpt:
      "Efter en vecka där ingen ville ta sonderingsuppdraget fick Magdalena Andersson tillbaka det i fredags. Nu finns en tidslinje för ny regering 2026: formell start den 5 oktober, återrapport senast den 12:e och statsministeromröstning tidigast den 14 oktober. Vi förklarar vad ett sonderingsuppdrag är, hur omröstningen går till och vad det betyder för dina elstöd.",
    category: "Valet 2026",
    publishedAt: "2026-10-03",
    updatedAt: "2026-10-03",
    readTimeMin: 6,
    image: {
      src: "/news/andersson-sonderar-igen-statsministeromrostning-tidslinje-foto.jpg",
      alt: "Genererad bild av en talarstol med mikrofoner i en korridor, med tidslinje för regeringsbildningen i oktober 2026: sonderingsuppdraget startar 5 oktober, återrapport senast 12 oktober och statsministeromröstning tidigast 14 oktober",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Sveriges riksdag",
    },
    searchPhrases: [
      "när blir det ny regering efter valet",
      "ny regering 2026",
      "vem blir statsminister",
      "statsministeromröstning",
      "sonderingsuppdrag mening",
      "hur många statsministeromröstningar innan nyval",
      "extra val 2026",
      "regeringsbildning 2026",
      "längsta regeringsbildningen",
    ],
    sources: [
      {
        title: "Talmannen håller pressträff om sonderingsuppdraget",
        publisher: "TV4 Nyheterna",
        url: "https://www.tv4.se/artikel/1vTaygMHQHj4VhfJdYJuDO/talmannen-haller-presstraeff",
      },
      {
        title: "Regeringsbildningen: Inget besked från talmannen",
        publisher: "SVT Nyheter",
        url: "https://www.svt.se/nyheter/inrikes/senaste-nytt-om-val-2026?inlagg=35b63a7593913e1fe10c18489bde5660",
      },
      {
        title: "”Vill ingen bilda regering?” Talmannen inleder nya samtal",
        publisher: "SVT Nyheter",
        url: "https://www.svt.se/nyheter/inrikes/vill-ingen-bilda-regering-talmannen-inleder-nya-samtal",
      },
      {
        title:
          "Analys: ”Frågan är när talmannen tar till sitt skarpaste vapen”",
        publisher: "SVT Nyheter",
        url: "https://www.svt.se/nyheter/inrikes/fragan-ar-nar-talmannen-tar-till-sitt-skarpaste-vapen",
      },
      {
        title: "Så bildas regeringen",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/sa-fungerar-riksdagen/demokrati/sa-bildas-regeringen/",
      },
      {
        title: "Extra val",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/sa-fungerar-riksdagen/demokrati/val-till-riksdagen/extra-val/",
      },
      {
        title: "Ny bok: 134 dagar – om regeringsbildningen efter valet 2018",
        publisher: "Lunds universitet",
        url: "https://www.svet.lu.se/artikel/ny-bok-134-dagar-om-regeringsbildningen-efter-valet-2018",
      },
      {
        title: "Ödesdatumet: Då får M göra budgeten på walk-over",
        publisher: "Dagens PS",
        url: "https://www.dagensps.se/varlden/politik/odesdatumet-da-far-m-gora-budgeten-pa-walk-over/",
      },
      {
        title: "Så fungerar skattereduktionen för grön teknik",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik/safungerarskattereduktionenforgronteknik.4.676f4884175c97df4192870.html",
      },
      {
        title: "Vad händer med priset på solpaneler och batterier hösten 2026?",
        publisher: "Senergia",
        url: "https://senergia.se/teknikblogg/vad-hander-med-priset-pa-solpaneler-och-batterier-hosten-2026/",
      },
    ],
  },
  {
    slug: "regeringsbildningen-last-budgeten-12-november-elstoden",
    status: "published",
    title:
      "Grönt avdrag 2027: budgeten ska läggas senast 12 november – med eller utan ny regering",
    excerpt:
      "Vad händer med grönt avdrag 2027? Det avgörs i budgeten – och den måste lämnas till riksdagen senast den 12 november, mitt i en regeringsbildning där sonderingarna nyss börjat om. Utan ny regering blir det en avskalad övergångsbudget utan nya reformer. Vi går igenom vad det betyder för grönt avdrag, elstöden, elpriset i vinter och din kalkyl.",
    category: "Stöd & avdrag",
    publishedAt: "2026-10-03",
    updatedAt: "2026-10-03",
    readTimeMin: 6,
    image: {
      src: "/news/regeringsbildningen-last-budgeten-12-november-elstoden-foto.jpg",
      alt: "Genererad bild av ett köksbord med miniräknare och ett grannhus med solceller, med grafik om budgeten och grönt avdrag: budgeten lämnas senast 12 november, grönt avdrag 15 procent för solceller och 50 procent för batteri och laddbox, tak 50 000 kronor per person och år",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Sveriges riksdag, Skatteverket",
    },
    searchPhrases: [
      "grönt avdrag 2027",
      "hur länge kommer grönt avdrag finnas",
      "budgetpropositionen 2027",
      "när kommer budgeten",
      "vad är en övergångsregering",
      "hur blir elpriset i vinter",
      "elpriset i vinter 2026",
      "högkostnadsskydd el",
    ],
    sources: [
      {
        title: "Talmannen: ”Nya överläggningar på onsdag”",
        publisher: "SVT Nyheter",
        url: "https://www.svt.se/nyheter/inrikes/senaste-nytt-om-val-2026?inlagg=36b70af1d85eb57ba1bb10ede03bc902",
      },
      {
        title: "Talmansvalet i Sverige 2026",
        publisher: "Wikipedia",
        url: "https://sv.wikipedia.org/wiki/Talmansvalet_i_Sverige_2026",
      },
      {
        title: "Talmannen inleder process för regeringsbildning",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/aktuellt/aktuelltnotiser/2026/sep/17/talmannen-inleder-process-for-regeringsbildning_cms6291f93c-a728-4498-a0b9-e30f36627e3fsv/",
      },
      {
        title: "Talmannen håller pressträff om sonderingsuppdraget",
        publisher: "TV4 Nyheterna",
        url: "https://www.tv4.se/artikel/1vTaygMHQHj4VhfJdYJuDO/talmannen-haller-presstraeff",
      },
      {
        title: "Ödesdatumet: Då får M göra budgeten på walk-over",
        publisher: "Dagens PS",
        url: "https://www.dagensps.se/varlden/politik/odesdatumet-da-far-m-gora-budgeten-pa-walk-over/",
      },
      {
        title: "Så fungerar skattereduktionen för grön teknik",
        publisher: "Skatteverket",
        url: "https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik/safungerarskattereduktionenforgronteknik.4.676f4884175c97df4192870.html",
      },
      {
        title: "Partiernas energipolitik inför valet 2026",
        publisher: "Elbruk",
        url: "https://www.elbruk.se/blogg/partiernas-energipolitik-2026",
      },
      {
        title: "Så blir elpriserna hösten och vintern 2026",
        publisher: "Tibber",
        url: "https://tibber.com/se/magazine/power-hacks/elpriser-host-vinter",
      },
      {
        title: "Vad händer med priset på solpaneler och batterier hösten 2026?",
        publisher: "Senergia",
        url: "https://senergia.se/teknikblogg/vad-hander-med-priset-pa-solpaneler-och-batterier-hosten-2026/",
      },
    ],
  },
  {
    slug: "kina-fasar-ut-exportrabatter-batteripriser-2027",
    status: "published",
    title:
      "Kina fasar ut exportrabatterna: batterier kan få högre priser efter årsskiftet",
    excerpt:
      "Kinas momsrabatter för exporterade solceller försvann i våras – och för batterier trappas de ned i år och försvinner helt den 1 januari 2027. Branschen väntar sig stigande hårdvarupriser. Vi förklarar mekanismen, brasklapparna och vad det betyder för dig som funderar på batteri, samtidigt som riksdagen väljer talman i morgon.",
    category: "Marknad",
    publishedAt: "2026-09-27",
    updatedAt: "2026-09-27",
    readTimeMin: 6,
    image: {
      src: "/news/kina-fasar-ut-exportrabatter-batteripriser-2027-foto.jpg",
      alt: "Genererad bild av en containerhamn i soluppgången, med stapeldiagram över Kinas exportrabatt på batterier: 9 procent tidigare, 6 procent under 2026 och 0 procent från 1 januari 2027",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Senergia",
    },
    sources: [
      {
        title:
          "Nya händelser i Kina påverkar priset på solpaneler och batterier under 2026",
        publisher: "Senergia",
        url: "https://senergia.se/nyheter/nya_handelser_i_kina_paverkar_priset_pa_batterier_och_solpaneler_2026/",
      },
      {
        title: "Vad händer med priset på solpaneler och batterier hösten 2026?",
        publisher: "Senergia",
        url: "https://senergia.se/teknikblogg/vad-hander-med-priset-pa-solpaneler-och-batterier-hosten-2026/",
      },
      {
        title: "Nya politiska och ekonomiska beslut i Kina",
        publisher: "Luma Energy",
        url: "https://luma.energy/om-luma/nyheter/nya-politiska-och-ekonomiska-beslut-i-kina/",
      },
      {
        title:
          "Photovoltaics: China will abolish export subsidies from April 1, 2026",
        publisher: "Xpert Digital",
        url: "https://xpert.digital/en/china-abolishes-export-subsidies",
      },
      {
        title: "Magdalena Andersson (S) får sonderingsuppdrag: \"Stor ödmjukhet\"",
        publisher: "SVT Nyheter",
        url: "https://www.svt.se/nyheter/inrikes/magdalena-andersson-s-far-sonderingsuppdrag-stor-odmjukhet",
      },
      {
        title: "Efter valet – vad händer nu?",
        publisher: "SVT Nyheter",
        url: "https://www.svt.se/nyheter/inrikes/efter-valet-vad-hander-nu",
      },
      {
        title: "Talmansvalet kan ge fingervisning om nästa regering",
        publisher: "Altinget",
        url: "https://www.altinget.se/artikel/talmansvalet-kan-ge-fingervisning-om-nasta-regering",
      },
    ],
  },
  {
    slug: "vinterns-elpriser-2026-prognos-dyrare-soder",
    status: "published",
    title:
      "Prognosen för vintern: 100–110 öre/kWh i söder – upp till 9 000 kr dyrare för en villa",
    excerpt:
      "Marknadens vinterprognos är dyster för södra Sverige: 100–110 öre per kilowattimme i elhandelspris för oktober–december enligt Tibber, och 6 800–9 000 kronor mer än förra vintern för en normalvilla enligt E.ON. Samtidigt är regeringsbildningen låst. Vi går igenom siffrorna, riskfaktorerna – och det du faktiskt kan styra själv före kylan.",
    category: "Elpriser",
    publishedAt: "2026-09-24",
    updatedAt: "2026-10-03",
    readTimeMin: 6,
    image: {
      src: "/news/vinterns-elpriser-2026-prognos-dyrare-soder-foto.jpg",
      alt: "Genererad bild av en röd villa i vinterlandskap, med grafik över vinterprognosen: 100–110 öre per kWh i södra Sverige och 45–55 öre i norr, samt cirka 6 800 kronor mer för en villa i elområde 3 och runt 9 000 kronor mer i elområde 4 än förra vintern",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Tibber, E.ON",
    },
    sources: [
      {
        title:
          "E.ONs elprisexpert: Vinterhalvåret kan bli tusenlappar dyrare för hushåll i södra Sverige",
        publisher: "E.ON",
        url: "https://via.tt.se/pressmeddelande/4550366/eons-elprisexpert-vinterhalvaret-kan-bli-tusenlappar-dyrare-for-hushall-i-sodra-sverige?lang=sv",
      },
      {
        title: "Så blir elpriserna hösten och vintern 2026",
        publisher: "Tibber",
        url: "https://tibber.com/se/magazine/power-hacks/elpriser-host-vinter",
      },
      {
        title: "Prognos: Här kan fast elpris slå rörligt i vinter",
        publisher: "Elskling",
        url: "https://www.elskling.se/tips-rad/nyheter/elavtal-fast-elpris-kan-sla-rorligt-i-sodra-sverige",
      },
      {
        title: "Dessa svenskar kan få 9 000 kronor dyrare el i vinter",
        publisher: "Dagens PS",
        url: "https://www.dagensps.se/privatekonomi/dessa-svenskar-kan-fa-9-000-kronor-dyrare-el-i-vinter/",
      },
      {
        title: "Talmannen ger Andersson (S) uppdraget att bilda regering",
        publisher: "SVT Nyheter",
        url: "https://www.svt.se/nyheter/inrikes/senaste-nytt-om-val-2026?inlagg=f3b2f667fdf077c25b2339423849bf8b",
      },
      {
        title: "Talmannen: Partier bör vara redo överge röda linjer",
        publisher: "SVT Nyheter",
        url: "https://www.svt.se/nyheter/inrikes/senaste-nytt-om-val-2026?inlagg=558bc2f02e92727582fcca417f52fb78",
      },
      {
        title: "Då kan elpriserna gå upp igen: \"Dominoeffekter\"",
        publisher: "SVT Nyheter",
        url: "https://www.svt.se/nyheter/inrikes/da-kan-elpriserna-ga-upp-igen-dominoeffekter",
      },
    ],
  },
  {
    slug: "valresultatet-faststallt-176-173-vad-hander-nu-elen",
    status: "published",
    title:
      "Valresultatet är fastställt: 176–173. Nu avgörs allt i riksdagen – det här betyder det för din el",
    excerpt:
      "Valmyndigheten fastställde valresultatet den 19 september: S, MP, V och C samlar 176 mandat mot Tidöpartiernas 173, och valdeltagandet steg till 84,9 procent. Men mandat är inte en regering – avgörandet flyttar nu till riksdagen. Vi går igenom tidsplanen och vad som gäller för dina stöd och din elräkning under tiden.",
    category: "Valet 2026",
    publishedAt: "2026-09-21",
    updatedAt: "2026-09-21",
    readTimeMin: 5,
    image: {
      src: "/news/valresultatet-faststallt-176-173-vad-hander-nu-elen-foto.jpg",
      alt: "Genererad bild av en tom plenisal, med stapeldiagram över det fastställda valresultatet 2026: 176 mandat för S, MP, V och C mot 173 för Tidöpartierna, med majoritetsgränsen 175 markerad",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Valmyndigheten",
    },
    sources: [
      {
        title: "Valresultat fastställt i 2026 års riksdagsval",
        publisher: "Valmyndigheten",
        url: "https://www.val.se/servicelankar/servicelankar/pressrum/nyheter--pressmeddelanden/pressmeddelande-nya/2026-09-19-valresultat-faststallt-i-2026-ars-riksdagsval",
      },
      {
        title: "Den nya riksdagen efter valet",
        publisher: "Sveriges riksdag",
        url: "https://www.riksdagen.se/sv/aktuellt/aktuelltnotiser/2026/sep/19/den-nya-riksdagen-efter-valet_cmsad780a37-f1ae-4d47-a4a7-b6ea2a69a21esv/",
      },
      {
        title: "Valmyndigheten: Resultatet fastställt",
        publisher: "SVT Nyheter",
        url: "https://www.svt.se/nyheter/inrikes/senaste-nytt-om-val-2026?inlagg=e61012eb5d0beccaf28656645890dcc6",
      },
      {
        title: "Valresultat 2026",
        publisher: "SVT Nyheter",
        url: "https://valresultat.svt.se/2026/",
      },
      {
        title: "Valresultatet för riksdagsvalet fastställt",
        publisher: "Kuriren/TT",
        url: "https://www.kuriren.nu/nyheter/sverige/artikel/valresultatet-for-riksdagsvalet-faststallt/l61z3gvj",
      },
      {
        title: "Senaste nytt om valet 2026",
        publisher: "SVT Nyheter",
        url: "https://www.svt.se/nyheter/inrikes/senaste-nytt-om-val-2026",
      },
    ],
  },
  {
    slug: "effektavgifter-2026-stoppat-krav-ny-modell-batteri",
    status: "published",
    title:
      "Effektavgifterna är i limbo: kravet stoppat, ny modell dröjer – och nätbolagen väljer själva",
    excerpt:
      "Kravet på effekttariffer i alla elnät stoppades i våras och Energimarknadsinspektionen tar fram en ny modell – klar tidigast våren 2027, på en ny regerings bord. Samtidigt väljer nätbolagen själva: de som infört effektavgifter får behålla dem, medan Ellevio tog bort sin den 1 juni. Vi reder ut vad som gäller för din nätfaktura och varför batteriet blivit det säkraste skyddet.",
    category: "Elpriser",
    publishedAt: "2026-09-18",
    updatedAt: "2026-10-03",
    readTimeMin: 6,
    image: {
      src: "/news/effektavgifter-2026-stoppat-krav-ny-modell-batteri-foto.jpg",
      alt: "Genererad bild av ett ställverk med transformator, med tidslinje för effektavgifterna: kravet stoppas i mars 2026, Ellevio tar bort sin effektavgift 1 juni, föreskrifterna upphävs senast 30 juni och Energimarknadsinspektionen föreslår ny modell senast 12 april 2027",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Regeringen, Energimarknadsinspektionen, Ellevio",
    },
    sources: [
      {
        title: "Krav på införande av effektavgifter stoppas",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/pressmeddelanden/2026/03/krav-pa-inforande-av-effektavgifter-stoppas/",
      },
      {
        title:
          "Uppdrag till Energimarknadsinspektionen att upphäva föreskrifter och lämna förslag om en ny utformning av effektavgifterna",
        publisher: "Regeringen",
        url: "https://www.regeringen.se/regeringsuppdrag/2026/03/uppdrag-till-energimarknadsinspektionen-att-upphava-foreskrifter-och-lamna-forslag-om-en-ny-utformning-av-effektavgifterna/",
      },
      {
        title:
          "Ei har fått i uppdrag att ta fram en ny modell för effektavgifter och upphäva befintliga föreskrifter",
        publisher: "Energimarknadsinspektionen",
        url: "https://ei.se/om-oss/nyheter/2026/2026-03-13-ei-har-fatt-i-uppdrag-att-ta-fram-en-ny-modell-for-effektavgifter-och-upphava-befintliga-foreskrifter",
      },
      {
        title: "Effektavgifter",
        publisher: "Energimarknadsinspektionen",
        url: "https://ei.se/konsument/el/elnatsavgiften-och-elnatsreglering/effektavgifter",
      },
      {
        title: "Nya effekttariffer väcker oro",
        publisher: "Fastighetstidningen",
        url: "https://fastighetstidningen.se/nyhet/nya-effekttariffer-vacker-oro/",
      },
      {
        title: "Kommentar: krav på införande av effekttariffer stoppas",
        publisher: "Energiföretagen Sverige",
        url: "https://www.energiforetagen.se/pressrum/nyheter/2026/mars/kommentar-krav-pa-inforande-av-effekttariffer-stoppas",
      },
      {
        title: "Senaste nytt om valet 2026",
        publisher: "SVT Nyheter",
        url: "https://www.svt.se/nyheter/inrikes/senaste-nytt-om-val-2026",
      },
      {
        title: "Nätavgifter: Ellevio tar bort effektavgiften och återgår till välkänd prismodell",
        publisher: "Ellevio",
        url: "https://www.ellevio.se/nyheter/ellevio-i-media/natavgifter-ellevio-tar-bort-effektavgiften-och-atergar-till-valkand-prismodell/",
      },
      {
        title: "Prismodell utan effektavgift",
        publisher: "Ellevio",
        url: "https://www.ellevio.se/abonnemang/prismodell-utan-effektavgift/",
      },
    ],
  },
  {
    slug: "efter-valet-2026-rysarjamnt-vad-hander-med-elen",
    status: "published",
    title:
      "Rysarjämnt efter valet: regeringsfrågan öppen – det här gäller för din el nu",
    excerpt:
      "Rödgröna 176 mandat mot Tidöpartiernas 173 i den preliminära räkningen, slutresultatet dröjer och talman väljs först den 28 september. Vi reder ut vad det ovissa läget faktiskt betyder för avdrag, elpriser och dig som funderar på solceller eller batteri.",
    category: "Valet 2026",
    publishedAt: "2026-09-15",
    updatedAt: "2026-09-15",
    readTimeMin: 6,
    image: {
      src: "/news/efter-valet-2026-rysarjamnt-vad-hander-med-elen-foto.jpg",
      alt: "Genererad bild av en valurna och valkuvert i en vallokal, med stapeldiagram över det preliminära valresultatet den 15 september 2026: 176 mandat för det rödgröna blocket mot 173 för Tidöpartierna, med majoritetsgränsen 175 markerad",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Valmyndigheten",
    },
    sources: [
      {
        title: "Rysarjämnt i valet – oppositionen leder knappt",
        publisher: "SVT Nyheter",
        url: "https://www.svt.se/nyheter/inrikes/rysarjamnt-i-valet-oppositionen-leder-knappt",
      },
      {
        title: "Senaste nytt om valet 2026",
        publisher: "SVT Nyheter",
        url: "https://www.svt.se/nyheter/inrikes/senaste-nytt-om-val-2026",
      },
      {
        title: "Valresultat 2026 – riksdag, region och kommun",
        publisher: "Valmyndigheten",
        url: "https://www.val.se/english/election-results/elections-to-the-riksdag-and-regional-and-municipal-councils/election-results-2026",
      },
      {
        title: "Valresultat 2026",
        publisher: "SVT Nyheter",
        url: "https://valresultat.svt.se/2026/",
      },
      {
        title:
          "Sveriges val – tryggare och högre eller lägre och mer varierande elpriser",
        publisher: "Energiforsk",
        url: "https://energiforsk.se/nyheter/sveriges-val-tryggare-och-hogre-eller-lagre-och-mer-varierande-elpriser/",
      },
      {
        title:
          "Bidrag för energieffektivisering i småhus kan sökas från 1 september",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/om-boverket/nyheter-aktuellt/nyheter/bidrag-for-energieffektivisering-fran-1-september/",
      },
      {
        title: "Senaste nytt om svenska valet 2026",
        publisher: "Sveriges Radio",
        url: "https://www.sverigesradio.se/artikel/senaste-nytt-om-svenska-valet-2026",
      },
    ],
  },
  {
    slug: "valet-2026-solceller-elpriser-en-vecka-kvar",
    status: "published",
    title:
      "En vecka till valet: det här avgörs för dina solceller och din elräkning",
    excerpt:
      "Söndag den 13 september är det riksdagsval, och energin är en av valrörelsens hetaste frågor. Vi går igenom sakläget för dig som har eller funderar på solceller och batteri: avdragen som gäller, striden om solstödet, kärnkraftslinjerna och vinterns elpriser.",
    category: "Valet 2026",
    publishedAt: "2026-09-06",
    updatedAt: "2026-09-06",
    readTimeMin: 7,
    image: {
      src: "/news/valet-2026-solceller-elpriser-en-vecka-kvar-foto.jpg",
      alt: "Genererad bild av en valurna och valkuvert i en vallokal, med grafik över reglerna inför valet 2026: grönt avdrag 14,55 procent för solceller och 48,5 procent för batteri och laddbox, Villaeffekten 30 procent av materialkostnaden upp till 60 000 kronor, och 60-öringen borttagen sedan 1 januari 2026",
      credit: "Grafik: Optimera Energi (genererad bild) · Källa: Boverket m.fl.",
    },
    sources: [
      {
        title: "Senaste nytt om valet 2026",
        publisher: "SVT Nyheter",
        url: "https://www.svt.se/nyheter/inrikes/senaste-nytt-om-val-2026",
      },
      {
        title: "Elpriserna 2026: Så drivs kostnaden upp",
        publisher: "Villaägarna",
        url: "https://www.villaagarna.se/debatt/energikostnader/elpriserna-2026-sa-drivs-kostnaden-upp/",
      },
      {
        title:
          "Bidrag för energieffektivisering i småhus kan sökas från 1 september",
        publisher: "Boverket",
        url: "https://www.boverket.se/sv/om-boverket/nyheter-aktuellt/nyheter/bidrag-for-energieffektivisering-fran-1-september/",
      },
      {
        title: "Valet 2026: Vilka partier är för och emot kärnkraft?",
        publisher: "Nyheter24",
        url: "https://nyheter24.se/nyheter/politik/1504671-valet-2026-vilka-partier-ar-for-och-emot-karnkraft",
      },
      {
        title: "Partiernas energipolitik inför valet 2026",
        publisher: "Elbruk",
        url: "https://www.elbruk.se/blogg/partiernas-energipolitik-2026",
      },
      {
        title: "Energipolitik inför riksdagsvalet 2026",
        publisher: "Elbyte",
        url: "https://elbyte.se/energipolitik-valet%202026",
      },
      {
        title:
          "Förändringar i skattereduktion för solceller – detta behöver du veta",
        publisher: "Höganäs kommun",
        url: "https://www.hoganas.se/arkiv/nyheter---hoganas-kommun/nyheter/2025-06-03-forandringar-i-skattereduktion-for-solceller---detta-behover-du-veta.html",
      },
    ],
  },
];

export function findNewsArticle(slug: string): NewsArticle | undefined {
  return NEWS.find((n) => n.slug === slug);
}

/** Publicerade artiklar, nyast först. */
export function publishedNews(): NewsArticle[] {
  return NEWS.filter((n) => n.status === "published").sort((a, b) =>
    a.publishedAt < b.publishedAt ? 1 : -1,
  );
}

/** "2026-09-06" -> "6 september 2026". */
export function formatNewsDate(iso: string): string {
  return new Intl.DateTimeFormat("sv-SE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

/**
 * Bildspärr (upphovsrätt). Stoppar bygget om en nyhetsbild inte är eget
 * material enligt bildpolicyn ovan – se NewsArticle["image"].
 */
export const OWN_IMAGE_CREDIT = /^(Grafik|Foto|Bild): Optimera Energi\b/;
export function newsImageIssues(list: NewsArticle[] = NEWS): string[] {
  const issues: string[] = [];
  for (const n of list) {
    if (!n.image) continue;
    if (!n.image.src.startsWith("/news/"))
      issues.push(`${n.slug}: bilden måste ligga i /public/news (inte ${n.image.src}).`);
    if (!OWN_IMAGE_CREDIT.test(n.image.credit ?? ""))
      issues.push(
        `${n.slug}: credit "${n.image.credit ?? ""}" – bara eget material är tillåtet ("Grafik: Optimera Energi …" eller "Foto: Optimera Energi").`,
      );
  }
  return issues;
}
{
  const issues = newsImageIssues();
  if (issues.length > 0)
    throw new Error(`Bildpolicyn för nyheter bryts:\n${issues.join("\n")}`);
}
