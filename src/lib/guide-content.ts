/**
 * Innehåll för publicerade guide-artiklar. Hålls separat från guides.ts
 * (metadata) så att artikel-listan är lätt att skanna och artikelinnehåll
 * är lätt att redigera utan att röra rendering-koden.
 *
 * Struktur per artikel – byggd för att citeras av Google AI Overviews,
 * ChatGPT, Perplexity m.fl.:
 *   answer    – "Kort svar" överst: 40–80 ord, börjar med svaret (siffran
 *               med enhet och år) och nämner ämnet, så att det går att
 *               citera ensamt. Nya guider har answer.
 *   tldr      – äldre guider: 3 punkter i stället för answer
 *   keyFacts  – faktaruta: siffror med enhet och giltighetsår
 *   sections  – H2 formulerad som fråga + brödtext + valfria bullets
 *   faq       – frågor/svar för FAQPage-schema och utfällbara block
 *
 * Samma redaktionella regler som resten av kunskapsbanken
 * (docs/kunskapsbank.md): varje siffra ska ha en läst källa i guidens
 * `sources`, primärkällor först, ingen säljton. `node scripts/kb-check.mjs`
 * kontrollerar guider med answer.
 */

export type GuideSection = {
  h2: string;
  body: string[];
  bullets?: string[];
};

export type GuideContent = {
  answer?: string;
  tldr?: string[];
  keyFacts?: { label: string; value: string }[];
  sections: GuideSection[];
  faq: { q: string; a: string }[];
};

export const GUIDE_CONTENT: Record<string, GuideContent> = {
  "nya-regler-varmepumpar-2027": {
    answer:
      "Från 1 januari 2027 får nya luft-vattenvärmepumpar på upp till 12 kW, både monoblock och split, inte släppas ut på EU-marknaden om köldmediet har ett GWP-värde på 150 eller mer, enligt EU:s f-gasförordning. Samma gräns gäller andra fristående värmepumpar på upp till 50 kW. Det stoppar till exempel köldmediet R32, som har GWP 675, i de produkterna. För delade luft-luftvärmepumpar kommer gränsen 2029. Redan installerade värmepumpar berörs inte.",
    keyFacts: [
      { label: "Luft-vatten upp till 12 kW (2027)", value: "Monoblock och split: inga nya med köldmedium med GWP 150 eller mer från 1 januari 2027" },
      { label: "Fristående värmepumpar (2027)", value: "Upp till 12 kW och 12–50 kW: samma gräns från 1 januari 2027" },
      { label: "Luft-luft split upp till 12 kW", value: "GWP 150 eller mer förbjuds från 1 januari 2029, alla f-gaser från 1 januari 2035" },
      { label: "Köldmedier", value: "R32 har GWP 675 och propan (R290) GWP 0,02 enligt förordningen" },
      { label: "Lager", value: "Lagligt utsläppta produkter får levereras vidare i ett år efter förbudsdatumet" },
      { label: "Befintlig värmepump", value: "Berörs inte – förbuden gäller nya produkter som släpps ut på marknaden" },
    ],
    sections: [
      {
        h2: "Vilka nya regler gäller för värmepumpar 2027?",
        body: [
          "Från 1 januari 2027 får nya luft-vattenvärmepumpar och fristående värmepumpar inte släppas ut på EU-marknaden om de innehåller fluorerade växthusgaser, f-gaser, med ett GWP-värde på 150 eller mer. Det står i bilaga IV till EU:s f-gasförordning (EU) 2024/573, som har tillämpats sedan den 11 mars 2024.",
          "GWP står för global uppvärmningspotential. Den anger hur mycket ett kilo av en gas värmer klimatet jämfört med ett kilo koldioxid under 100 år. Ju lägre värde, desto mindre klimatpåverkan om köldmediet läcker ut.",
        ],
        bullets: [
          "Delade luft-vattensystem (split) på upp till 12 kW: GWP 150 eller mer förbjuds från 1 januari 2027.",
          "Fristående värmepumpar, som monoblock, på upp till 12 kW: GWP 150 eller mer förbjuds från 1 januari 2027, och alla f-gaser från 1 januari 2032.",
          "Fristående värmepumpar på mer än 12 kW men högst 50 kW: GWP 150 eller mer förbjuds från 1 januari 2027.",
          "Undantag finns om säkerhetskrav på platsen inte tillåter köldmedier med lägre GWP. Då är gränsen för fristående värmepumpar GWP 750.",
        ],
      },
      {
        h2: "Vad räknas som en fristående värmepump?",
        body: [
          "En fristående värmepump är enligt förordningen ett komplett fabrikstillverkat system där inga delar som innehåller gas ansluts på plats. En monoblock-luftvattenvärmepump, där hela köldmediekretsen sitter i utedelen, är ett sådant system. I ett delat system, en split, kopplas köldmediebärande delar ihop på plats.",
          "Även en frånluftsvärmepump räknas som fristående om hela köldmediekretsen är fabrikstillverkad och inga gasförande delar ansluts vid installationen. Är du osäker, fråga leverantören vilket köldmedium pumpen har och vilket GWP-värde det har.",
        ],
      },
      {
        h2: "Gäller de nya reglerna luftvärmepumpar, alltså luft-luft?",
        body: [
          "Inte 2027. För delade luft-luftsystem på upp till 12 kW, den vanliga luftvärmepumpen med en innedel och en utedel, förbjuds köldmedier med GWP 150 eller mer från 1 januari 2029. Från 1 januari 2035 förbjuds alla f-gaser i delade system på upp till 12 kW.",
          "För större delade system, över 12 kW, gäller GWP 750 eller mer från 1 januari 2029 och GWP 150 eller mer från 1 januari 2033. Undantag finns om säkerhetskrav på platsen kräver det.",
        ],
      },
      {
        h2: "Blir R32 förbjudet, och vilket nytt köldmedium används i värmepumpar?",
        body: [
          "R32 förbjuds inte som ämne, men det får inte användas i nya produkter som omfattas av förbuden. R32, som i förordningen heter HFC-32, har GWP 675 och ligger alltså över gränsen 150. Det betyder att nya luft-vattenvärmepumpar och fristående värmepumpar inte kan släppas ut med R32 från 2027, medan nya delade luft-luftvärmepumpar får ha R32 till och med 2028.",
          "Propan, med beteckningen R290, är inte en f-gas och har GWP 0,02 enligt förordningen. Det är ett exempel på ett köldmedium som klarar gränsen, och det finns redan luft-vattenvärmepumpar med propan. Förordningen anger bara gränsvärdena, inte vilket köldmedium tillverkarna ska välja.",
        ],
      },
      {
        h2: "Måste jag byta min värmepump?",
        body: [
          "Nej. Förbuden i bilaga IV gäller utsläppande på marknaden, alltså när en produkt för första gången tillhandahålls i EU, enligt Naturvårdsverket. En värmepump som redan är installerad får du fortsätta använda.",
          "Utrustning som lagligt släppts ut på marknaden före ett förbudsdatum får dessutom levereras vidare under ett år från förbudsdatumet, om det kan visas att den släpptes ut lagligt, enligt Kemikalieinspektionen. Det kan alltså finnas luft-vattenvärmepumpar med R32 kvar till försäljning under 2027. Kemikalieinspektionen är marknadskontrollmyndighet för reglerna.",
        ],
      },
    ],
    faq: [
      {
        q: "Vilka nya regler gäller för värmepumpar 2027?",
        a: "Från 1 januari 2027 får nya luft-vattenvärmepumpar på upp till 12 kW och fristående värmepumpar på upp till 50 kW inte släppas ut på EU-marknaden med köldmedier som har GWP 150 eller mer, enligt EU:s f-gasförordning. Befintliga värmepumpar berörs inte.",
      },
      {
        q: "Är R32 förbjudet i värmepumpar?",
        a: "Inte som ämne, men R32 har GWP 675 och får därför inte finnas i nya luft-vattenvärmepumpar på upp till 12 kW eller fristående värmepumpar som släpps ut från 2027. I nya delade luft-luftvärmepumpar på upp till 12 kW förbjuds R32 från 1 januari 2029.",
      },
      {
        q: "Blir luftvärmepumpar förbjudna?",
        a: "Nej. Delade luft-luftvärmepumpar på upp till 12 kW får inte ha köldmedier med GWP 150 eller mer från 2029 och inga f-gaser alls från 2035. Pumparna får fortfarande säljas med köldmedier som klarar kraven, och redan installerade pumpar får användas.",
      },
      {
        q: "Får man köpa en luft-vattenvärmepump med R32 under 2027?",
        a: "Det kan gå. Utrustning som lagligt släppts ut på marknaden före förbudsdatumet får levereras vidare under ett år från förbudsdatumet, om det kan visas att den släpptes ut lagligt, enligt Kemikalieinspektionen.",
      },
    ],
  },
  "luft-vattenvarmepump-vinter": {
    answer: "En luft-vattenvärmepump värmer huset även vid minusgrader, men effekten och verkningsgraden sjunker när det blir riktigt kallt. I södra och mellersta Sverige fungerar den bra året om, eftersom det sällan blir kallare än −20 °C. Under −25 °C kan pumpen stanna, enligt ett faktablad för kommunernas energi- och klimatrådgivare (2022). De kallaste dagarna hjälper elpatronen till. Luft-vatten har ett SCOP på 3,0–4,5, enligt energi- och klimatrådgivningen 2025.",
    keyFacts: [
      {
        label: "Fungerar året om",
        value: "I södra och mellersta Sverige, där det sällan blir kallare än −20 °C (faktablad för energi- och klimatrådgivare 2022)",
      },
      {
        label: "Kan stanna",
        value: "Vid under −25 °C – därför behövs en kompletterande värmekälla",
      },
      {
        label: "De kallaste dagarna",
        value: "Elpatronen eller en annan värmekälla tillför extra värme, i villor oftast el",
      },
      {
        label: "SCOP enligt energi- och klimatrådgivningen 2025",
        value: "Luft-vatten 3,0–4,5, bergvärme 4,0–5,5",
      },
      {
        label: "Vinterråd från Energimyndigheten",
        value: "Led bort avfrostningsvattnet från utedelen så att det inte bildas is",
      },
    ],
    sections: [
      {
        h2: "Fungerar en luft-vattenvärmepump på vintern?",
        body: [
          "Ja, den hämtar värme ur uteluften även när det är minusgrader, men ju kallare det blir, desto mindre värme finns att hämta. Därför fungerar den inte lika effektivt i norra Sverige med långa, kalla vintrar, enligt Energimyndigheten, som skriver att den passar bra för både mindre och större hus i södra Sverige.",
          "Energi- och klimatrådgivningen skriver att värmepumpar som tar värmen ur uteluften lämpar sig bäst i södra och mellersta Sverige, eftersom de inte är lika effektiva när det är riktigt kallt ute. Boverket påpekar att de ger mindre effekt i norra Sverige, där det inte finns så mycket värme i uteluften när det är riktigt kallt.",
        ],
      },
      {
        h2: "Hur kallt klarar en luft-vattenvärmepump?",
        body: [
          "En luft-vattenvärmepump fungerar bra året om i södra och mellersta Sverige, eftersom temperaturen där sällan går under −20 °C. Vid temperaturer under −25 °C kan pumpen stanna, och därför behöver den kompletteras med en annan värmekälla. Det står i ett faktablad som togs fram 2022 för kommunernas energi- och klimatrådgivare.",
          "Hur stor effekt pumpen ska ha beror bland annat på var i landet du bor och på husets effektbehov, skriver Boverket. Energi- och klimatrådgivningen råder dig också att se till att pumpen är gjord för uppvärmning och kalla klimat, eftersom samma typ av maskin i andra delar av världen främst används för kylning.",
        ],
      },
      {
        h2: "Varför behövs en elpatron de kallaste dagarna?",
        body: [
          "Därför att värmepumpar sällan dimensioneras för att klara hela husets värmebehov. Det blir för dyrt, och i stället tillförs extra värme när det är som kallast, i villor oftast med el, enligt energi- och klimatrådgivningen. I en luft-vattenvärmepump kan det till exempel vara pumpens egen elpatron.",
          "Rätt dimensionerad behöver pumpen inte mycket sådan spetsenergi, men en för liten värmepump kräver mycket spetsenergi och ger hög driftkostnad. Elpatronen värmer också huset om värmepumpen slutar fungera, så ett fel kan märkas först på elräkningen. Läs därför av pumpens kontrollpanel regelbundet, eftersom larmet ofta bara syns där, råder energi- och klimatrådgivningen.",
        ],
      },
      {
        h2: "Hur effektiv är en luft-vattenvärmepump när det är kallt?",
        body: [
          "Mindre effektiv än en bergvärmepump. Energi- och klimatrådgivningen anger ett SCOP, ett säsongsmedelvärde för hur mycket värme pumpen ger per kWh el, på 3,0–4,5 för luft-vatten mot 4,0–5,5 för bergvärme. SCOP mäts för tre klimatzoner i Europa, och Sverige hör till zonen för kalla klimat, så jämför värdet för just den zonen på energimärkningen.",
          "Du kan själv hjälpa pumpen. Håll framledningstemperaturen, alltså temperaturen på vattnet ut till radiatorerna, så låg som möjligt. Då behöver pumpen inte värma vattnet lika mycket och kräver mindre spetsenergi, enligt energi- och klimatrådgivningen.",
        ],
      },
      {
        h2: "Vad ska man tänka på med en luft-vattenvärmepump vintertid?",
        body: [
          "Myndigheterna och energi- och klimatrådgivningen ger de här råden:",
        ],
        bullets: [
          "Led bort avfrostningsvattnet från utedelen, så att det inte bildas ett isberg under pumpen eller en isgata vid entrén (Energimyndigheten).",
          "Placera utedelen där den inte stör grannarna eller din egen nattsömn (Energimyndigheten).",
          "Håll koll på larm på kontrollpanelen, eftersom elpatronen kan dölja att värmepumpen har slutat fungera (energi- och klimatrådgivningen).",
          "Välj rätt effekt för var i landet du bor och för husets effektbehov (Boverket).",
        ],
      },
    ],
    faq: [
      {
        q: "Hur kallt klarar en luftvärmepump?",
        a: "En luft-vattenvärmepump fungerar bra året om i södra och mellersta Sverige, där det sällan blir kallare än −20 °C, och under −25 °C kan den stanna, enligt ett faktablad för kommunernas energi- och klimatrådgivare. Ju kallare det är, desto lägre blir effekten och verkningsgraden, och de kallaste dagarna behövs extra värme från elpatronen eller en annan värmekälla.",
      },
      {
        q: "Behöver en luft-vattenvärmepump elpatron?",
        a: "I praktiken ja. Värmepumpar dimensioneras sällan för hela husets värmebehov, så de kallaste dagarna tillförs extra värme, i villor oftast med el, enligt energi- och klimatrådgivningen. I en luft-vattenvärmepump kan det till exempel vara pumpens egen elpatron.",
      },
      {
        q: "Fungerar en luft-vattenvärmepump i norra Sverige?",
        a: "Den fungerar, men inte lika effektivt som i söder, eftersom vintrarna är långa och kalla och det finns mindre värme att hämta i uteluften, enligt Energimyndigheten och Boverket. Där behövs mer extra värme från elpatronen eller en annan värmekälla.",
      },
      {
        q: "Vilket SCOP har en luft-vattenvärmepump?",
        a: "3,0–4,5 enligt energi- och klimatrådgivningen 2025, mot 4,0–5,5 för bergvärme. SCOP är ett säsongsmedelvärde för hur mycket värme pumpen ger per kWh el. Jämför värdet för kallt klimat på energimärkningen, eftersom Sverige hör till den klimatzonen.",
      },
    ],
  },
  "varmepump-vattenburen-varme": {
    answer: "Vattenburen värme, alltså radiatorer eller golvvärme där varmt vatten cirkulerar, fungerar med bergvärme-, jordvärme-, sjövärme-, luft-vatten- och frånluftsvärmepumpar. De kan också värma tappvarmvattnet. En luft-luftvärmepump blåser ut varm luft och kopplas inte till radiatorerna. Med golvvärme blir värmepumpen effektivare, eftersom golvvärmen klarar sig med lägre vattentemperatur än radiatorer, enligt Energimyndigheten. Saknar huset vattenburen värme ger Villaeffekten 2026 bidrag för att installera det.",
    keyFacts: [
      {
        label: "Fungerar med vattenburen värme",
        value: "Berg-, jord-, sjö-, luft-vatten- och frånluftsvärmepump",
      },
      {
        label: "Fungerar inte",
        value: "Luft-luftvärmepump – den värmer rumsluften, inte vattnet i radiatorerna",
      },
      {
        label: "Golvvärme",
        value: "Gör värmepumpen effektivare, eftersom vattnet kan hålla lägre temperatur än i radiatorer",
      },
      {
        label: "SCOP enligt energi- och klimatrådgivningen 2025",
        value: "Bergvärme 4,0–5,5, jord- och sjövärme 4,0–5,0, luft-vatten 3,0–4,5, frånluft 2,5–4,0",
      },
      {
        label: "Byta till vattenburet",
        value: "Cirka 6 000–10 000 kr per radiator inklusive rördragning och moms (Energimyndigheten 2023); värmepumpen tillkommer",
      },
      {
        label: "Villaeffekten 2026",
        value: "30 % av materialet, högst 60 000 kr per hus, för nytt vattenburet system och styrbar värmepump",
      },
    ],
    sections: [
      {
        h2: "Vilka värmepumpar fungerar med vattenburen värme?",
        body: [
          "Bergvärme-, jordvärme-, sjövärme-, luft-vatten- och frånluftsvärmepumpar fungerar med vattenburen värme. Värmepumpen värmer vatten som cirkulerar ut till husets radiatorer eller golvslingor, och den kan också värma tappvarmvattnet till kranar och duschar.",
          "Vilken som passar beror på huset. Enligt Energimyndigheten är bergvärmepumpen ett alternativ för större hus med många boende, och den förutsätter att det går att borra där huset ligger. En markvärmepump, även kallad jordvärmepump, hämtar värmen ur ytjorden och passar där det inte går att borra men finns gott om mark. En luft-vattenvärmepump passar både mindre och större hus i södra Sverige men fungerar inte lika effektivt när det är riktigt kallt ute. En frånluftsvärmepump tar vara på värmen i ventilationsluften i hus med mekanisk ventilation, men luften räcker inte alltid till hela behovet av värme och varmvatten.",
          "En luft-luftvärmepump fungerar annorlunda. Den blåser ut varm luft i rummet genom en innedel och kopplas inte till radiatorerna, och den gör sig bäst i hus med öppen planlösning, skriver energi- och klimatrådgivningen. Enligt Energimyndigheten kan den komplettera annan uppvärmning, och den är ett av få enklare alternativ för den som har direktverkande el.",
        ],
      },
      {
        h2: "Fungerar värmepump med vattenburen golvvärme?",
        body: [
          "Ja, och golvvärme gör värmepumpen effektivare än radiatorer. Enligt Energimyndigheten blir alla värmepumpar utom luft-luftvärmepumpen ännu mer effektiva med vattenburen golvvärme, eftersom golvvärmen kan hålla lägre temperatur än radiatorerna.",
          "Det handlar om framledningstemperaturen, alltså temperaturen på vattnet som går ut till golvslingorna eller elementen. Ju lägre den är, desto mindre behöver värmepumpen värma vattnet och desto mindre spetsvärme behövs, skriver energi- och klimatrådgivningen. Spetsvärme är den extra värme, i villor oftast el, som tar över när värmepumpen inte räcker till.",
          "Golvvärme ger dessutom en jämn temperatur, och enligt Energimyndigheten upplever många att ett varmt golv ökar komforten. Har du radiatorer fungerar värmepumpen ändå. Se till att värmekurvan, som styr hur varmt vattnet blir vid olika utetemperaturer, är rätt inställd, råder Boverket.",
        ],
      },
      {
        h2: "Vilken värmepump är mest effektiv med vattenburen värme?",
        body: [
          "Bergvärme har högst årsvärmefaktor i energi- och klimatrådgivningens jämförelse från 2025, med SCOP 4,0–5,5. Jord- och sjövärme ligger på 4,0–5,0, luft-vatten på 3,0–4,5 och frånluft på 2,5–4,0. SCOP är ett säsongsmedelvärde för hur många kilowattimmar värme pumpen ger per kilowattimme el.",
          "Värdena varierar mycket med teknisk lösning och var huset ligger. Jämför därför SCOP för kallt klimat, som är det som gäller i Sverige, och titta på energimärkningen. Enligt Energimyndigheten hamnar bergvärmepumpar i klass A++ eller A+++ och luft-vattenvärmepumpar i A+, A++ och ibland A+++ på skalan för att värma rummen.",
        ],
      },
      {
        h2: "Behöver värmepumpen en vattentank?",
        body: [
          "Ofta har den en. Det är vanligt att värmepumpar som är kopplade till vattenburen värme har en ackumulatortank, en isolerad tank som lagrar varmvatten och jämnar ut energianvändningen över tid, enligt energi- och klimatrådgivningen.",
          "Med en ackumulatortank kan du värma vatten när elen är billig. Boverket föreslår att du överväger en tank för att lagra energi när spotpriset är lågt, vilket kräver ett elavtal med timpris. Har du solceller kan solelen värma vatten på dagen som används på kvällen och natten.",
          "Ett vattenburet system har också ett expansionskärl, oftast rött, som tar upp vattnets volymförändringar när temperaturen ändras. Knackar du på kärlet ska det låta dovt. Låter det dämpat och stumt kan kärlet behöva bytas, enligt energi- och klimatrådgivningen.",
        ],
      },
      {
        h2: "Vad kostar det att byta till vattenburen värme?",
        body: [
          "En fingervisning från Energimyndigheten är 6 000–10 000 kr per radiator, inklusive rördragning och moms. Värmepumpen, pannan eller fjärrvärmecentralen tillkommer. Siffran är från 2023, och kostnaden beror framför allt på husets storlek och planlösning och på hur många element eller hur stor golvyta du behöver.",
          "Minska värmebehovet först, till exempel med tätare fönster och dörrar eller bättre isolering, så slipper du betala för ett för stort system. I ett hus med två våningar kan det räcka med vattenburen värme på nedervåningen och direktverkande el kvar på övervåningen, enligt Energimyndigheten. Efter bytet kan du troligen säkra ned huvudsäkringen – kontakta elnätsföretaget.",
          "Villaeffekten ger 2026 bidrag med 30 % av materialkostnaden, högst 60 000 kr per hus, för en nyinstallation av vattenburen värme. Att byta enstaka radiatorer räknas inte. Huset ska ha värdeår före 1990 och inte vara anslutet till fjärrvärme, och du ska äga och bo i det. Bidrag under 10 000 kr betalas inte ut.",
        ],
      },
      {
        h2: "Hur stor värmepump behöver huset?",
        body: [
          "Låt installatören räkna på husets hela behov av värme och varmvatten. En för stor värmepump blir en onödig kostnad, och en för liten kräver mycket spetsvärme till hög driftkostnad, skriver energi- och klimatrådgivningen. Det är vanligt att värmepumpen inte dimensioneras för hela behovet, utan kompletteras med el de kallaste dagarna.",
          "Kontrollera också med elnätsföretaget att elnätet räcker för värmepumpen. Beroende på vad du har i dag kan du behöva en större huvudsäkring eller ett annat elnätsavtal, vilket kan påverka kostnaden.",
        ],
      },
    ],
    faq: [
      {
        q: "Kan man ha luft-luftvärmepump med vattenburen värme?",
        a: "Den kan inte kopplas till radiatorerna, eftersom den värmer rumsluften genom en innedel. Däremot kan den komplettera ett vattenburet system, och den gör sig bäst i rum med öppen planlösning.",
      },
      {
        q: "Är golvvärme eller radiatorer bäst med värmepump?",
        a: "Golvvärme gör värmepumpen effektivast, eftersom den klarar sig med lägre vattentemperatur än radiatorer, enligt Energimyndigheten. Radiatorer fungerar också. Håll framledningstemperaturen så låg som möjligt och se till att värmekurvan är rätt inställd.",
      },
      {
        q: "Vad är en ackumulatortank?",
        a: "En isolerad tank som lagrar varmvatten från värmepumpen och jämnar ut energianvändningen över tid. Med ett elavtal med timpris kan du värma vattnet när elen är billig, och med solceller kan dagens solel värma vatten till kvällen.",
      },
      {
        q: "Får man bidrag för att byta till vattenburen värme?",
        a: "Ja, Villaeffekten ger 2026 bidrag för en nyinstallation av vattenburen värme, men inte för att byta enstaka radiatorer. Bidraget är 30 % av materialkostnaden, minst 10 000 och högst 60 000 kr per hus, och huset ska ha värdeår före 1990 och sakna fjärrvärme. Ansökan görs till länsstyrelsen inom sex månader från att arbetet börjat.",
      },
      {
        q: "Kan man ha vattenburen värme på bara en våning?",
        a: "Ja. Energimyndigheten nämner att du i ett tvåvåningshus kan installera vattenburen värme på nedervåningen och behålla direktverkande el på övervåningen, vilket gör bytet billigare.",
      },
    ],
  },
  "byta-bergvarmepump": {
    answer: "Det finns ingen fast livslängd för en bergvärmepump: varken Energimyndighetens eller energi- och klimatrådgivningens värmepumpsguide anger ett antal år. Tecken på att det kan vara dags att byta är att pumpen larmar eller står still medan elen tar över, vilket syns på elräkningen, eller att den går på ett köldmedium som inte längre får användas. Borrhålet kan behållas om det räcker för den nya pumpens effekt. Ett byte ger 2026 rotavdrag och kan ge Villaeffekten.",
    keyFacts: [
      {
        label: "Livslängd",
        value: "Ingen officiell siffra – service en gång om året eller vartannat år, enligt energi- och klimatrådgivningen",
      },
      {
        label: "Tecken på att byta",
        value: "Larm, stopp när elen tar över, stigande elräkning eller köldmedium som inte längre får användas",
      },
      {
        label: "Borrhålet",
        value: "Kan behållas om längden räcker för den nya pumpens effekt och husets behov",
      },
      {
        label: "Rotavdrag 2026",
        value: "30 % av arbetet; vid fast pris räknas 35 % av totalpriset som arbete, alltså cirka 10,5 % i avdrag",
      },
      {
        label: "Villaeffekten 2026",
        value: "30 % av materialet, högst 60 000 kr per hus, för en styrbar bergvärmepump i hus med värdeår före 1990",
      },
      {
        label: "Anmälan",
        value: "Krävs för att inrätta en anläggning, till exempel ett nytt borrhål – fråga kommunen om ett rent pumpbyte",
      },
    ],
    sections: [
      {
        h2: "Hur länge håller en bergvärmepump?",
        body: [
          "Det finns ingen officiell livslängd. Varken Energimyndighetens guide för att välja värmepump eller energi- och klimatrådgivningens värmepumpsguide från 2025 anger hur många år en bergvärmepump håller. Energi- och klimatrådgivningen betonar i stället skötseln: service en gång om året eller vartannat år, helst före uppvärmningssäsongen.",
          "Borrhålet är en annan sak än pumpen. Det laddas upp med värme igen varje sommar, enligt Boverket. Om det räcker för en ny pump avgörs av dimensioneringen, se nedan.",
        ],
      },
      {
        h2: "När är det dags att byta bergvärmepump?",
        body: [
          "Tecken på att det är dags är att pumpen larmar, står still eller behöver repareras ofta. Går pumpen sönder tar spetsvärmen över, i villor oftast el. Huset blir fortfarande varmt men energianvändningen avsevärt högre, och det kan märkas först på nästa elräkning, skriver energi- och klimatrådgivningen. Läs därför av kontrollpanelen regelbundet eller koppla pumpen till mobilen så att du får larmen.",
          "Köldmediet kan också avgöra. Sedan 2020 är köldmedier med för högt klimatavtryck förbjudna enligt EU:s F-gasförordning, och reglerna skärps löpande. Vissa köldmedier får inte längre användas, och byter du pump bör du välja ett köldmedium som håller över tid, råder energi- och klimatrådgivningen.",
          "En pump med högre årsvärmefaktor drar mindre el för samma värme. Bergvärmepumpar ligger på SCOP 4,0–5,5 i energi- och klimatrådgivningens jämförelse från 2025 och hamnar i energiklass A++ eller A+++ enligt Energimyndigheten. Hur mycket du sparar beror på hur mycket värme och varmvatten huset behöver, vilken pump du väljer och vad elen kostar.",
        ],
      },
      {
        h2: "Kan man behålla borrhålet när man byter bergvärmepump?",
        body: [
          "Ja, om borrhålet räcker för den nya pumpen. Dimensioneringen gäller både pumpens effekt och borrhålets längd, och en installatör ska se till att borrhålet är rätt dimensionerat, enligt Boverket.",
          "Har huset fått mindre värmebehov sedan borrhålet gjordes, till exempel efter tilläggsisolering eller nya fönster, kan en mindre pump räcka. Boverket skriver att borrhålet då inte behöver bli lika djupt. Ska den nya pumpen ge mer effekt än den gamla behöver installatören kontrollera att borrhålet klarar det.",
          "Behövs ett nytt eller djupare hål gäller samma regler som vid en ny installation: anmälan till kommunen och, som tumregel, minst 20 meter till andra borrhål, enligt energi- och klimatrådgivningen.",
        ],
      },
      {
        h2: "Behöver man göra en ny anmälan när man byter bergvärmepump?",
        body: [
          "Det beror på vad som görs. Enligt förordningen om miljöfarlig verksamhet och hälsoskydd får ingen inrätta en värmepumpsanläggning för att ta värme ur mark, ytvatten eller grundvatten utan att först anmäla det till kommunen. Kommunen får också kräva tillstånd i hela eller delar av kommunen, till exempel i vattenskyddsområden. Ett nytt eller djupare borrhål ska alltså anmälas.",
          "Byter du bara pumpen och behåller borrhålet säger förordningen inget uttryckligt. Fråga kommunens miljöförvaltning innan arbetet börjar.",
        ],
      },
      {
        h2: "Vad får man i rotavdrag och Villaeffekten när man byter bergvärmepump?",
        body: [
          "Att byta ut en värmepump ger rotavdrag med 30 % av arbetskostnaden. Vid fast pris räknas arbetet enligt Skatteverkets schablon som 35 % av totalpriset för en vätska-vattenvärmepump som bergvärme, så avdraget blir cirka 10,5 % av totalpriset.",
          "Villaeffekten kan ge 30 % av materialkostnaden, högst 60 000 kr per hus, för en styrbar bergvärmepump. Förordningen kräver inte att huset saknar värmepump, så även ett byte kan ge bidrag om övriga villkor är uppfyllda: huset ska ha värdeår före 1990 och inte vara anslutet till fjärrvärme, och du ska äga och bo i det. Bidrag under 10 000 kr betalas inte ut, och pumpen får inte ha lägre energimärkning än de två högsta klasserna som i betydande grad används för produktgruppen, enligt Boverket. Länsstyrelsen prövar ansökan, så fråga där innan du beställer.",
          "Räkneexempel med påhittat pris: en ny bergvärmepump i befintligt borrhål för 120 000 kr till fast pris, varav 78 000 kr material på fakturan. Arbetet räknas som 42 000 kr och rotavdraget blir 12 600 kr. Villaeffekten blir 23 400 kr. Rotavdraget räknas på arbetet och bidraget på materialet.",
        ],
      },
      {
        h2: "Vad ska man tänka på när man väljer ny bergvärmepump?",
        body: [
          "Ge installatören korrekta uppgifter om husets energianvändning. En för stor pump blir en onödig kostnad och en för liten kräver mycket spetsvärme, enligt energi- och klimatrådgivningen. Har värmebehovet ändrats sedan den gamla pumpen installerades är det ett skäl att räkna om.",
          "Välj en styrbar pump om du vill ha Villaeffekten. Styrbar betyder att värmen kan planeras och justeras automatiskt efter till exempel utetemperatur eller elpris, enligt Boverket. En bergvärmepump kan också kompletteras med frikyla, som kyler huset på sommaren med hjälp av den cirka 10 grader kalla vätskan från borrhålet.",
          "Efter bytet: kontrollera att värmekurvan och vattentrycket är rätt inställda, fyll vid behov på köldbärarvätska i expansionskärlet under den första vintern och följ upp elanvändningen det första året, råder Boverket.",
        ],
      },
    ],
    faq: [
      {
        q: "Hur länge håller en bergvärmepump?",
        a: "Det finns ingen officiell siffra. Energimyndighetens och energi- och klimatrådgivningens värmepumpsguider anger ingen livslängd i år, och energi- och klimatrådgivningen betonar service en gång om året eller vartannat år. Borrhålet laddas upp med värme varje sommar och kan användas av en ny pump om det räcker för dess effekt.",
      },
      {
        q: "Måste man borra nytt när man byter bergvärmepump?",
        a: "Nej, inte om borrhålet räcker för den nya pumpen och husets behov. Det ska installatören kontrollera. Behöver den nya pumpen mer effekt än hålet klarar kan det behövas ett djupare eller ett nytt hål, och det ska anmälas till kommunen.",
      },
      {
        q: "Kan man få Villaeffekten för att byta bergvärmepump?",
        a: "Ja, förordningen ger bidrag för installation av en styrbar bergvärmepump och kräver inte att huset saknar värmepump. Huset ska ha värdeår före 1990 och inte ha fjärrvärme, och du ska äga och bo i det. Bidraget är 30 % av materialkostnaden, minst 10 000 och högst 60 000 kr per hus. Fråga länsstyrelsen innan du beställer.",
      },
      {
        q: "Ger byte av värmepump rotavdrag?",
        a: "Ja. Skatteverket räknar installation och byte av värmepumpar som rotarbete. Avdraget är 30 % av arbetskostnaden, och vid fast pris räknas arbetet som 35 % av totalpriset för bergvärme.",
      },
    ],
  },
  "varmvattenberedare-med-inbyggd-varmepump": {
    answer: "En varmvattenberedare med inbyggd värmepump, även kallad värmepumpsberedare, värmer tappvarmvattnet med en värmepump som hämtar värme ur uteluften, rumsluften eller husets frånluft. Den drar mindre el än en beredare som bara värms med el, enligt Energimyndigheten. Är den styrbar ger den 2026 bidrag via Villaeffekten: 30 % av materialkostnaden, minst 10 000 kr och högst 60 000 kr per hus.",
    keyFacts: [
      {
        label: "Värmekälla",
        value: "Uteluften, luften i rummet där beredaren står eller frånluften från ventilationen, enligt Boverket",
      },
      {
        label: "Elanvändning",
        value: "Lägre än för en beredare som bara värms med el, enligt Energimyndigheten",
      },
      {
        label: "Bidrag 2026 (Villaeffekten)",
        value: "30 % av materialkostnaden, minst 10 000 kr och högst 60 000 kr per hus",
      },
      {
        label: "Minsta materialkostnad för bidrag",
        value: "33 334 kr – annars blir bidraget under 10 000 kr och lämnas inte",
      },
      {
        label: "Krav på huset",
        value: "Värdeår före 1990, ingen fjärrvärme, och du äger och bor i huset",
      },
      {
        label: "Temperatur i tanken",
        value: "Över 60 °C för att motverka legionella, enligt Energimyndigheten",
      },
    ],
    sections: [
      {
        h2: "Vad är en varmvattenberedare med inbyggd värmepump?",
        body: [
          "Det är en varmvattenberedare som värmer tappvarmvattnet med en inbyggd värmepump. Värmepumpen tar vara på värme från uteluften, från luften i rummet där beredaren står eller från luften som lämnar huset genom ventilationen, enligt Boverket. Den kallas ibland också värmepumpsberedare.",
          "Tappvarmvatten är vattnet till kranar och duschar. Beredaren värmer bara det, inte husets element. Energimyndigheten påpekar att en luft-luftvärmepump inte kan värma vattnet till kranar och duschar, och att det finns varmvattenberedare med värmepump som drar mindre el än beredare som bara värms med el. I ett hus med direktverkande el är beredaren därför ett sätt att minska elen till varmvattnet.",
        ],
      },
      {
        h2: "Hur mycket el sparar en värmepumpsberedare?",
        body: [
          "Den drar mindre el än en varmvattenberedare som bara värms med el, enligt Energimyndigheten. Hur mycket mindre beror på modellen, hur mycket varmvatten ni använder och var värmepumpen hämtar sin värme. Jämför därför modellernas energimärkning, som visar energiklassen och hur mycket vatten beredaren klarar av att producera.",
          "Välj storlek efter behovet. En beredare i storleken medium kan vara lagom för ett litet hushåll, medan en större passar en villa där flera vill duscha direkt efter varandra, enligt Energimyndigheten.",
          "Vattnet i tanken bör hålla över 60 °C. Högre temperatur än så är slöseri med energi, och lägre ger risk för legionellabakterier, skriver Energimyndigheten.",
        ],
      },
      {
        h2: "Kan man få bidrag för en värmepumpsberedare?",
        body: [
          "Ja, om den är styrbar och huset uppfyller villkoren. Installation av en styrbar varmvattenberedare med inbyggd värmepump är en av åtgärderna i Boverkets bidrag för energieffektivisering i småhus, som kallas Villaeffekten.",
          "Bidraget är högst 30 procent av materialkostnaden inklusive moms och högst 60 000 kr per hus. Det lämnas inte om det blir under 10 000 kr, så materialet måste kosta minst 33 334 kr. Söker du bara för beredaren och den kostar mindre än så blir det alltså inget bidrag.",
          "Huset ska ha värdeår före 1990 och inte vara anslutet till fjärrvärme, och du ska äga och stadigvarande bo i det. Produkten måste ligga i någon av de två högsta energiklasser som används i betydande grad inom produktgruppen, bedömt utifrån EU:s produktdatabas EPREL. Styrbar betyder i Boverkets beskrivning av styrbara värmepumpar att uppvärmningen planeras och justeras automatiskt efter till exempel temperaturen, ditt behov eller elpriset.",
        ],
      },
      {
        h2: "Hur söker man Villaeffekten för en värmepumpsberedare?",
        body: [
          "Du söker i Boverkets e-tjänst, och länsstyrelsen i det län där huset ligger handlägger ansökan. Ansökan ska komma in inom sex månader från att installationen påbörjades. Påbörjades åtgärden mellan den 17 oktober 2025 och den 31 augusti 2026 är sista dag den 28 februari 2027.",
          "Bara material som beställts från och med den 17 oktober 2025 ger bidrag, och du ska kunna visa beställning eller kvitto om länsstyrelsen begär det. Bidraget betalas ut först när åtgärden är klar och du har begärt utbetalning. Det kan lämnas vid högst två tillfällen per hus, och bidrag som betalats ut i förra omgången 2023–2025 räknas in i maxbeloppet.",
          "Arbetskostnaden ger inte bidrag, men eftersom bidraget bara gäller materialet kan du få rotavdrag för arbetet. Rotavdraget är 30 procent av arbetskostnaden, enligt Skatteverket.",
        ],
      },
      {
        h2: "Vad ska man tänka på när man byter varmvattenberedare?",
        body: [
          "Välj material efter vattenkvaliteten där du bor. Beredare finns i rostfritt stål, emaljerat stål och koppar, och Energimyndigheten råder dig att fråga en kommunal energi- och klimatrådgivare eller en VVS-installatör om vilket som passar.",
          "Isolera nakna varmvattenrör och se till att beredaren är isolerad, så att vattnet håller värmen. Funderar du på solfångare kan det vara en idé att välja en beredare som också kan kopplas till dem, enligt Energimyndigheten.",
        ],
      },
    ],
    faq: [
      {
        q: "Vad är en värmepumpsberedare?",
        a: "Ett annat namn för en varmvattenberedare med inbyggd värmepump. Den värmer tappvarmvattnet med värme från uteluften, rumsluften eller frånluften, enligt Boverket, och drar mindre el än en beredare som bara värms med el.",
      },
      {
        q: "Får man bidrag för värmepumpsberedare?",
        a: "Ja, en styrbar värmepumpsberedare ingår i Villaeffekten 2026: 30 % av materialkostnaden, minst 10 000 kr och högst 60 000 kr per hus. Huset ska ha värdeår före 1990 och sakna fjärrvärme, och du ska äga och bo i det.",
      },
      {
        q: "Får man rotavdrag för att installera en värmepumpsberedare?",
        a: "Ja, för arbetskostnaden. Rotavdraget är 30 procent av arbetet. Eftersom Villaeffekten bara gäller materialet kan du få både bidrag och rotavdrag.",
      },
      {
        q: "Vilken temperatur ska varmvattenberedaren ha?",
        a: "Över 60 °C, enligt Energimyndigheten. Lägre temperatur ger risk för legionella, och högre är slöseri med energi.",
      },
    ],
  },
  "monoblock-eller-split-luft-vattenvarmepump": {
    answer: "Skillnaden ligger i köldmediekretsen. I en monoblock sitter hela kretsen i en enhet, oftast utedelen, och värmen förs in i huset med vatten. I en split är kretsen delad mellan en utedel och en innedel, som kopplas ihop på plats av certifierad personal. Från 1 januari 2027 får nya luft-vattenvärmepumpar på upp till 12 kW, av båda typerna, inte släppas ut med köldmedier som har GWP 150 eller mer.",
    keyFacts: [
      {
        label: "Monoblock",
        value: "Hela köldmediekretsen i en enhet, oftast utedelen; värmen leds in via isolerade vattenrör",
      },
      {
        label: "Split",
        value: "Köldmediekretsen delad mellan utedel och innedel, som kopplas ihop på plats",
      },
      {
        label: "Installation",
        value: "Split kräver certifierad personal för köldmediet; elen kräver alltid ett registrerat elinstallationsföretag",
      },
      {
        label: "Från 1 januari 2027",
        value: "Nya luft-vattenvärmepumpar upp till 12 kW: köldmedium med GWP under 150 (EU 2024/573)",
      },
      {
        label: "Köldmediet R32",
        value: "GWP 675 enligt EU:s f-gasförordning",
      },
      {
        label: "Pris för luft-vatten (2023)",
        value: "Omkring 100 000–160 000 kr, enligt energi- och klimatrådgivningen",
      },
    ],
    sections: [
      {
        h2: "Vad är skillnaden mellan monoblock och split?",
        body: [
          "Skillnaden är var köldmediekretsen sitter. I en monoblock sitter alla delar i köldmediekretsen i en enda enhet, oftast utedelen, och värmen förs in i huset via vattenrör, enligt tillverkaren Viessmann. En split är delad i en utedel, där värmen tas upp, och en innedel, där den avges, enligt Energimyndighetens värmepumpsguide.",
          "I en split förbinds delarna med köldmedierör som kopplas ihop när pumpen installeras. Naturvårdsverket beskriver i stället monoblock som hermetiskt sluten utrustning, till exempel en förfylld värmepump där köldmediekretsen inte behöver installeras.",
          "Båda typerna är luft-vattenvärmepumpar. De hämtar värme ur uteluften och är kopplade till ett vattenburet värmesystem, och de kan också värma tappvarmvattnet, enligt energi- och klimatrådgivningen.",
        ],
      },
      {
        h2: "Vem får installera en monoblock respektive en split?",
        body: [
          "En split måste installeras av certifierad personal, eftersom köldmediekretsen kopplas ihop på plats. Enligt EU:s f-gasförordning får utrustning som kräver installation bara säljas till dig om det kan visas att ett certifierat företag ska installera den, skriver Naturvårdsverket.",
          "För en monoblock krävs inget sådant certifikat för köldmediedelen, eftersom kretsen levereras ihopsatt. Du kan ändå inte installera den själv. Ändringar i den fasta elinstallationen ska alltid göras av ett registrerat elinstallationsföretag, enligt Elsäkerhetsverket. Service och läckagekontroll av köldmediekretsen får bara göras av certifierad personal, enligt Naturvårdsverket.",
          "Installationen ger rotavdrag. Vid fast pris räknar Skatteverket 30 procent av totalpriset som arbetskostnad för en luft-vattenvärmepump, och avdraget är 30 procent av arbetskostnaden, alltså cirka 9 procent av totalpriset.",
        ],
      },
      {
        h2: "Vilka köldmedier gäller för luft-vattenvärmepumpar från 2027?",
        body: [
          "Från den 1 januari 2027 får fristående värmepumpar, som monoblock, och delade luft-till-vatten-system på upp till 12 kW inte släppas ut på marknaden med fluorerade växthusgaser som har en GWP på 150 eller mer, enligt EU:s f-gasförordning 2024/573. Undantag finns om säkerhetskrav på platsen kräver det.",
          "GWP anger hur mycket ett ämne värmer klimatet jämfört med koldioxid. Köldmediet R32, som enligt Energimyndighetens värmepumpsguide har börjat ersätta äldre köldmedier, har GWP 675 i förordningen och omfattas alltså av gränsen.",
          "Reglerna skärps sedan ytterligare. Fristående värmepumpar upp till 12 kW får inte släppas ut med några fluorerade växthusgaser alls från 2032, och delade system upp till 12 kW från 2035. Förbuden gäller nya produkter som släpps ut på marknaden, inte pumpar som redan sitter i husen.",
        ],
      },
      {
        h2: "Vilken ska man välja – monoblock eller split?",
        body: [
          "Det finns inget svar som gäller alla hus. Valet beror på var utedelen kan stå, hur rören kan dras och vilken installatör du anlitar.",
          "Med en monoblock dras vattenrör från utedelen in i huset. Rören måste vara väl isolerade för att inte frysa vid extrem kyla eller strömavbrott, och avståndet bör vara kort, enligt Viessmann. Med en split blir utedelen mindre och lättare att placera, men installationen är mer komplicerad och kräver certifierad personal.",
          "Oavsett typ låter utedelens fläkt, och smältvattnet från avfrostningen ska ledas bort så att det inte bildas is. Husets värmesystem ska klara 55 grader, och pumpen ska klara att värma tappvarmvattnet till minst 60 grader för att motverka legionella, enligt energi- och klimatrådgivningen. En luft-vattenvärmepump kostar omkring 100 000–160 000 kr (2023).",
          "En styrbar luft-vattenvärmepump finns bland åtgärderna i Boverkets bidrag för energieffektivisering i småhus, Villaeffekten. Bidraget gäller materialkostnaden och har egna villkor för huset.",
        ],
      },
    ],
    faq: [
      {
        q: "Vad är en monoblock värmepump?",
        a: "En värmepump där hela köldmediekretsen sitter i en enda enhet och levereras sluten från fabrik. Vid en luft-vattenvärmepump sitter enheten oftast utomhus, och värmen leds in i huset med vattenrör.",
      },
      {
        q: "Kan man installera en monoblock själv?",
        a: "Inte helt. Köldmediekretsen är färdig från fabrik, så ingen certifiering krävs för den delen. Elinstallationen ska ändå göras av ett registrerat elinstallationsföretag, och service av köldmediekretsen av certifierad personal.",
      },
      {
        q: "Är monoblock eller split bäst?",
        a: "Ingen av dem är bäst i alla hus. En monoblock kräver ingen kyltekniker för köldmediet, men vattenrören utomhus måste frostskyddas. En split har en mindre utedel men kräver certifierad installation av köldmedierören.",
      },
      {
        q: "Gäller köldmediereglerna från 2027 både monoblock och split?",
        a: "Ja, för luft-vattenvärmepumpar upp till 12 kW. Från 1 januari 2027 får båda typerna bara släppas ut på marknaden med köldmedier som har GWP under 150, om inte säkerhetskrav på platsen kräver annat.",
      },
    ],
  },
  "vad-ar-bergvarme": {
    answer: "Bergvärme är en värmepump som hämtar värme ur ett borrhål i berggrunden och ger både värme och varmvatten till huset. En vätska i en slang i borrhålet tar upp värmen, och värmepumpen höjer temperaturen med en eldriven kompressor. Enligt Energimyndighetens värmepumpsguide från 2025 har bergvärme en årsvärmefaktor (SCOP) på 4,0–5,5, alltså 4–5,5 kWh värme per kWh el. Huset behöver vattenburen värme.",
    keyFacts: [
      {
        label: "Värme ur borrhålet",
        value: "Cirka 145 kWh per meter borrhål och år, enligt Energi- och klimatrådgivningen",
      },
      {
        label: "Årsvärmefaktor (SCOP)",
        value: "4,0–5,5 för bergvärme och 3,0–4,5 för luft-vatten, enligt värmepumpsguiden 2025",
      },
      {
        label: "Pris med installation (2023)",
        value: "Omkring 120 000–250 000 kr för en villa, enligt Energi- och klimatrådgivningen",
      },
      {
        label: "Krav på huset",
        value: "Vattenburet värmesystem med radiatorer eller golvvärme, och anmälan till kommunen före borrningen",
      },
      {
        label: "Passar bäst",
        value: "Hus som behöver 15 000–25 000 kWh värme och varmvatten per år eller mer",
      },
    ],
    sections: [
      {
        h2: "Vad är bergvärme?",
        body: [
          "Bergvärme är uppvärmning med värme som finns lagrad i berggrunden. En bergvärmepump hämtar värmen från ett borrhål i berget och producerar både värme och varmvatten till huset, enligt Energi- och klimatrådgivningen. Borrhålet kallas också energibrunn.",
          "Värmen utvinns ur ett eller flera borrhål. Grundvattnet hjälper till att föra över värmen, så borrhål med stort grundvattenflöde fungerar särskilt bra eftersom temperaturen där är konstant. Bergvärme påverkas inte av utomhustemperaturen, enligt Energimyndighetens värmepumpsguide. På sommaren återladdas borrhålet med värme, enligt Boverket.",
        ],
      },
      {
        h2: "Hur fungerar en bergvärmepump?",
        body: [
          "Bergvärmepumpen flyttar värme från borrhålet till husets värmesystem med hjälp av el. En köldbärarvätska pumpas runt i en dubbelvikt slang i borrhålet och tar upp värmen från berget.",
          "I värmepumpen förångas ett köldmedium vid lågt tryck och låg temperatur. En eldriven kompressor höjer trycket så att köldmediet avger sin värme till vattnet i husets värmesystem. Köldmediet blir då flytande igen, passerar en expansionsventil och processen börjar om.",
          "En bergvärmepump dimensioneras efter husets värmeeffektbehov, och en vanlig tumregel är att den täcker cirka 95 procent av husets årliga energibehov. Under mycket kalla perioder hjälper oftast en elpatron i värmepumpen till, enligt Energi- och klimatrådgivningen.",
        ],
      },
      {
        h2: "Hur mycket värme ger bergvärme per kWh el?",
        body: [
          "Ungefär 4–5,5 kWh värme per kWh el räknat över ett år. Energimyndighetens värmepumpsguide (2025) anger en årsvärmefaktor (SCOP) på 4,0–5,5 för bergvärme, mot 3,0–4,5 för luft-vattenvärmepumpar och 3,5–5,0 för luft-luftvärmepumpar.",
          "Källorna går isär något. På sin webbplats skriver Energi- och klimatrådgivningen att en bergvärmepump brukar ge 3–4 gånger så mycket värme som den använder el, och Boverket skriver att en värmepump för berg, jord eller sjö kan ge upp till fyra gånger mer energi än den använder. SCOP är ett säsongsmedelvärde, och Sverige räknas till klimatzonen för kallt klimat. Jämför därför SCOP för samma klimatzon.",
          "Räkneexempel: ett hus som behöver 20 000 kWh värme och varmvatten per år använder med en årsvärmefaktor på 4 cirka 5 000 kWh el till värmepumpen, och med 5 cirka 4 000 kWh. Exemplet bortser från elpatronens tillskott.",
        ],
      },
      {
        h2: "Vad krävs för att installera bergvärme?",
        body: [
          "Huset måste ha ett vattenburet värmesystem med radiatorer eller golvvärme, enligt Boverket. Bergvärmepumpen värmer vattnet i det systemet och ger också varmvatten.",
          "Du måste anmäla borrningen till kommunen enligt förordningen (1998:899) om miljöfarlig verksamhet och hälsoskydd. Inom särskilt utpekade områden, som vattenskyddsområden, kan det vara förbjudet eller kräva tillstånd. Borrhål bör ligga minst 20 meter från varandra, 10 meter från tomtgränsen och 4 meter från huset, enligt Energi- och klimatrådgivningen.",
          "Byter du från en panna som gav spillvärme i källaren kan ventilationen och fuktförhållandena ändras, och källaren kan behöva kompletteras med radiatorer, enligt Boverket. Värmepumpar där köldmediekretsen kopplas ihop på plats får bara installeras av certifierad personal, enligt Naturvårdsverket. Förfyllda, hermetiskt slutna enheter omfattas inte av det kravet. Elinstallationen ska alltid göras av ett registrerat elföretag.",
        ],
      },
      {
        h2: "Vad kostar bergvärme och vilka bidrag finns?",
        body: [
          "För en villa är en vanlig kostnad omkring 120 000–250 000 kr för en berg-, jord- eller sjövärmepump, enligt Energi- och klimatrådgivningen (2023). Bergvärme passar bäst i hus med stort behov av värme och varmvatten, till exempel 15 000–25 000 kWh per år eller mer.",
          "Installationen ger rotavdrag. Vid fast pris för hela installationen räknar Skatteverket 35 procent av totalpriset som arbetskostnad för en vätska-vattenvärmepump, till exempel bergvärme. Avdraget är 30 procent av arbetskostnaden, alltså cirka 10,5 procent av totalpriset.",
          "En styrbar bergvärmepump finns också bland åtgärderna som just nu ger bidrag för energieffektivisering i småhus, enligt Boverket. Rotavdraget och bidraget har egna villkor, så kontrollera dem innan du skriver avtal.",
        ],
      },
    ],
    faq: [
      {
        q: "Vad är en bergvärmepump?",
        a: "En bergvärmepump är värmepumpen i ett bergvärmesystem. Den hämtar värme från ett borrhål i berget via en köldbärarvätska och höjer temperaturen med en eldriven kompressor, så att den kan värma huset och varmvattnet.",
      },
      {
        q: "Hur fungerar ett bergvärmesystem?",
        a: "Systemet består av borrhålet med en slang, bergvärmepumpen och husets vattenburna värmesystem. Vätskan i slangen hämtar värme ur berget, värmepumpen höjer temperaturen och vattnet i radiatorerna eller golvvärmen fördelar värmen i huset.",
      },
      {
        q: "Vad är köldmedium i en bergvärmepump?",
        a: "Köldmediet är ämnet i värmepumpens slutna krets som förångas vid låg temperatur och tryck och avger värme när kompressorn höjer trycket. Det är inte samma sak som köldbärarvätskan i borrhålet. Service på köldmediekretsen och avtappning av köldmedium får bara göras av certifierad personal, enligt Naturvårdsverket.",
      },
      {
        q: "Fungerar bergvärme när det är kallt ute?",
        a: "Ja. Bergvärme påverkas inte av utomhustemperaturen, eftersom värmen hämtas ur berget. Under mycket kalla perioder kan en elpatron i värmepumpen behöva hjälpa till.",
      },
      {
        q: "Kan man få bidrag för bergvärme?",
        a: "Ja, om villkoren är uppfyllda. En styrbar bergvärmepump finns bland åtgärderna i bidraget för energieffektivisering i småhus (Villaeffekten), som gäller hus med värdeår före 1990 utan fjärrvärme där ägaren bor. Installationen ger också rotavdrag, vid fast pris cirka 10,5 procent av totalpriset.",
      },
    ],
  },
  "varmepump-service": {
    answer: "En värmepump bör få service en gång om året eller vartannat år, helst inför uppvärmningssäsongen, enligt Energimyndighetens värmepumpsguide (2025). Servicen omfattar ofta kontroll och rengöring av filter, fläktar, köldmedium, temperaturmätare och värmeväxlare. Filtret rengör du själv regelbundet. Ingrepp i köldmediet får bara certifierad personal göra, och servicen ger inget rotavdrag, men felsökning och reparation gör det.",
    keyFacts: [
      {
        label: "Serviceintervall",
        value: "En gång om året eller vartannat år, helst inför uppvärmningssäsongen (Energimyndighetens värmepumpsguide 2025)",
      },
      {
        label: "Det gör du själv",
        value: "Läser av larm, rengör filtret och håller utedelen fri från löv, snö och is",
      },
      {
        label: "Läckagekontroll",
        value: "Minst var 12:e månad vid 5–50 ton CO2e köldmedium, till exempel från 2,4 kg R410A (Naturvårdsverket)",
      },
      {
        label: "Rotavdrag 2026",
        value: "Inget för service, kontroll och översyn – 30 % av arbetskostnaden för felsökning och reparation (Skatteverket)",
      },
      {
        label: "Vem får göra det",
        value: "Service och läckagekontroll av köldmediekretsen kräver certifierad personal",
      },
    ],
    sections: [
      {
        h2: "Hur ofta behöver en värmepump service?",
        body: [
          "En gång om året eller vartannat år, helst inför uppvärmningssäsongen. Det rekommenderar Energimyndighetens värmepumpsguide från 2025, och rådet gäller värmepumpar i allmänhet, både luftvärmepump och bergvärmepump. Guiden jämför med bilen: värmepumpen består av många komponenter som ska fungera tillsammans, och ett haveri kan bli kostsamt.",
          "Tillverkarnas egna råd kan skilja sig. NIBE ställer till exempel inga krav på årlig service men rekommenderar en funktionskontroll vart 2–3:e år. Följ skötselanvisningen och garantivillkoren för din modell.",
          "Ett fel märks inte alltid. Slutar värmepumpen fungera tar spetsvärmen över, så huset blir varmt men energianvändningen blir avsevärt högre – kanske utan att du märker det förrän nästa energiräkning kommer, enligt guiden.",
        ],
      },
      {
        h2: "Vad ingår i service av en värmepump?",
        body: [
          "Kontroll och rengöring av filter, fläktar, köldmedium, temperaturmätare och värmeväxlare. Dessutom granskas systemets tryck och tryckutjämningskärl och eventuella larm eller felkoder, enligt Energi- och klimatrådgivningen.",
          "Servicen är också ett tillfälle att justera inställningarna. Anteckna gärna under året när det varit för varmt eller för kallt inne och vilket väder det var. Då kan serviceteknikern i många fall ställa in styrenheten för ett bättre inomhusklimat och en mer energieffektiv drift.",
        ],
      },
      {
        h2: "Vilket underhåll kan du göra själv?",
        body: [
          "Det enkla underhållet gör du själv mellan servicebesöken, enligt Energi- och klimatrådgivningen och Boverket:",
        ],
        bullets: [
          "Läs av kontrollpanelen regelbundet. Larm syns ofta bara där, men många moderna värmepumpar kan skicka meddelanden till mobilen.",
          "Rengör värmepumpens filter regelbundet, särskilt om du har gjort något i värmesystemet, som att byta en radiator.",
          "Håll utedelen till en luft-luftvärmepump fri från löv, snö och is.",
          "Kontrollera att värmekurvan och vattentrycket i värmesystemet är rätt inställda, gärna med hjälp av en expert.",
          "Efter installation av berg-, jord- eller sjövärme kan köldbärarvätska behöva fyllas på i expansionskärlet under den första vintern.",
        ],
      },
      {
        h2: "Får man serva värmepumpen själv?",
        body: [
          "Inte köldmediekretsen. Enligt Naturvårdsverket är det förbjudet för privatpersoner att själva installera, demontera, göra läckagekontroll och utföra service på värmepumpsutrustning. Det måste göras av någon som är certifierad, och du ska kontrollera att företaget har giltiga certifikat.",
          "Elinstallationer, som att installera en värmepump, måste dessutom utföras av ett registrerat elföretag, enligt Energi- och klimatrådgivningen. Filtret, utedelen och kontrollpanelen sköter du däremot själv.",
        ],
      },
      {
        h2: "Behöver värmepumpen läckagekontroll?",
        body: [
          "Det beror på hur mycket köldmedium den innehåller. Enligt EU:s f-gasförordning (2024/573) ska utrustning med 5–50 ton koldioxidekvivalenter köldmedium läckagekontrolleras minst var 12:e månad, eller var 24:e månad med ett läckagevarningssystem. För köldmediet R410A motsvarar 5 ton cirka 2,4 kg, enligt Naturvårdsverket.",
          "Hermetiskt slutna system som är märkta som sådana och innehåller mindre än 10 ton koldioxidekvivalenter är undantagna från den återkommande kontrollen. Läckagekontroll krävs också när värmepumpen installeras, byggs om eller när någon gör ingrepp i köldmediesystemet.",
          "Privatpersoner omfattas av samma regler som företag. Den som har utrustning som kräver läckagekontroll ska föra register över den.",
        ],
      },
      {
        h2: "Ger service av värmepump rotavdrag?",
        body: [
          "Nej, inte själva servicen. Skatteverket ger inget rotavdrag för servicearbeten eller kontroll och översyn av maskiner och inventarier. Felsökning av en värmepump ger däremot rotavdrag, liksom reparation, installation och byte.",
          "Rotavdraget är 30 procent av arbetskostnaden. Be om en faktura där det framgår vad som är felsökning eller reparation och vad som är service.",
        ],
      },
    ],
    faq: [
      {
        q: "Behöver man serva värmepumpen?",
        a: "Ja. Energi- och klimatrådgivningen rekommenderar service en gång om året eller vartannat år, helst inför uppvärmningssäsongen. Utan service kan ett fel gå obemärkt förbi, eftersom spetsvärmen tar över och energianvändningen ökar.",
      },
      {
        q: "Hur ofta ska man göra service på en luftvärmepump?",
        a: "En gång om året eller vartannat år, enligt Energi- och klimatrådgivningens råd för värmepumpar. Rengör filtret regelbundet och håll utedelen fri från löv, snö och is mellan servicebesöken.",
      },
      {
        q: "Hur ofta ska en bergvärmepump ha service?",
        a: "Samma råd gäller: en gång om året eller vartannat år, helst inför uppvärmningssäsongen. Tillverkarnas egna råd kan skilja sig. NIBE ställer till exempel inga krav på årlig service men rekommenderar en funktionskontroll vart 2–3:e år. Följ skötselanvisningen och garantivillkoren för din modell. Innehåller pumpen så mycket köldmedium att den omfattas av krav på läckagekontroll ska den dessutom kontrolleras minst var 12:e månad.",
      },
      {
        q: "Får man göra läckagekontroll av värmepumpen själv?",
        a: "Nej. Läckagekontroll och service på köldmediekretsen måste göras av certifierad personal, enligt Naturvårdsverket. Privatpersoner med utrustning som kräver läckagekontroll ska också föra register över den.",
      },
    ],
  },
  "sigenergy-sigenstor-granskning": {
    answer: "Sigenergy SigenStor är ett välbyggt allt-i-ett som går snabbt att installera, men hyllningarna vilar på Sigenergys egna påståenden. Batteriet är lågspänningsmoduler med en DC/DC-optimerare i varje modul, Sigenergy publicerar ingen verkningsgrad för batteriet, AI-besparingarna kommer från bolagets egna fallstudier, och extern styrning kräver att installatören låser upp Modbus. Vår recension landar i att ett öppet system med högspänningsbatteri i serie, hybridväxelriktare och fristående spotprisstyrning ger färre omvandlingssteg och fri styrning.",
    keyFacts: [
      { label: "Uppbyggnad", value: "Lågspänningsmoduler med inbyggd optimerare; 300–600 V (enfas) eller 600–900 V (trefas) till Energy Controller" },
      { label: "Verkningsgrad batteri", value: "Anges inte av Sigenergy. Växelriktaren: max 98,1–98,4 %, europeisk 96,1–98,0 %" },
      { label: "AI-besparing enligt Sigenergy", value: "22 % (bolagets CTO), upp till 44,56 % vissa dagar och över 20 % på längre sikt (bolagets egen fallstudie). Ingen oberoende mätning" },
      { label: "Garanti", value: "10 år, minst 70 % eller en genomströmning i kWh. 5 år om systemet är offline mer än ett år" },
      { label: "Återkallelse", value: "Australien/Nya Zeeland, november 2025: enfasiga Energy Controller 8/10/12 kW med snabbkopplade AC-kontakter" },
      { label: "Pris i Sverige (installatörers listpriser)", value: "Från 46 500–49 900 kr för 9 kWh inkl. installation efter grönt avdrag; 16 kWh för 67 000 kr efter avdrag (2025)" },
    ],
    sections: [
      {
        h2: "Varför pratar alla om SigenStor?",
        body: [
          "Sigenergy marknadsför SigenStor som ett 5-i-1-system: solcellsväxelriktare, likströmsladdare för elbil, batteriomvandlare, batterimoduler och energistyrning i en stack. Sonepar har exklusiv försäljningsrätt i Sverige sedan 2025, Sigenergy är medlem i Svensk Solenergi, och installatörer gillar att stacken kräver färre kopplingar – en elektriker på Moveco säger till Elinstallatören att installationen går snabbare av just det skälet.",
          "Det är verkliga fördelar. Men i marknadsföringen har de vuxit till att SigenStor skulle vara det bästa batteriet som finns. Den här granskningen går igenom vad det påståendet vilar på, med Sigenergys egna dokument och oberoende källor. Där vi gör en egen bedömning säger vi det.",
        ],
      },
      {
        h2: "Hur är SigenStor-batteriet byggt?",
        body: [
          "SigenStors batterimoduler är lågspänningspaket. Sigenergy beskriver dem som \"low voltage\" och skriver \"battery optimizer inside\": varje modul har en DC/DC-omvandlare som lyfter spänningen till 300–600 volt på enfas eller 600–900 volt på trefas innan elen når Energy Controller. Garantivillkorens testspänningar för modulerna ligger på 15–33 volt. Fördelen är att moduler kan blandas i ålder och storlek. Nackdelen är ett omvandlingssteg till i varje modul, både vid laddning och urladdning.",
          "Hur mycket det kostar i energi säger Sigenergy inte. Databladen anger växelriktarens verkningsgrad, max 98,1–98,4 procent och europeisk 96,1–98,0 procent, men ingen verkningsgrad för batteriet eller systemet. HTW Berlin, som mäter hembatterier varje år, fann i sin test 2025 ett system med 87,9 procents batteriverkningsgrad mot snittet 95,7, och förklarar det bland annat med DC/DC-omvandlare inbyggda i batteriet. Sigenergy finns inte med namngivet i HTW:s tester 2025 eller 2026, så vi vet inte var SigenStor hamnar.",
        ],
        bullets: [
          "Celler: LFP, 280–314 Ah beroende på modul.",
          "10 000 cykler enligt databladet – med fotnoten att siffran kommer från celltillverkaren och gäller till 60 procents hälsa.",
          "100 procents urladdningsdjup för modulen, 97 procent för systemet.",
          "Energy Controller är enligt databladet kompatibel med SigenStor BAT-moduler; inget annat batteri anges.",
        ],
      },
      {
        h2: "Vad vilar AI-löftet på?",
        body: [
          "Sigenergys starkaste säljargument är den inbyggda AI-styrningen. De siffror som cirkulerar kommer från bolaget självt. Sigenergys teknikchef sade till pv magazine 2024 att AI-läget i brittiska jämförelser sparade 22 procent av elförbrukningen, utan att ange jämförelseperiod eller utgångsläge. En fallstudie skriven av Sigenergy och publicerad som branschannons hos PV Tech beskriver ett brittiskt hus med 10 kW solceller och 19,3 kWh batteri där AI-läget gav \"upp till 44,56 procent extra besparing vissa dagar\" och \"över 20 procent\" på längre sikt.",
          "Vi har inte hittat någon oberoende mätning av vad Sigenergys AI ger jämfört med vanlig spotprisstyrning. Det betyder inte att den inte fungerar, men det betyder att den som väljer SigenStor för AI:n gör det på tillverkarens ord.",
        ],
      },
      {
        h2: "Hur låst är systemet?",
        body: [
          "SigenStor styrs av Sigenergys egen EMS genom appen mySigen. Vill du styra batteriet med något annat – ett svenskt styrsystem som optimerar mot Nord Pool, eller ditt eget smarta hem – finns Modbus TCP, men det måste aktiveras av installatören i mySigen. Utan det är Sigenergys EMS den enda som bestämmer; openHAB-integrationen beskrivs som enbart övervakning av det skälet, och Home Assistant-integrationen kräver att installatören slagit på Modbus och att systemet sätts i läget Remote EMS.",
          "Batteriet går bara ihop med Sigenergys egna omvandlare, och omvandlaren bara med Sigenergys batteri. Du köper alltså inte ett batteri utan ett ekosystem, och framtida utbyggnad, byte av växelriktare och val av styrning sker på Sigenergys villkor. OCPP finns bara för Sigenergys elbilsladdare.",
        ],
      },
      {
        h2: "Vad gäller för garanti, återkallelse och vinterdrift?",
        body: [
          "Garantin är 10 år med minst 70 procent kvar av kapaciteten eller en viss genomströmning, till exempel 26,68 MWh för en modul på 9 kWh. Är systemet offline mer än ett år kortas garantin till 5 år – batteriet måste alltså vara uppkopplat mot Sigenergy för full garanti.",
          "I november 2025 återkallade Sigenergy frivilligt enfasiga Energy Controllers på 8, 10 och 12 kW med snabbkopplade AC-kontakter i Australien och Nya Zeeland. Enligt den australiska konsumentmyndigheten ACCC kunde kontakterna överhettas och skadas med brandrisk; incidenter hade inträffat men inga skador på egendom eller personer rapporterats. Åtgärden var byte till skruvanslutning, två års extra garanti och en programvara som tillfälligt sänker effekten vid full last. Sigenergy pekade på att enheterna inte installerats enligt anvisningarna. Återkallelsen gäller cirka 100 enheter enligt Clean Energy Regulator, inte batterimodulerna och inte de trefasenheter som installeras i Sverige. Vi tar upp den för att den säger något om hur snabbkopplingar som gör installationen snabb också ställer krav på utförandet.",
          "En svensk ägare i Norrland berättar för Elinstallatören att SigenStors uppvärmning drar minst 5 kWh per dygn när batteriet står i ett ouppvärmt förråd på vintern – och att egenanvändningen av solel samtidigt ökat till 85 procent. Uppvärmningen behövs för att LFP-celler inte ska laddas i minusgrader, men den energin betalar du.",
        ],
      },
      {
        h2: "Vad kostar SigenStor i Sverige?",
        body: [
          "Svenska installatörer anger listpriser från 46 500 kr (Järfälla Energi) respektive 49 900 kr (Gosol) för det minsta systemet på 9 kWh, inklusive installation och efter grönt avdrag. Järfälla Energi skriver att de flesta villor i Stockholm landar på 18 kWh. Elinstallatören beskriver ett system på 16 kWh installerat i juni 2025 för 67 000 kr efter grönt avdrag. Priserna är installatörernas egna uppgifter vid de datum vi läste dem och kan ha ändrats.",
          "För ett batteri som ska göra nytta i en villa med elvärme är 9 kWh litet. Vår tumregel är årsförbrukningen i kWh delad med 200–275, och vi loggar förbrukningen innan vi föreslår storlek. Jämför därför alltid pris per användbar kilowattimme och vad som ingår, inte frånpriset.",
        ],
      },
      {
        h2: "Hur ser det öppna alternativet ut?",
        body: [
          "Det vi oftast installerar i stället är ett öppet system i tre delar. Batteriet är Eway UNIV7600: 24 LFP-celler i serie per modul på 7,68 kWh, 76,8 volt per modul och 153,6–614,4 volt i stacken med 2–8 moduler, utan omvandlare i batteriet, 10 års garanti och minst 8 000 cykler enligt produktbladet. Växelriktaren är en hybridväxelriktare från Solis eller Solinteg. Styrningen kan vara tillverkarens egen, vår Energy IQ, eller en fristående tjänst som Keep AI.",
          "Solintegs trefasiga hybridväxelriktare MHT 4–12 kW anger max 98,2 procent och europeisk 97,4 procent i verkningsgrad, batterispänning 135–750 volt, omkoppling till reservkraft under 10 millisekunder och tomgångsförbrukning under 15 watt. Batteriströmmen är högst 25 ampere, så effekten mot batteriet följer stackens spänning: räknat ur databladen ger två Eway-moduler cirka 3,8 kW, fyra cirka 7,7 kW och åtta moduler växelriktarens fulla 10–12 kW. Vill du ha hög batterieffekt med få moduler är Solis S6 ett alternativ – Easyway UNIV finns på Solis kompatibilitetslista.",
          "Keep AI är en svensk molntjänst från El Plus Plus AB som planerar batteriets laddning mot spotpriset, inklusive försäljning när priset är högt, prioriterar egen solel och kapar effekttoppar. Den kräver tim- eller kvartspris, kostar 79 kr i månaden utan bindningstid och stödjer bland annat Solis, Solinteg, Fox ESS, Huawei och Sungrow – alltså batteriet via växelriktaren, oavsett batterimärke. Keep AI kör inte stödtjänster.",
          "Också det öppna systemet har svagheter som ska sägas. Eway publicerar inte heller någon verkningsgrad för batteriet. Solintegs egen lista över godkända batterier (version 2.03, juli 2025) tar inte upp Eway, medan Eways produktblad anger Solinteg som kompatibel – vi säkerställer kombinationen med båda tillverkarna i varje projekt. Och ett system i tre delar har fler komponenter och en installation till än ett allt-i-ett.",
        ],
        bullets: [
          "Färre omvandlingssteg: serien ger växelriktarens spänning direkt, ingen optimerare per modul.",
          "Dokumenterad verkningsgrad för växelriktaren och fritt val av styrning – byt EMS utan att byta batteri.",
          "Batteri, växelriktare och styrning kan bytas eller byggas ut var för sig.",
          "Garanti 10 år på batteriet från Eway; Solinteg anges med 10 år av återförsäljare.",
        ],
      },
      {
        h2: "Vad är vår bedömning?",
        body: [
          "SigenStor är inte dåligt. Det är ett genomtänkt allt-i-ett som går snabbt att sätta upp, ser bra ut på väggen och sköter sig självt för den som inte vill röra några inställningar. Men kronan sitter löst. Verkningsgraden för batteriet är inte publicerad, AI-besparingen är tillverkarens egen siffra, styrningen är låst om inte installatören låser upp den, garantin kräver uppkoppling, och arkitekturen med en optimerare i varje modul är den som HTW Berlin pekar ut som orsak till de sämsta uppmätta verkningsgraderna i klassen.",
          "Vill du ha högst verkningsgrad och frihet att välja styrning rekommenderar vi ett högspänningsbatteri i serie med en hybridväxelriktare och en spotprisstyrning du själv väljer. Vill du ha ett allt-i-ett på liten yta och kunna blanda moduler är SigenStor ett bra val – och då säger vi också vad som inte är dokumenterat. Vi säljer båda.",
        ],
      },
    ],
    faq: [
      {
        q: "Är Sigenergy SigenStor ett bra batteri?",
        a: "Ja, som allt-i-ett med snabb installation och inbyggd styrning. Men flera av de starkaste påståendena saknar oberoende belägg: Sigenergy publicerar ingen verkningsgrad för batteriet, AI-besparingarna kommer från bolagets egna fallstudier, och batteriet bygger på lågspänningsmoduler med en optimerare i varje modul, en arkitektur som HTW Berlin kopplar till lägre verkningsgrad.",
      },
      {
        q: "Vilka nackdelar har Sigenergy SigenStor?",
        a: "Ingen publicerad verkningsgrad för batteriet, en DC/DC-optimerare i varje modul, låst ekosystem där Energy Controller bara fungerar med Sigenergys moduler och extern styrning kräver att installatören aktiverar Modbus, garanti som kortas till 5 år om systemet är offline mer än ett år, en återkallelse av enfasiga styrenheter i Australien 2025, och uppvärmning som enligt en svensk ägare drar minst 5 kWh per dygn i ett kallt förråd.",
      },
      {
        q: "Hur mycket sparar Sigenergys AI?",
        a: "Enligt Sigenergy 22 procent av elförbrukningen i brittiska jämförelser, och i en egen fallstudie upp till 44,56 procent vissa dagar och över 20 procent på längre sikt. Vi har inte hittat någon oberoende mätning, och Sigenergy finns inte namngivet i HTW Berlins tester 2025 eller 2026.",
      },
      {
        q: "Kan SigenStor styras av ett annat system, till exempel mot spotpriset?",
        a: "Ja, via Modbus TCP i läget Remote EMS, men det måste installatören aktivera i appen mySigen. Utan det är Sigenergys egen EMS den enda som styr batteriet. Batteriet kan inte kopplas till en annan tillverkares växelriktare.",
      },
      {
        q: "Vad kostar Sigenergy SigenStor i Sverige?",
        a: "Installatörers listpriser hösten 2026: från 46 500 kr (Järfälla Energi) och 49 900 kr (Gosol) för 9 kWh inklusive installation efter grönt avdrag. Elinstallatören beskriver 16 kWh installerat 2025 för 67 000 kr efter avdrag. Jämför pris per användbar kilowattimme, och räkna på vilken storlek ditt hus behöver.",
      },
      {
        q: "Vad är skillnaden mot Eway med hybridväxelriktare och Keep AI?",
        a: "Eway kopplar modulerna i serie till 153,6–614,4 volt utan omvandlare i batteriet, växelriktaren (Solis eller Solinteg) har publicerad verkningsgrad, och styrningen är fri: Keep AI kostar 79 kr i månaden utan bindningstid och fungerar via växelriktaren oavsett batterimärke. Nackdelarna är fler komponenter, att Eway inte heller publicerar batteriets verkningsgrad, och att Solintegs lista över godkända batterier inte tar upp Eway trots att Eway anger Solinteg som kompatibel.",
      },
    ],
  },
  "franluftsvarmepump": {
    answer: "En frånluftsvärmepump kostar cirka 80 000–140 000 kr med installation för en normalstor villa, enligt Energi- och klimatrådgivningen (2023). Den tar vara på värmen i inomhusluften som ventileras ut och värmer varmvattnet och husets vattenburna värmesystem. Den kräver mekanisk frånluftsventilation, ger bara så mycket värme som ventilationsluften räcker till och har lägre årsvärmefaktor än bergvärme: SCOP 2,5–4,0 mot 4,0–5,5.",
    keyFacts: [
      {
        label: "Pris med installation (2023)",
        value: "Cirka 80 000–140 000 kr för en normalstor villa, enligt Energi- och klimatrådgivningen",
      },
      {
        label: "Årsvärmefaktor (SCOP)",
        value: "2,5–4,0 för frånluftsvärmepump, 4,0–5,5 för bergvärme (Energimyndighetens värmepumpsguide 2025)",
      },
      {
        label: "Krav på huset",
        value: "Mekanisk frånluftsventilation, och vattenburet värmesystem om pumpen ska värma rummen",
      },
      {
        label: "Rotavdrag vid fast pris",
        value: "30 % av totalpriset räknas som arbete, så avdraget blir cirka 9 % av totalpriset",
      },
      {
        label: "Villaeffekten 2026",
        value: "30 % av materialet, högst 60 000 kr – gäller styrbar frånluftsvärmepump i hus med värdeår före 1990",
      },
    ],
    sections: [
      {
        h2: "Hur fungerar en frånluftsvärmepump?",
        body: [
          "En frånluftsvärmepump tar vara på värmen i den uppvärmda inomhusluften innan luften lämnar huset. Uteluft kommer in genom uteluftsdon, och luften sugs ut genom frånluftsdon i till exempel kök, badrum och tvättrum. Frånluftsdonen är kopplade till kanaler som leder luften till värmepumpen.",
          "Värmen används till varmvattnet och till husets vattenburna värmesystem. En vanlig frånluftsvärmepump kyler frånluften från cirka +20 °C till +5 °C, och nyare modeller kan sänka den ända till −15 °C för att utvinna mer energi. En fördel är att inomhusluften har jämn temperatur hela året. Pumpen har ofta en inbyggd elpanna som tar över när värmepumpen inte räcker till.",
        ],
      },
      {
        h2: "Vad kostar en frånluftsvärmepump, och vad ger avdrag och bidrag?",
        body: [
          "En frånluftsvärmepump för en normalstor villa kostar cirka 80 000–140 000 kr med installation, enligt Energi- och klimatrådgivningen (2023). Som jämförelse är en vanlig kostnad för berg-, jord- eller sjövärme till en villa omkring 120 000–250 000 kr (2023).",
          "Installationen ger rotavdrag på 30 % av arbetskostnaden. Vid ett fast pris för hela installationen räknar Skatteverket 30 % av totalpriset som arbetskostnad för en frånluftsvärmepump, så avdraget blir cirka 9 % av totalpriset. Exempel: en installation för 110 000 kr, mitt i prisspannet, ger cirka 9 900 kr i rotavdrag.",
          "Installation av en styrbar frånluftsvärmepump är också en av åtgärderna i Villaeffekten, Boverkets bidrag för energieffektivisering i småhus: högst 30 % av materialkostnaden och högst 60 000 kr per hus. Huset ska ha värdeår före 1990 och inte vara anslutet till fjärrvärme, och du ska äga och bo i det. Eftersom bidraget bara gäller materialet kan du få rotavdrag för arbetet. Länsstyrelsen handlägger ansökan och kan svara på om just ditt fall uppfyller villkoren.",
        ],
      },
      {
        h2: "Vilka är nackdelarna med en frånluftsvärmepump?",
        body: [
          "Den största nackdelen är att frånluftsvärmepumpen inte ger mer värme än ventilationsflödet kan leverera. Inomhusluften räcker inte alltid till hela behovet av värme och varmvatten, så någon form av tillskott brukar behövas.",
        ],
        bullets: [
          "Tillskott behövs: en vanlig lösning är att frånluftsvärmepumpen främst värmer varmvattnet medan en luft-luftvärmepump hjälper till att värma huset.",
          "Lägre verkningsgrad än bergvärme: årsvärmefaktorn (SCOP) är 2,5–4,0, mot 4,0–5,5 för bergvärme. SCOP 3 betyder att pumpen ger 3 kWh värme för varje kWh el över året.",
          "Spetsvärme med el: värmepumpar dimensioneras sällan för hela värmebehovet, och i villor är det vanligt att spetsa med el de kallaste dagarna.",
          "Kräver rätt hus: mekanisk frånluftsventilation och ett relativt lågt energibehov.",
        ],
      },
      {
        h2: "Frånluftsvärmepump eller bergvärme – vilken passar?",
        body: [
          "Bergvärme passar ofta större hus med många boende och har högst årsvärmefaktor, men kostar mer och kräver ett borrhål. En frånluftsvärmepump passar hus som redan har mekanisk frånluftsventilation och ett relativt lågt energibehov, och kan kompletteras med en luft-luftvärmepump. Energimyndigheten pekar på att frånluftsvärmepumpen kan användas till varmvattnet, eftersom det behovet är ungefär lika stort hela året.",
          "Hur borrningen går till och vad den kostar går vi igenom i guiden om att borra för bergvärme.",
        ],
      },
      {
        h2: "Frånluftsvärmepump eller FTX – vad är skillnaden?",
        body: [
          "Båda tar vara på värmen i frånluften, men på olika sätt. FTX är mekanisk till- och frånluftsventilation med värmeåtervinning: en värmeväxlare låter den varma frånluften förvärma den kalla tilluften. En frånluftsvärmepump använder i stället värmen till varmvatten och radiatorer.",
          "Enligt Boverket ger FTX bättre luftomsättning och långsiktig besparing, men för att FTX ska fungera bra behöver spaltventiler i fönster och väggar tätas. Med frånluftsventilation och frånluftsvärmepump behövs tvärtom spaltventiler eller väggventiler för tilluften. Installation av både FTX och styrbara frånluftsvärmepumpar finns med bland åtgärderna i Villaeffekten.",
        ],
      },
      {
        h2: "Vad ska man tänka på när man byter frånluftsvärmepump?",
        body: [
          "Ett byte går inte alltid att göra rakt av. Nyare frånluftsvärmepumpar kyler frånluften mer, och då behöver de gamla frånluftskanalerna ofta tilläggsisoleras för att undvika kondens och fuktproblem.",
        ],
        bullets: [
          "Köldmedium: äldre värmepumpar har ofta R410A, R407C eller R134a, som gradvis ersätts av bland annat R32 när reglerna för köldmedier skärps. Välj ett köldmedium som håller över tid.",
          "Energimärkning: frånluftsvärmepumpar har en skala från A+++ till D för rumsvärme och från A+ till F för varmvatten, så du kan jämföra modeller.",
          "Offerter: Energi- och klimatrådgivningen har en checklista för offerter på värmepumpar, och den kommunala energi- och klimatrådgivningen är kostnadsfri.",
        ],
      },
    ],
    faq: [
      {
        q: "Behöver man tillskottsvärme till en frånluftsvärmepump?",
        a: "Oftast ja. En frånluftsvärmepump ger inte mer värme än ventilationsflödet kan leverera, så någon form av tillskott brukar behövas. Pumpen har ofta en inbyggd elpanna, och en vanlig lösning är att låta frånluftsvärmepumpen främst värma varmvattnet medan en luft-luftvärmepump hjälper till att värma huset.",
      },
      {
        q: "Får man rotavdrag för frånluftsvärmepump?",
        a: "Ja, rotavdraget är 30 % av arbetskostnaden. Vid fast pris för hela installationen räknar Skatteverket 30 % av totalpriset som arbete för en frånluftsvärmepump, så avdraget blir cirka 9 % av totalpriset. Du kan dessutom få Villaeffekten för materialet om pumpen är styrbar och huset uppfyller villkoren.",
      },
      {
        q: "Får man Villaeffekten för en frånluftsvärmepump?",
        a: "Ja, installation av en styrbar frånluftsvärmepump finns med bland åtgärderna, alltså en pump som kan styras automatiskt efter till exempel temperatur eller elpris. Bidraget är högst 30 % av materialkostnaden och högst 60 000 kr per hus. Huset ska vara ett en- eller tvåbostadshus med värdeår före 1990 som inte är anslutet till fjärrvärme, och du ska äga och bo i det.",
      },
      {
        q: "Kan man byta frånluftsvärmepump till luft-vattenvärmepump eller bergvärme?",
        a: "Ja. Både en luft-vattenvärmepump och en bergvärmepump kan värma ett vattenburet värmesystem och varmvattnet, och installation av en styrbar luft-vatten- eller bergvärmepump finns också med bland åtgärderna i Villaeffekten. Tänk på ventilationen: med frånluftsventilation behövs fortfarande spaltventiler eller väggventiler för tilluften, och väljer du FTX ska de i stället tätas.",
      },
    ],
  },
  "borra-bergvarme": {
    answer: "Ett borrhål för bergvärme är vanligen 100–300 meter djupt, och medianen i SGU:s brunnsarkiv var cirka 175 meter (2016). Djupet beror på husets värmebehov, berget och grundvattennivån. Borrningen ingår oftast i totalpriset för bergvärme, omkring 120 000–250 000 kr för en villa enligt Energi- och klimatrådgivningen (2023). Innan du borrar ska du alltid anmäla bergvärmen till kommunen, och vissa kommuner kräver tillstånd.",
    keyFacts: [
      {
        label: "Borrdjup för bergvärme",
        value: "Vanligen 100–300 m, median cirka 175 m i SGU:s brunnsarkiv (SGU 2016)",
      },
      {
        label: "Värme ur borrhålet",
        value: "Cirka 145 kWh per meter borrhål och år, enligt Energi- och klimatrådgivningen",
      },
      {
        label: "Bergvärme med borrning, villa (2023)",
        value: "Omkring 120 000–250 000 kr installerat, enligt Energi- och klimatrådgivningen",
      },
      {
        label: "Avstånd enligt SGU",
        value: "Minst 20 m mellan energibrunnar och minst 10 m innanför tomtgränsen",
      },
      {
        label: "Före borrning",
        value: "Anmälan till kommunen, i vissa områden tillstånd – annars miljösanktionsavgift på 1 000 kr",
      },
      {
        label: "Rotavdrag 2026 vid fast pris",
        value: "30 % av arbetet, som räknas som 35 % av totalpriset – alltså 10,5 % av totalen",
      },
    ],
    sections: [
      {
        h2: "Hur djupt borrar man för bergvärme?",
        body: [
          "Ett borrhål för bergvärme, en så kallad energibrunn, är vanligen 100–300 meter djupt. Det skriver Sveriges geologiska undersökning (SGU) i en översikt från 2016, där medianen bland energibrunnarna i SGU:s brunnsarkiv var cirka 175 meter. SGU noterar också en tendens mot ännu djupare hål.",
          "Hur djupt just ditt hål behöver vara avgör installatören utifrån husets värmebehov, berget och grundvattennivån. Det är delen under grundvattenytan, det aktiva borrhålsdjupet, som ger värme. Ligger grundvattnet djupt kan det därför krävas ett djupare hål för samma värme, enligt Energimyndighetens värmepumpsguide.",
          "Ett grovt räkneexempel: Energi- och klimatrådgivningen räknar med att ett borrhål ger ungefär 145 kWh värme per meter och år. Ett hus som behöver 20 000 kWh värme och varmvatten om året, med en värmepump som ger 3 kWh värme per kWh el, hämtar cirka 13 300 kWh ur berget. Det motsvarar drygt 90 meter aktivt borrhål, plus den del av hålet som ligger ovanför grundvattenytan. Exemplet ersätter inte installatörens dimensionering.",
          "Ligger andra energibrunnar nära kan hålet behöva borras djupare eller luta bort från dem, så att brunnarna inte konkurrerar om värmen.",
        ],
      },
      {
        h2: "Vad kostar det att borra för bergvärme?",
        body: [
          "Borrningen ingår oftast i ett totalpris. Energi- och klimatrådgivningen anger att berg-, jord- eller sjövärme för en villa vanligen kostar omkring 120 000–250 000 kr installerat (prisnivå 2023). Det finns ingen officiell prisuppgift per borrad meter, så be om offerter där borrdjup och foderrör står för sig.",
          "Det här påverkar vad borrningen kostar:",
        ],
        bullets: [
          "Djupet. Fler meter borrhål kostar mer, och djupet styrs av värmebehovet, berget och grundvattennivån.",
          "Jorddjupet. Genom jordlagret ner till berget sätts ett foderrör. I höglänt terräng och i moränområden är jorddjupet oftast mindre än 10 meter enligt SGU, medan det i dalgångar och låglänta områden kan vara längre ner till berget.",
          "Diametern. De flesta energibrunnar borras med 115 mm. SGU skriver att borrkostnaden vanligen stiger med större diameter, medan värmeöverföringen bara påverkas marginellt.",
          "Antalet hål. Ett stort värmebehov kan kräva flera hål, och de ska helst ligga minst 20 meter från varandra.",
          "Borrkax och vatten. Slammet från borrningen ska tas om hand, till exempel i en container där partiklarna sjunker till botten, innan vattnet släpps ut.",
        ],
      },
      {
        h2: "Vilka avdrag och bidrag finns för bergvärme 2026?",
        body: [
          "Rotavdraget 2026 är 30 % av arbetskostnaden. Vid fast pris räknar Skatteverket 35 % av totalpriset som arbete, både för borrning och för installation av en bergvärmepump. Avdraget blir då 10,5 % av totalen. För en bergvärmeinstallation till fast pris på 180 000 kr blir det 180 000 × 0,35 × 0,30 = 18 900 kr.",
          "Villaeffekten kan dessutom ge 30 % av materialkostnaden, högst 60 000 kr per hus, för en styrbar bergvärmepump. Huset ska ha värdeår före 1990 och får inte vara anslutet till fjärrvärme. Bidraget gäller bara material, till exempel själva värmepumpen, inte arbete.",
        ],
      },
      {
        h2: "Vad är foderrör vid bergvärme?",
        body: [
          "Foderrör, eller infodringsrör, är röret som borraren driver ner genom jordlagret till fast berg i början av borrningen. Enligt SGU ska foderröret gå minst 2 meter ner i fast berg och gjutas fast, så att ytligt grundvatten, jord och sten inte tränger in i borrhålet.",
          "Ju längre det är ner till berget, desto längre foderrör behövs. Kontrollera därför hur många meter foderrör som ingår i priset. Det är en av punkterna i Energi- och klimatrådgivningens checklista för offerter, tillsammans med aktivt borrhålsdjup och avståndet mellan borrhålen.",
          "Hur långt det är till berget på din tomt får du en uppfattning om i SGU:s kartvisare Jorddjup och i uppgifterna om grannarnas brunnar i kartvisaren Brunnar.",
        ],
      },
      {
        h2: "Var får man borra – och hur långt från tomtgränsen?",
        body: [
          "Det finns inga nationella regler om avståndet mellan energibrunnar, men SGU rekommenderar minst 20 meter mellan två brunnar och att de borras minst 10 meter innanför tomtgränsen. Då hamnar ditt hål alltid minst 20 meter från grannens. Står brunnarna för tätt kan de påverka varandra så att värmepumpen ger mindre än väntat.",
          "Energi- och klimatrådgivningen rekommenderar också minst 4 meter till huset. Har du eller grannen egen dricksvattenbrunn eller eget avlopp gäller längre avstånd. Härnösands kommun anger till exempel minst 20 meter till en grävd brunn och 30 meter till en borrad brunn eller en egen avloppsanläggning.",
          "Kommunen kan också vilja höra grannarna, eftersom ditt borrhål kan påverka deras möjligheter att borra. Solna stad ger till exempel alla angränsande fastigheter och alla fastigheter inom 20 meter från borrhålet möjlighet att yttra sig.",
          "I SGU:s kartvisare Brunnar ser du var grannarnas vatten- och energibrunnar ligger och hur djupa de är, med uppgifter om jorddjup och foderrörslängd. Uppgifterna kommer från brunnsborrarna, som enligt lag ska skicka in sina brunnsprotokoll till SGU – för energibrunnar sedan 1985.",
        ],
      },
      {
        h2: "Vilken anmälan eller vilket tillstånd krävs innan du borrar?",
        body: [
          "Du måste alltid göra en anmälan till kommunen innan du borrar för bergvärme. Det följer av 17 § förordningen om miljöfarlig verksamhet och hälsoskydd. Kommunen får också kräva tillstånd i hela kommunen eller i vissa områden, om det behövs för att skydda hälsa eller miljö. I till exempel vattenskyddsområden kan bergvärme vara helt förbjuden, enligt Energimyndighetens värmepumpsguide.",
          "Gör anmälan i god tid. Solna stad vill till exempel ha den senast sex veckor innan installationen, och arbetet får inte börja innan anmälan är gjord eller tillståndet har vunnit laga kraft. Ett tillstånd gäller i fem år men förfaller om arbetet inte har påbörjats inom två år.",
          "Borrar du utan anmälan ska kommunen ta ut en miljösanktionsavgift på 1 000 kr, och 3 000 kr om kommunen kräver tillstånd och du saknar det. Bygglov krävs enligt Solna stad inte för själva bergvärmepumpen, men Energimyndighetens värmepumpsguide påpekar att en del kommuner kräver bygglov eller tillstånd för att borra. Fråga därför din kommun.",
          "Kontrollera också att det inte går ledningar eller tunnlar under tomten där du vill borra, till exempel via Ledningskollen.",
        ],
      },
      {
        h2: "Hur går det till att installera bergvärme?",
        body: [
          "Så brukar det gå till att installera bergvärme, från offert till drift:",
        ],
        bullets: [
          "Offerter. Ta in minst tre offerter på samma underlag: husets energianvändning per år, nuvarande uppvärmning, varmvattenbehov och huvudsäkringens storlek. Jämför aktivt borrhålsdjup, foderrörslängd och borrhålsavstånd.",
          "Anmälan. Du eller installatören anmäler bergvärmen till kommunen med en karta över borrhålets läge. Borra inte innan anmälan är gjord, och i tillståndsområden inte förrän tillståndet har vunnit laga kraft.",
          "Borrning. Anlita en certifierad brunnsborrare – certifieringen sköts av RISE. Energibrunnen ska utformas enligt SGU:s norm Normbrunn-16.",
          "Kollektorslang och värmepump. En kollektorslang med köldbärarvätska, oftast etanol och vatten, sänks ned i hålet och kopplas till värmepumpen. Elarbetet ska göras av ett registrerat elinstallationsföretag.",
          "Protokoll. Brunnsborraren skickar brunnsprotokollet till SGU, och en del kommuner vill också ha en kopia.",
        ],
      },
    ],
    faq: [
      {
        q: "Hur djupt ska man borra för bergvärme?",
        a: "Vanligen 100–300 meter enligt SGU, och medianen i brunnsarkivet var cirka 175 meter 2016. Installatören dimensionerar hålet efter husets värmebehov, berget och grundvattennivån. Ett borrhål ger ungefär 145 kWh värme per meter och år, enligt Energi- och klimatrådgivningen.",
      },
      {
        q: "Kan man se på en karta var grannarna har borrat för bergvärme?",
        a: "Ja. I SGU:s kartvisare Brunnar finns läge, djup, jorddjup och foderrörslängd för många vatten- och energibrunnar. Energibrunnar som borrats efter 1985 finns där med stor sannolikhet, eftersom brunnsborrarna sedan dess ska lämna uppgifterna till SGU.",
      },
      {
        q: "Vad händer om man borrar för bergvärme utan anmälan?",
        a: "Då ska kommunen besluta om en miljösanktionsavgift: 1 000 kr om anläggningen bara krävde anmälan och 3 000 kr om kommunen kräver tillstånd. Anmäl därför alltid innan borrningen börjar.",
      },
      {
        q: "Hur nära tomtgränsen får man borra för bergvärme?",
        a: "Det finns ingen nationell regel om avståndet, men SGU rekommenderar minst 10 meter till tomtgränsen och 20 meter till andra energibrunnar. Borrar du närmare kan ditt hål påverka grannens möjlighet att borra, och kommunen kan vilja höra grannen innan den tar ställning.",
      },
    ],
  },
  "jordvarme-eller-bergvarme": {
    answer: "Jordvärme är i regel 20 000–30 000 kr billigare att installera än bergvärme, enligt Energi- och klimatrådgivningen, men kräver en stor tomt där kollektorslangen grävs ner på cirka 1 meters djup. Bergvärme hämtar värmen ur ett 100–300 meter djupt borrhål, tar lite plats och påverkas inte av utetemperaturen. Båda kräver vattenburen värme och en anmälan till kommunen, och båda kan ge rotavdrag och bidrag från Villaeffekten 2026.",
    keyFacts: [
      {
        label: "Prisskillnad (2023)",
        value: "Jordvärme är i regel 20 000–30 000 kr billigare än bergvärme, enligt Energi- och klimatrådgivningen",
      },
      {
        label: "Totalpris för en villa (2023)",
        value: "Omkring 120 000–250 000 kr för berg-, jord- eller sjövärme",
      },
      {
        label: "Djup",
        value: "Jordvärmeslangen cirka 1 m, bergvärmens borrhål vanligen 100–300 m (SGU)",
      },
      {
        label: "Anmälan",
        value: "Krävs till kommunen för både jord- och bergvärme",
      },
      {
        label: "Villaeffekten 2026",
        value: "30 % av materialet, högst 60 000 kr – gäller styrbar jord- och bergvärmepump",
      },
      {
        label: "Frikyla",
        value: "Borrhålet håller cirka 10 °C på sommaren och kan kyla huset, enligt Boverket",
      },
    ],
    sections: [
      {
        h2: "Vad är skillnaden mellan jordvärme och bergvärme?",
        body: [
          "Skillnaden är var värmen hämtas. Bergvärme hämtar värme ur ett borrhål i berget, vanligen 100–300 meter djupt. Jordvärme, även kallad ytjordvärme, hämtar värme ur jorden via en kollektorslang som grävs ner vågrätt, enligt SGU oftast på cirka 1 meters djup.",
          "I båda fallen cirkulerar en köldbärarvätska i slangen och tar upp värmen, som värmepumpen sedan höjer till en temperatur som räcker för radiatorer och varmvatten. Båda kräver att huset har vattenburen värme, alltså radiatorer eller golvvärme.",
          "Värmen i jorden fylls på av solen under sommaren. Bergvärmen påverkas däremot inte av utetemperaturen, enligt Energimyndighetens värmepumpsguide.",
        ],
      },
      {
        h2: "Vad kostar jordvärme jämfört med bergvärme?",
        body: [
          "Jordvärme är i regel 20 000–30 000 kr billigare än bergvärme, enligt Energi- och klimatrådgivningen. För en villa kostar berg-, jord- eller sjövärme vanligen omkring 120 000–250 000 kr installerat (prisnivå 2023).",
          "Grävningen och återställningen av gräsmattan ska stå med i offerten för jordvärme, liksom slangens längd, enligt Energi- och klimatrådgivningens checklista för offerter. För bergvärme gäller i stället borrdjup och foderrör.",
          "Rotavdraget 2026 är 30 % av arbetskostnaden, och grävning för värmeförsörjning räknas som markarbete som ger rotavdrag. Vid fast pris för en bergvärmeinstallation räknar Skatteverket 35 % av totalpriset som arbete, så avdraget blir 10,5 % av totalen.",
          "Villaeffekten ger 30 % av materialkostnaden, högst 60 000 kr per hus, för en styrbar jord- eller bergvärmepump. Huset ska ha värdeår före 1990, inte vara anslutet till fjärrvärme, och du ska äga och bo i det. Bidraget betalas bara ut om det blir minst 10 000 kr, alltså vid materialkostnader på minst 33 334 kr.",
        ],
      },
      {
        h2: "Hur djupt ska slangen ligga för jordvärme?",
        body: [
          "Slangen för jordvärme ska ligga på frostfritt djup, alltså så djupt att marken inte fryser. Hur djupt det är varierar med var i landet du bor, enligt Energi- och klimatrådgivningen. SGU anger att slangen oftast grävs ner på cirka 1 meters djup och att den ibland läggs i flera lager ned till 5–10 meter.",
          "Ligger slangen för grunt kan den frysa, spricka och gå sönder. Hur lång slangen behöver vara beror på husets värmebehov och på jorden, så den ska dimensioneras av installatören och stå i offerten.",
          "Bergvärmens borrhål är i stället vanligen 100–300 meter djupt. Hur djupt det blir och vad borrningen kostar går vi igenom i guiden om att borra för bergvärme.",
        ],
      },
      {
        h2: "Vilka nackdelar har jordvärme?",
        body: [
          "Jordvärme är billigare men har några nackdelar jämfört med bergvärme:",
        ],
        bullets: [
          "Den kräver en stor yta. SGU skriver att ytjordvärme används när en större markyta kan utnyttjas eller där det är långt ner till berget.",
          "Växtligheten kan påverkas. Marken ovanför slangen blir kallare, och det kan märkas i trädgården, enligt SGU.",
          "Marken runt slangen kan frysa på vintern. Det frigör extra värme när vattnet blir is, men verkningsgraden kan samtidigt bli sämre när temperaturen är låg.",
          "Trädgården grävs upp. Slangen grävs ner över en stor yta, och gräsmattan behöver återställas.",
          "Kylan är begränsad. SGU skriver att jorden är för varm på sommaren för att ytjordvärme ska kunna användas för kylning, men Boverket ser det annorlunda (se nedan).",
        ],
      },
      {
        h2: "Kan man få kyla från bergvärme eller jordvärme?",
        body: [
          "Ja, med bergvärme. Borrhålet håller cirka 10 °C på sommaren, och den svalkan kan användas som så kallad frikyla, enligt Boverket. Frikyla med bergvärme kyler hela eller delar av huset med el bara till cirkulationspumpar och fläktkonvektorer, så det behövs ingen el för att producera kylan.",
          "För jordvärme går källorna isär. Boverket skriver att frikyla är mest effektivt med bergvärme men att det också går med mark- och jordvärme. SGU skriver att marken är för varm på sommaren för att ytjordvärme ska kunna användas för kylning. Är kyla viktigt för dig talar det alltså för bergvärme.",
        ],
      },
      {
        h2: "När passar jordvärme bättre än bergvärme?",
        body: [
          "Jordvärme passar när tomten är stor, marken går att gräva i och det är långt ner till berget. SGU skriver att ytjordvärme används i stället för bergvärme i områden med stora jorddjup eller när en större markyta kan utnyttjas. Ett borrhål behöver nämligen foderrör genom hela jordlagret ner till berget.",
          "Bergvärme passar när tomten är liten eller trädgården inte ska grävas upp, när du vill ha frikyla och när värmebehovet är stort. Energi- och klimatrådgivningen beskriver bergvärme som ett lönsamt alternativ för hus som behöver 15 000–25 000 kWh värme och varmvatten om året eller mer. Borrhålet ska ligga minst 20 meter från andra energibrunnar och 10 meter från tomtgränsen, enligt SGU.",
          "Har du en sjö intill tomten finns också sjövärme, där slangen läggs på sjöbotten. Det kräver tillstånd från kommunen.",
        ],
      },
    ],
    faq: [
      {
        q: "Jordvärme vs bergvärme – vad skiljer i kostnad och funktion?",
        a: "Kostnaden för att installera jordvärme är i regel 20 000–30 000 kr lägre än för bergvärme, enligt Energi- och klimatrådgivningen, men jordvärme kräver en stor tomt där slangen grävs ner. Bergvärme tar lite plats, påverkas inte av utetemperaturen och kan ge frikyla. En jordvärmepump fungerar på liknande sätt som en bergvärmepump, och båda kräver vattenburen värme.",
      },
      {
        q: "Är jordvärme billigare än bergvärme?",
        a: "Ja, att installera. Energi- och klimatrådgivningen anger att jordvärme i regel är 20 000–30 000 kr billigare än bergvärme. Driftkostnaden beror på husets värmebehov och elpriset, och SGU påpekar att verkningsgraden kan bli sämre när marken runt jordvärmeslangen fryser.",
      },
      {
        q: "Behöver man anmäla jordvärme till kommunen?",
        a: "Ja. Enligt förordningen om miljöfarlig verksamhet och hälsoskydd krävs en anmälan till kommunen innan du inrättar en värmepump som tar värme ur mark, ytvatten eller grundvatten. Det gäller jord-, berg- och sjövärme. Kommunen kan kräva tillstånd i vissa områden.",
      },
      {
        q: "Kan man ha jordvärme utan vattenburen värme?",
        a: "Nej. Berg-, jord- och sjövärmepumpar används i hus med vattenburet värmesystem, alltså radiatorer eller golvvärme. Saknar huset det behöver ett vattenburet system installeras först, och Villaeffekten kan ge bidrag även för det.",
      },
      {
        q: "Ger jordvärme bidrag från Villaeffekten?",
        a: "Ja, en styrbar jordvärmepump ingår i Villaeffekten 2026: 30 % av materialkostnaden, högst 60 000 kr per hus. Huset ska ha värdeår före 1990 och får inte vara anslutet till fjärrvärme, och produkten ska ligga i någon av de två högsta energiklasser som används i betydande grad.",
      },
    ],
  },
  "luft-luftvarmepump": {
    answer: "En luft-luftvärmepump kostar vanligtvis 18 000–30 000 kr inklusive installation, enligt Energi- och klimatrådgivningen (2025). Rotavdraget 2026 motsvarar 9 % av totalpriset vid fast pris. Energimyndigheten anger att pumpen ger 3,5–5 kWh värme per kWh el över ett år, så den värmen kräver cirka 70–80 % mindre el än direktverkande el. Hur mycket du sparar beror på hur stor del av huset den värmer. Den värmer inte tappvarmvattnet och ger varken Villaeffekten eller grönt avdrag.",
    keyFacts: [
      {
        label: "Pris inklusive installation (2025)",
        value: "Vanligtvis 18 000–30 000 kr, enligt Energi- och klimatrådgivningen",
      },
      {
        label: "Årsvärmefaktor, SCOP (2025)",
        value: "3,5–5,0 kWh värme per kWh el, enligt Energimyndighetens värmepumpsguide",
      },
      {
        label: "Rotavdrag 2026 vid fast pris",
        value: "30 % av arbetet, som räknas som 30 % av totalpriset – alltså 9 % av totalen",
      },
      {
        label: "Villaeffekten och grönt avdrag 2026",
        value: "Gäller inte luft-luftvärmepumpar",
      },
      {
        label: "Vem får installera",
        value: "Certifierad personal för köldmediet och ett registrerat elinstallationsföretag för elen",
      },
      {
        label: "Fritidshus med luft-luftvärmepump (2023)",
        value: "192 000 av Sveriges 544 000 fritidshus",
      },
    ],
    sections: [
      {
        h2: "Vad är en luft-luftvärmepump, och vad värmer den inte?",
        body: [
          "En luft-luftvärmepump hämtar värme ur uteluften och blåser ut den som varm luft i huset, men den värmer varken tappvarmvattnet, alltså vattnet i kranar och dusch, eller vattenburna radiatorer. Den består av en utedel och en innedel. Mellan dem cirkulerar ett köldmedium, en vätska med mycket låg kokpunkt som tar upp värme ur luften även när det är kallt ute.",
          "Innedelen är ett fläktaggregat som ofta sitter ovanför en dörr eller nära taket. Eftersom den värmer med luft fungerar den bäst när luften kan spridas fritt, till exempel i ett hus med öppen planlösning.",
          "Luftvärmepump är ett vidare begrepp. Boverket räknar både luft-luft och luft-vatten som luftvärmepumpar, eftersom båda hämtar värmen ur uteluften. En luft-vattenvärmepump värmer i stället radiatorerna och varmvattnet, och passar bäst om huset redan har vattenburen värme. Den jämförs med bergvärme i guiden Luft-vatten eller bergvärme.",
          "Hur effektiv pumpen är mäts med årsvärmefaktorn, SCOP: hur många kWh värme den ger per kWh el i snitt över ett år. Energimyndighetens värmepumpsguide från 2025 anger SCOP 3,5–5,0 för luft-luft, men värdet varierar mycket med teknisk lösning och var huset ligger.",
        ],
      },
      {
        h2: "Vad kostar en luft-luftvärmepump, och vad ger rotavdraget?",
        body: [
          "En luft-luftvärmepump kostar vanligtvis 18 000–30 000 kr inklusive installation, och rotavdraget 2026 motsvarar 9 % av totalpriset vid fast pris. Prisuppgiften kommer från Energi- och klimatrådgivningen, som är ett samarbete mellan Energimyndigheten och kommunerna. Sidan uppdaterades senast i december 2025 och anger inte om priset gäller före eller efter rotavdrag. Där finns också en checklista för dig som ska ta in offerter på värmepumpar, och kommunens energi- och klimatrådgivare hjälper dig kostnadsfritt.",
          "Rotavdraget är 30 % av arbetskostnaden. Vid totalentreprenad till fast pris, där arbete, material och resor ingår i ett överenskommet pris, får arbetet räknas fram med en schablon. För luftvärmepumpar, alltså luft-luft, luft-vatten och frånluft, är Skatteverkets schablon 30 % av totalpriset. Rotavdraget blir då 9 % av totalen.",
          "Skatteverkets exempel: en luftvärmepump för 20 000 kr till fast pris ger 6 000 kr i arbetskostnad och 1 800 kr i rotavdrag. Är totalpriset före avdrag 18 000–30 000 kr blir rotavdraget på samma sätt 1 620–2 700 kr.",
          "I en bostadsrätt ger bara den del av arbetet som görs inne i bostaden rotavdrag, och schablonen får inte användas. Är huset yngre än fem år ger bara arbete som återställer VVS-utrustningen till ursprungligt skick rotavdrag.",
          "Det här gäller inte för luft-luftvärmepumpar:",
        ],
        bullets: [
          "Grönt avdrag, skattereduktionen för grön teknik. Det gäller bara solceller, batterier som lagrar egen el och laddningspunkter för elbilar, inte värmepumpar.",
          "Villaeffekten, Boverkets bidrag för energieffektivisering i småhus. Bidrag lämnas för vissa styrbara värmepumpar, till exempel luft-vatten och bergvärme, men inte för luft-luftvärmepumpar.",
          "Rotavdrag för service och kontroll av pumpen. Felsökning ger däremot rotavdrag.",
        ],
      },
      {
        h2: "Hur mycket sparar en luft-luftvärmepump?",
        body: [
          "För den värme som pumpen levererar går det åt cirka 70–80 % mindre el än med direktverkande el, om årsvärmefaktorn ligger på 3,5–5,0. Med direktverkande el, alltså elelement, blir 1 kWh el 1 kWh värme, medan pumpen ger 3,5–5 kWh. Hur mycket du sparar per år beror på hur stor del av husets värme pumpen står för.",
          "Boverket skriver att en luftvärmepump normalt är lönsam, men att besparingen beror på hur ditt nuvarande värmesystem fungerar, hur välisolerat huset är och var i landet det ligger. Räkna också med att rum långt från innedelen blir 1–2 °C kallare. Där kan elementen behövas som komplement.",
          "Räkneexempel med antaganden: pumpen står för 7 000 kWh av husets värme under ett år, och årsvärmefaktorn blir 3,5. Då drar pumpen 2 000 kWh el, i stället för 7 000 kWh med elementen. Du köper alltså 5 000 kWh mindre el. Anta att du betalar 2 kr per kWh för elhandel, elnät, energiskatt och moms tillsammans. Det är ett antaget exempelpris, och besparingen blir då 10 000 kr per år. Täcker pumpen mindre av värmen, eller blir årsvärmefaktorn lägre, blir besparingen mindre.",
          "Kyler du huset med pumpen på sommaren äter kylan upp en del av besparingen, enligt både Energimyndigheten och Boverket. Boverket råder dig att notera husets energianvändning före installationen och följa upp den under första året. Då ser du vad pumpen faktiskt ger, och om något behöver åtgärdas.",
        ],
      },
      {
        h2: "När passar en luft-luftvärmepump, och när räcker den inte?",
        body: [
          "En luft-luftvärmepump passar bäst i ett hus utan vattenburen värme, till exempel med direktverkande el, och med öppen planlösning, men den fungerar som ett komplement till elementen och värmer inte tappvarmvattnet. Enligt Energimyndigheten är den ett av få enkla alternativ för att sänka elkostnaden för uppvärmning i hus med direktverkande el. Bergvärme och luft-vatten förutsätter att huset har radiatorer med rör.",
          "I fritidshus är luft-luft den vanligaste värmepumpen. Enligt Energimyndighetens undersökning för 2023 fanns den i 192 000 av Sveriges 544 000 fritidshus, och 84 000 fritidshus installerade en mellan 2018 och 2023. Den vanligaste uppvärmningen i fritidshus var luft-luftvärmepump tillsammans med direktverkande el och/eller biobränsle, i 27 % av husen.",
          "De kallaste dagarna kan huset behöva värme från en annan källa, och luftburen värme kan ha svårt att nå ut till alla delar av huset. Boverket råder dig att låta elementen sitta kvar. Har huset vattenburen värme, eller vill du även värma varmvattnet, är luft-vatten eller bergvärme mer aktuellt. De kan dessutom ge Villaeffekten.",
          "Så får du ut mest av pumpen:",
        ],
        bullets: [
          "Placera innedelen centralt, så att värmen sprids i huset.",
          "Håll innerdörrarna öppna.",
          "Ställ elementens termostater 2 °C lägre än pumpens, så att elementen bara går in när pumpen inte räcker.",
          "Vill du nå fler rum kan utedelen kopplas till två eller flera innedelar, så kallad multisplit.",
          "Stäng av pumpens autoläge när du eldar i braskaminen, annars kan den börja kyla.",
        ],
      },
      {
        h2: "Hur klarar en luft-luftvärmepump vintern?",
        body: [
          "En luft-luftvärmepump ger värme även när det är kallt ute, men verkningsgraden och värmeeffekten sjunker när utetemperaturen faller. Köldmediet kan ta upp värme även ur mycket kall uteluft, till exempel −25 °C, enligt Elsäkerhetsverket, som samtidigt påpekar att luft-luftpumpens prestanda påverkas i hög grad av utetemperaturen.",
          "När det är riktigt kallt finns det begränsat med värme att hämta. Därför fungerar pumpen inte lika effektivt i norra Sverige med långa, kalla vintrar, enligt Energimyndigheten. Energi- och klimatrådgivningen skriver att uteluftvärmepumpar passar särskilt bra i södra och mellersta Sverige.",
          "Tänk på det här inför vintern:",
        ],
        bullets: [
          "Jämför effektiviteten vid uppvärmning i nordiskt klimat på energimärkningen. Det motsvarar klimatet i Helsingfors, enligt Energimyndigheten.",
          "Se till att pumpen är gjord för uppvärmning i kallt klimat. I andra delar av världen används samma typ av maskin främst för kylning och är då optimerad för det.",
          "Välj gärna en pump med varvtalsstyrd kompressor, det vill säga en kompressor som kan gå i olika hastigheter, och hellre en större modell än en för liten. Det ger effektivare uppvärmning och lägre ljudnivå, enligt Energi- och klimatrådgivningen.",
          "Led bort smältvattnet från utedelen, så att det inte bildas is under pumpen eller en isgata vid entrén.",
          "Håll utedelen fri från löv, snö och is. Bygger isen ända upp till pumpens underdel kan den sluta fungera.",
        ],
      },
      {
        h2: "Vem får installera en luft-luftvärmepump, och hur sköter du den?",
        body: [
          "En luft-luftvärmepump ska installeras av certifierad personal och anslutas av ett registrerat elinstallationsföretag, men filtren rengör du själv. Enligt Naturvårdsverket får du som privatperson inte själv installera, serva, läckagekontrollera eller demontera en värmepump med f-gaser, det vill säga fluorerade växthusgaser som används som köldmedium. Att koppla ihop delar som innehåller köldmedium, som ute- och innedelen, räknas som installation. Kontrollera att installatören har giltiga certifikat.",
          "Elsäkerhetsverket skriver att installation av värmepump ska utföras av ett registrerat elföretag. Om företaget är registrerat, och för vilka arbeten, ser du i Elsäkerhetsverkets register på Kollaelföretaget.se. Pumpen ska också vara CE-märkt.",
          "Kontakta kommunen innan du beställer. I vissa kommuner krävs bygglov eller bygganmälan för en luftvärmepump, och detaljplanen kan ha egna regler. Placera utedelen där ljudet inte stör grannar eller din egen sömn. I Naturvårdsverkets vägledning räknas ljud från värmepumpar som buller från industrier. Jämför också ljudnivån på energimärkningen, eftersom innedelar ofta kan låta ganska mycket, enligt Boverket.",
          "Så sköter du pumpen:",
        ],
        bullets: [
          "Rengör filtren i innedelen ungefär var tredje vecka, enligt Boverket. Vissa filter kan sköljas, andra dammsugas.",
          "Håll utedelen fri från löv, snö och is.",
          "Låt en certifierad tekniker serva pumpen varje år eller vartannat år, helst före uppvärmningssäsongen, som Energimyndigheten rekommenderar. Servicen ger inget rotavdrag.",
        ],
      },
    ],
    faq: [
      {
        q: "Kan en luft värmepump med AC kyla huset på sommaren?",
        a: "Ja. De flesta luft-luftvärmepumpar har en kylfunktion (AC), och energimärkningen visar hur effektivt pumpen både kyler och värmer. Kylan kostar el och minskar en del av besparingen. I autoläge börjar pumpen kyla när det blir för varmt inne, så stäng av autoläget om du vill slippa aktiv kyla. Kylning kan också ge drag och fuktrisker.",
      },
      {
        q: "Kan en luft-luftvärmepump ha 2 innedelar?",
        a: "Ja. Utedelen kan kopplas till två eller flera innedelar så att värmen sprids bättre i huset, vilket kallas multisplit. Med en enda innedel får du räkna med att rum långt bort blir 1–2 °C kallare, enligt Boverket.",
      },
      {
        q: "Får man installera en luft-luftvärmepump själv?",
        a: "Nej. Enligt Naturvårdsverket får privatpersoner inte själva installera, serva eller demontera värmepumpar med f-gaser, utan det ska göras av certifierad personal. Elinstallationen ska dessutom göras av ett elföretag som är registrerat hos Elsäkerhetsverket.",
      },
      {
        q: "Hur ofta ska man rengöra filtret i en luft-luftvärmepump?",
        a: "Boverket råder dig att rengöra filtren i innedelen ungefär var tredje vecka, så att pumpen behåller en god effektivitet. Hur du gör står i manualen: vissa filter kan sköljas, andra dammsugas.",
      },
      {
        q: "Vilka bidrag och avdrag finns för luft-luftvärmepump 2026?",
        a: "Rotavdraget gäller: 30 % av arbetskostnaden, vilket vid fast pris blir 9 % av totalpriset. Luft-luftvärmepumpar ger däremot varken grönt avdrag eller Villaeffekten, Boverkets bidrag för energieffektivisering i småhus.",
      },
    ],
  },
  "jamfora-elavtal": {
    answer: "Jämför elavtal på jämförpriset i öre/kWh, som enligt Energimarknadsinspektionen (Ei) inkluderar påslag, fasta avgifter och moms, och inte bara på spotpriset. Ei:s Elpriskollen är Sveriges enda oberoende jämförelsetjänst för elavtal. Ska villan styra värmepump, elbil eller batteri mot elpriset krävs ett kvartsprisavtal för att det ska sänka elhandelskostnaden. Fast pris ger förutsägbarhet men blir enligt Ei ofta dyrare över tid. Ett byte är gratis och ska kunna ske inom tre veckor enligt ellagen 2026.",
    keyFacts: [
      {
        label: "Oberoende jämförelse",
        value: "Ei:s Elpriskollen – alla elhandlare måste rapportera sina priser till Ei",
      },
      {
        label: "Byte av elhandlare (ellagen 2026)",
        value: "Kostnadsfritt, inom 3 veckor från att du begärt bytet",
      },
      {
        label: "Ångerrätt",
        value: "14 dagar för avtal på webben, i app, per telefon eller vid hembesök",
      },
      {
        label: "Brytavgift vid fast pris",
        value: "Högst elhandlarens direkta förlust – inget schablonbelopp, ingen utebliven vinst",
      },
      {
        label: "Längsta uppsägningstid",
        value: "Månadspris 3 månader, anvisat avtal 14 dagar",
      },
      {
        label: "Besked innan tidsbestämt avtal löper ut",
        value: "Tidigast 90 och senast 60 dagar före",
      },
    ],
    sections: [
      {
        h2: "Hur jämför man elavtal så att jämförelsen blir rätt?",
        body: [
          "Jämför elavtal på jämförpriset, alltså totalkostnaden per kWh, och inte bara på spotpriset, elbörsens pris, eller påslaget. Enligt Energimarknadsinspektionen (Ei) anges jämförpriset i öre/kWh och inkluderar alla rörliga och fasta kostnader samt moms. Påslaget är det elhandlaren tar utöver elbörsens pris. En del elhandlare tar i stället, eller dessutom, en fast avgift per månad eller år.",
          "Enklast är Ei:s jämförelsetjänst Elpriskollen, där du jämför de vanligaste elavtalen från samtliga elhandlare. Alla elhandlare måste rapportera sina avtal och priser till Ei. Myndigheten får ingen provision, och ingen elhandlare kan köpa sig en bättre placering.",
          "Tänk på det här när du jämför:",
        ],
        bullets: [
          "Samma avtalstyp. Jämförpriset tar inte hänsyn till när på dygnet du använder el. Ei råder dig därför att vara försiktig när du jämför kvartspris, där priset ändras varje kvart, med andra avtalstyper.",
          "Din egen förbrukning. En fast avgift väger tyngre ju mindre el du använder: samma månadsavgift blir fyra gånger så dyr per kWh vid 5 000 kWh om året som vid 20 000 kWh. Förbrukningen står på elfakturan.",
          "Rörligt månadspris. Jämförelsen bygger på vad elhandlarna fakturerade förra månaden, så du vet inte i förväg vad nästa månad kostar.",
          "Rabatter. Som nyinflyttad får du ofta erbjudanden med extrapriser, men avtalet kan övergå i ett betydligt sämre avtal när rabattperioden tar slut, varnar Ei.",
          "Villkor och klagomål. Kontrollera bindningstid, uppsägningstid, brytavgift, alltså avgiften om du bryter avtalet i förtid, och vad som händer när avtalet löper ut. Konsumenternas Energimarknadsbyrå listar elhandlare med många klagomål och uppdaterar listan varje kvartal.",
        ],
      },
      {
        h2: "Vilket elavtal passar bäst för en villa?",
        body: [
          "Vilket elavtal som passar bäst beror på om villan kan flytta elanvändningen till billiga tider och hur stora prissvängningar hushållets ekonomi tål.",
          "Med kvartspris betalar du spotpriset för varje kvart plus påslag och moms. Enligt Ei krävs kvartspris för att styrning av elanvändningen ska sänka elhandelskostnaden. Kvartsprisavtal har dessutom ofta lägre påslag, så många sparar pengar även utan att ändra sina vanor. Men använder du regelbundet mycket el när priset är högt kan kostnaden bli högre än med andra avtal.",
          "Med månadspris, som ofta kallas rörligt pris, betalar du ett medelpris för månaden som vägs efter hur alla elhandlarens kunder med samma avtal använder el. Använder du redan mycket el när spotpriset är lågt, ofta på natten, betalar du då mer per kWh än med kvartspris, enligt Ei.",
          "Har ditt nätbolag effektavgift påverkas även elnätskostnaden av när du använder el, och då behöver du styra efter både effektavgiften och spotpriset.",
          "Ei:s råd är att välja avtalstyp efter din ekonomi:",
        ],
        bullets: [
          "Kan flytta förbrukningen, till exempel med styrbar värmepump, elbil eller batteri: kvartspris.",
          "Har råd med tillfälliga prisuppgångar: rörligt månadspris, som också ger dig prisnedgångarna.",
          "Vill veta vad varje kWh kostar: fast pris.",
          "Stor elanvändning på vintern: ett mixavtal, en blandning av fast och rörligt pris, kan minska risken för höga vinterkostnader, enligt Energimarknadsbyrån. Väg den lägre risken mot den extra kostnad som mixavtalet kan innebära.",
        ],
      },
      {
        h2: "Fast elavtal eller rörligt – vad har lönat sig?",
        body: [
          "Rörligt pris har historiskt ofta blivit billigare, medan fast pris fungerar som en försäkring mot prisökningar under avtalstiden. Sedan januari 2012 har det rörliga priset varit lägre än medelpriset för ettåriga fastprisavtal vid ungefär 60 procent av tillfällena, enligt Konsumenternas Energimarknadsbyrå.",
          "Ei förklarar varför fast pris ofta blir dyrare: elhandlaren måste ta höjd för att inköpen kan bli dyrare än det pris ni har avtalat. Du betalar alltså för tryggheten. Enligt Energimarknadsbyrån finns heller inget tydligt mönster för vilken årstid det lönar sig att teckna fast pris.",
          "Att binda elavtalet betyder i regel att du tecknar fast pris. Priset per kWh är då detsamma under hela avtalstiden, och de vanligaste bindningstiderna är ett, två eller tre år, enligt Ei. Ett avtal med månadspris får ha högst tre månaders bindnings- eller uppsägningstid. Elhandlaren ska meddela dig tidigast 90 och senast 60 dagar innan ett tidsbestämt avtal löper ut. Väljer du inget nytt avtal inom uppsägningstiden tecknar elhandlaren dig på det avtal som villkoren anger, till priset i beskedet.",
        ],
      },
      {
        h2: "Vilket elavtal är bäst för en villa med solceller?",
        body: [
          "Det bästa elavtalet för en villa med solceller ger bra villkor både för el du köper och för el du säljer. Enligt Ei kräver de flesta elhandlare som köper överskottsel att du också köper din el av dem. Eftersom en stor del av elanvändningen sker när solcellerna inte producerar ska du jämföra båda priserna.",
          "Ersättningen för såld el är hos många elhandlare spotpriset minus ett litet avdrag, enligt Energimyndigheten. En del erbjuder högre ersättning det första året, så kontrollera vad som gäller sedan. Nätbolaget betalar dessutom nätnytta, vanligen några öre/kWh, bland annat för att din el minskar förlusterna i elnätet.",
          "Har du inget säljavtal är elhandlaren du köper el av ändå skyldig att ta emot överskottet och ge dig en skälig ersättning, enligt ellagen. För att få så bra betalt som möjligt råder Ei dig att jämföra erbjudanden och teckna ett säljavtal.",
          "Har du batteri och vill ladda när elen är billig och använda den när den är dyr behöver du kvartspris.",
        ],
      },
      {
        h2: "Hur byter man elavtal och hur lång tid tar det?",
        body: [
          "Du tecknar avtal med den nya elhandlaren, som anmäler bytet till ditt nätbolag, och enligt ellagen ska du kunna byta inom tre veckor från att du begärt det. Nätbolaget läser av elmätaren och skickar mätarställningen till både den gamla och den nya elhandlaren. Bytet är gratis, och elen stängs inte av under tiden.",
          "Enligt Energimarknadsbyrån kan ett byte registreras vilken dag i månaden som helst, men elhandlarna behöver ofta en månad på sig. Hör därför av dig i god tid. Säg också själv upp det gamla avtalet skriftligt, till exempel med mejl, även om det nya bolaget erbjuder sig att göra det. Då kan du visa när du sa upp det. Den gamla elhandlaren ska skicka slutfaktura inom sex veckor.",
          "Bara den som står på elnätsavtalet kan teckna elhandelsavtal för bostaden. Innan du tecknar eller förlänger ett avtal ska elhandlaren ge dig en kortfattad sammanfattning av de viktigaste villkoren.",
        ],
        bullets: [
          "Ångerrätt: tecknar du avtalet på webben, i en app, per telefon eller vid ett hembesök har du 14 dagars ångerrätt. Saknas information om den kan den förlängas med upp till ett år, enligt Konsumentverket.",
          "Telefonförsäljning: blir du uppringd räcker inte ett muntligt ja. Avtalet blir giltigt först när du har godkänt det skriftligt, till exempel med sms, mejl eller bank-id. Ringer du själv till elhandlaren gäller inte det kravet.",
          "Fast pris: byter du innan bindningstiden är slut kan du få betala brytavgift. Planera därför bytet till när avtalet löper ut.",
        ],
      },
      {
        h2: "Hur säger man upp elavtal, och vad gäller vid flytt?",
        body: [
          "Du säger upp elavtalet hos din elhandlare med den uppsägningstid som står i villkoren. Uppsägningstiden är tiden från att du säger upp avtalet tills det slutar gälla, medan bindningstiden är hur länge du är bunden till avtalet. Kvartsprisavtal har oftast en månads eller 14 dagars uppsägningstid. Månadspris får ha högst tre månaders bindnings- eller uppsägningstid. Ett anvisat avtal, som du får om du inte själv väljer elhandlare, får ha högst 14 dagars uppsägningstid.",
          "Bryter du ett tidsbestämt avtal med fast pris i förtid får elhandlaren ta ut en brytavgift, men bara om villkoren tydligt säger det. Avgiften får inte vara högre än elhandlarens direkta ekonomiska förlust. Den får inte vara ett i förväg bestämt belopp och inte innehålla kvarvarande månadsavgifter eller utebliven vinst. Det är elhandlaren som ska visa att avgiften är skälig, och ingen brytavgift får tas ut bara för att du avbryter en uppsägningstid.",
          "Vid flytt ska du säga upp elnätsavtalet senast en månad före utflyttningen, om inget annat avtalats, och meddela elhandlaren att du flyttar. En del elhandelsavtal kan avslutas vid flytt, andra följer med till den nya adressen. Avslutar du inte avtalen fortsätter du att betala för elen i den gamla bostaden.",
          "Teckna elavtal innan flytten. Kontakta nätbolaget där du flyttar in för ett elnätsabonnemang, även om elen redan är påslagen, och teckna elhandelsavtal med den elhandlare du valt. Väljer du ingen får du ett anvisat avtal hos en elhandlare som nätbolaget samarbetar med, och det är enligt Ei ofta dyrare. Den 1 januari 2027 ersätts ellagen av en ny elmarknadslag, och den 1 juli 2027 ersätts de anvisade avtalen av en leveransskyldig sistahandsleverantör, enligt riksdagens beslut.",
        ],
      },
    ],
    faq: [
      {
        q: "Vilket elavtal är billigast?",
        a: "Det beror på när du använder el, så jämför jämförpriset för din egen förbrukning i Ei:s Elpriskollen. Rörligt pris har historiskt oftast blivit billigare än fast: sedan januari 2012 har det varit lägre än medelpriset för ettåriga fastprisavtal vid ungefär 60 procent av tillfällena, enligt Energimarknadsbyrån. Kan du flytta förbrukningen till billiga tider krävs kvartspris för att det ska sänka kostnaden, enligt Ei.",
      },
      {
        q: "Kostar det något att byta elavtal?",
        a: "Nej. Enligt ellagen är ett byte av elhandlare kostnadsfritt för konsumenter, och ingen av elhandlarna får ta ut en administrativ avgift. Undantaget är brytavgift när ett tidsbestämt avtal med fast pris sägs upp i förtid.",
      },
      {
        q: "Kan man säga upp ett fast elavtal i förtid?",
        a: "Ja, men elhandlaren får ta ut en brytavgift om villkoren tydligt säger det. Ei beskriver en metod som ger en bra uppskattning av förlusten: skillnaden mellan ditt fasta pris och det fastpris som erbjuds när du säger upp, gånger din beräknade återstående förbrukning. Har elhandlaren inga faktiska kostnader, till exempel för att den inte har prissäkrat din leverans, får ingen avgift tas ut.",
      },
      {
        q: "Kan man ångra ett elavtal?",
        a: "Ja. Tecknar du elavtalet på webben, i en app, per telefon eller vid ett hembesök har du 14 dagars ångerrätt. Meddela elhandlaren via ångerfunktionen eller skriftligt, till exempel med mejl, och spara en kopia.",
      },
      {
        q: "Vad händer om man inte väljer något elavtal?",
        a: "Då får du ett anvisat avtal hos den elhandlare som nätbolaget samarbetar med. Det är enligt Ei ofta dyrare än ett avtal du väljer själv, men har högst 14 dagars uppsägningstid. Den 1 juli 2027 ersätts anvisningen av en leveransskyldig sistahandsleverantör.",
      },
    ],
  },
  "installera-laddbox-hemma": {
    answer: "En laddbox hemma för elbilen kostar cirka 5 000–12 000 kr plus installation, enligt Energi- och klimatrådgivningen (prisnivå 2024). Installationen kostar mer om kabeln från elcentralen blir lång, om elcentralen måste byggas ut eller om huvudsäkringen behöver höjas. Arbetet ska göras av ett elinstallationsföretag som är registrerat hos Elsäkerhetsverket. Grönt avdrag sänker 2026 priset med 50 % av arbete och material, alltså 48,5 % av totalpriset vid fast pris.",
    keyFacts: [
      {
        label: "Laddbox, pris (2024)",
        value: "Cirka 5 000–12 000 kr plus installation",
      },
      {
        label: "Grönt avdrag för laddbox 2026",
        value: "50 % av arbete och material, 48,5 % av totalpriset vid fast pris",
      },
      {
        label: "Avdragstak 2026",
        value: "50 000 kr per person och år, sammanlagt för all grön teknik",
      },
      {
        label: "Vem får installera",
        value: "Bara ett elinstallationsföretag som är registrerat hos Elsäkerhetsverket",
      },
      {
        label: "Bidraget Ladda bilen 2026 (föreningar)",
        value: "50 % av bidragsberättigade kostnader, högst 15 000 kr per laddpunkt",
      },
      {
        label: "Bostadsrätt sedan 29 maj 2026",
        value: "Rätt att begära en laddpunkt vid din parkeringsplats, på egen bekostnad",
      },
    ],
    sections: [
      {
        h2: "Vad kostar en laddbox med installation?",
        body: [
          "Själva laddboxen kostar cirka 5 000–12 000 kr plus installation, enligt Energi- och klimatrådgivningens prisnivå för 2024. Energi- och klimatrådgivningen är ett samarbete mellan Energimyndigheten och kommunerna.",
          "Vad installationen kostar beror på förutsättningarna hemma hos dig. Billigast är oftast en laddbox på hus- eller garageväggen. En fristående laddstolpe brukar kräva markarbete och kan bli dyrare.",
          "Det här påverkar priset:",
        ],
        bullets: [
          "Kabeldragningen. Laddboxen ska ha en egen grupp, alltså en egen krets från elcentralen (proppskåpet). Ju längre och krångligare väg kabeln ska dras, desto mer material och arbetstid.",
          "Jordfelsbrytaren. Laddboxen ska ha en egen jordfelsbrytare, ett skydd som slår av strömmen om ström läcker ut där den inte ska. Den kan vara inbyggd i laddboxen. Annars behöver en separat jordfelsbrytare installeras.",
          "Elcentralen. Måste elcentralen bytas eller byggas ut blir det ett extra arbete. Det ingår inte i grönt avdrag, och Skatteverket hänvisar i stället till rotavdraget.",
          "Huvudsäkringen. Den avgör hur mycket ström hela huset kan ta ut samtidigt. Räcker den inte kan den behöva höjas, och då ska nätbolaget kontaktas. En större huvudsäkring gör också elnätsabonnemanget dyrare.",
          "Lastbalansering. Med lastbalansering sänker laddboxen effekten när resten av huset drar mycket ström. Det kräver utrustning vid elmätaren, men kan göra att du slipper höja huvudsäkringen.",
          "Tillbehör. Ibland behövs påkörningsskydd, väderskydd eller belysning vid laddplatsen.",
        ],
      },
      {
        h2: "Finns det bidrag för laddbox 2026?",
        body: [
          "För dig som privatperson är stödet grönt avdrag, inte ett bidrag: 2026 får du skattereduktion med 50 % av kostnaden för arbete och material. Bidraget Ladda bilen från Naturvårdsverket söks av föreningar och andra organisationer, till exempel bostadsrättsföreningar och samfälligheter.",
          "Grönt avdrag är högst 50 000 kr per person och år, sammanlagt för solceller, batteri och laddbox. Vid fast pris räknas 97 % av totalpriset som arbete och material, så avdraget blir 48,5 % av totalen. För varje 10 000 kr i fast pris blir avdraget alltså 4 850 kr.",
          "Företaget drar av beloppet direkt på fakturan. Det ska vara godkänt för F-skatt, och du måste betala elektroniskt, till exempel med kort eller via banken. Kontanter godtas inte. För avdrag ska laddboxen också vara förberedd för elmätning och ha uttag eller kontakt av typ 2 eller Combo.",
          "Det här ger inget grönt avdrag:",
        ],
        bullets: [
          "Material som du köper själv. Har du egen laddbox och låter ett företag installera den får du avdrag bara för arbetet.",
          "Nyinstallation, byte eller utbyggnad av elcentralen. Grönt avdrag och rotavdrag kan inte ges för samma arbete.",
          "Resor, maskiner, administration och projektering. Vid fast pris räknas de som 3 % av totalpriset.",
          "Mobila laddare och extra laddkablar.",
          "En laddbox som flera hushåll använder.",
          "En installation som du också får bidrag för från staten, en kommun eller en region.",
        ],
      },
      {
        h2: "Får man installera en laddbox själv?",
        body: [
          "Nej. Enligt Elsäkerhetsverket ska en laddbox alltid installeras av ett elinstallationsföretag som är registrerat hos myndigheten. Företaget ska vara registrerat för verksamhetstypen Övriga anläggningar för användning av el. Det kontrollerar du i Elsäkerhetsverkets e-tjänst Kolla elföretaget, och som köpare är du skyldig att göra den kontrollen.",
          "Det är straffbart att utföra elinstallationsarbete utan behörighet, och sådana brott utreds av polisen. Ett olagligt utfört arbete kan också ge dig problem när du säljer huset eller har ett försäkringsärende. Dessutom kräver grönt avdrag att ett företag utför installationen.",
          "Det du själv gör är att planera: var laddboxen ska sitta, vilken effekt du behöver och vad du ska fråga installatören. Fråga det här innan du beställer:",
        ],
        bullets: [
          "Har ni F-skatt, och drar ni grönt avdrag direkt på fakturan?",
          "Är priset fast, eller står arbete, material och övriga kostnader var för sig?",
          "Klarar elanläggningen och huvudsäkringen laddningen, eller behövs lastbalansering?",
          "Har laddboxen inbyggd jordfelsbrytare, eller behövs en separat?",
          "Måste elcentralen byggas ut, och vad kostar det arbetet separat?",
          "Sköter ni kontakten med nätbolaget om huvudsäkringen behöver höjas?",
          "Får jag en dokumenterad kontroll innan laddboxen tas i drift, plus bruks- och underhållsanvisningar?",
        ],
      },
      {
        h2: "Vad krävs tekniskt vid installation av laddbox?",
        body: [
          "Laddboxen ska ha egen matning från elcentralen och en egen jordfelsbrytare, och installationen ska klara hög last under lång tid. Laddning ger en jämn och hög belastning i timmar, medan de flesta elanläggningar är byggda för toppar under kortare tid. Elinstallatören ska därför kontrollera att din anläggning klarar den nya belastningen.",
          "Laddning sker på fyra säkerhetsnivåer, mod 1–4. En laddbox laddar enligt mod 3, som är den säkraste nivån för laddning med växelström. Laddboxen kommunicerar med bilen under hela laddningen och låser kabeln. I ett vanligt uttag laddar bilen enligt mod 2, och då kan kabeln dras ur mitt under laddningen.",
          "Behövs en större huvudsäkring ska nätbolaget kontaktas, så att ledningen in till huset klarar belastningen. Elinstallationsföretaget sköter vanligen den kontakten. Vilken laddeffekt du behöver och vad elen kostar per år läser du i guiden om vad det kostar att ladda elbilen hemma.",
          "Checklista för installationen:",
        ],
        bullets: [
          "Egen grupp från elcentralen, dimensionerad för hög last under lång tid.",
          "Egen jordfelsbrytare. Laddboxen får inte kopplas in under husets befintliga jordfelsbrytare.",
          "Uttag eller fast kabel med typ 2-kontakt. Typ 2 är vanligast, och typ 2 eller Combo är ett krav för grönt avdrag.",
          "CE-märkning och bruks- och säkerhetsanvisning på svenska.",
          "Lastbalansering eller lastbegränsning om huvudsäkringen annars kan lösa ut.",
          "Dokumentation och märkning av den nya delen av elanläggningen.",
        ],
      },
      {
        h2: "När behövs en laddbox med dubbla uttag?",
        body: [
          "En laddbox med dubbla uttag behövs när två bilar ska kunna ladda samtidigt, till exempel om hushållet har två laddbara bilar som står hemma på natten. Räcker det att bilarna turas om, klarar du dig med ett uttag.",
          "Varje uttag är en egen laddningspunkt, eftersom en laddningspunkt är där ett fordon i taget kan laddas. Varje laddningspunkt ska ha ett eget skydd med jordfelsbrytare.",
          "Två bilar delar på husets huvudsäkring. Laddar båda med 11 kW samtidigt tar de tillsammans 22 kW. Det motsvarar 3 × 32 A, mer än vad en huvudsäkring på 25 A eller mindre klarar. Med en sådan huvudsäkring behöver laddboxen lastbalansering, så att uttagen och resten av huset delar på den effekt som finns.",
          "Grönt avdrag gäller båda uttagen så länge bara ditt hushåll använder dem. Delar du laddboxen med en granne ger den inget grönt avdrag.",
        ],
      },
      {
        h2: "Hur går det till i en bostadsrättsförening eller samfällighet?",
        body: [
          "I en bostadsrättsförening får du sedan 29 maj 2026 begära att föreningen installerar en laddningspunkt vid din parkeringsplats, men du betalar kostnaderna själv. Rätten gäller när föreningen har upplåtit både lägenheten och parkeringsplatsen till dig, och platsen ligger i samma hus eller i närheten. Har du lägenheten eller platsen i andra hand gäller den inte.",
          "Det är föreningen som installerar, och styrelsen fattar beslutet. Du står för alla kostnader som laddningspunkten medför, till exempel installation, förberedande arbete, el, underhåll och administration. Föreningen får bara säga nej om det finns befogad anledning. Enligt propositionen kan det vara att det redan finns eller planeras gemensamma laddplatser som du kan erbjudas, eller att installationen kräver uppgraderingar av fastighetens elinfrastruktur och ger kostnader som du inte ska betala. Säger föreningen nej kan du begära att hyresnämnden prövar frågan.",
          "Grönt avdrag kan du få i bostadsrätt om laddpunkten hör till din lägenhet, bara gynnar den, avtalet tecknas med dig och laddpunkten följer med lägenheten vid en försäljning. Eftersom det är föreningen som installerar enligt de nya reglerna bör du fråga Skatteverket innan arbetet beställs om avdraget gäller i ditt fall.",
          "Vill föreningen själv bygga laddplatser för de boende kan den söka Naturvårdsverkets bidrag Ladda bilen: 50 % av de bidragsberättigade kostnaderna, högst 15 000 kr per laddpunkt. Samfälligheter kan också söka.",
          "Har du gemensam parkering i en samfällighet gäller inte de nya reglerna, eftersom parkeringsplatser i en gemensamhetsanläggning är undantagna. Samfällighetsföreningen får bara sköta det som ingår i anläggningens ändamål, och för att ändra ändamålet krävs en ny förrättning hos lantmäterimyndigheten. Ett förslag om att slippa förrättningen för laddplatser är inte beslutat. Regeringen skrev i mars 2026 att den avser att återkomma i frågan.",
        ],
      },
    ],
    faq: [
      {
        q: "Kan man köpa laddboxen själv och låta ett elinstallationsföretag installera den?",
        a: "Ja, men då får du grönt avdrag bara för arbetet. Köper du laddboxen av företaget som installerar den räknas den som material, och då ger den också avdrag. Laddboxen ska vara CE-märkt och ha bruks- och säkerhetsanvisning på svenska.",
      },
      {
        q: "Behöver man ny jordfelsbrytare till laddbox?",
        a: "Laddboxen ska ha en egen jordfelsbrytare och får inte kopplas in under husets befintliga. Jordfelsbrytaren kan vara inbyggd i laddboxen. Annars behöver en separat jordfelsbrytare installeras, vilket påverkar priset.",
      },
      {
        q: "Behöver man bygglov för en laddbox?",
        a: "Det finns inget generellt krav på bygglov eller bygganmälan för att installera en laddningspunkt, enligt myndigheternas gemensamma vägledning från 2025. Kommunens byggnadsnämnd avgör i det enskilda fallet, till exempel om fasaden påverkas eller brandskyddet ändras.",
      },
      {
        q: "Kan bostadsrättsföreningen säga nej till laddbox?",
        a: "Bara om det finns befogad anledning, till exempel att föreningen redan har eller planerar gemensamma laddplatser. Rätten gäller begäranden från och med 29 maj 2026, och du betalar själv installationen. Säger föreningen nej kan du begära att hyresnämnden prövar frågan.",
      },
    ],
  },
  "villaeffekten-bidrag": {
    answer: "Villaeffekten är statens bidrag för energieffektivisering i småhus. Sedan 1 september 2026 kan du få 30 % av materialkostnaden, högst 60 000 kr per hus, för till exempel bergvärme, luft-vattenvärmepump, tilläggsisolering eller nya fönster. Huset ska ha värdeår före 1990 och inte ha fjärrvärme, och du ska äga och bo i det. Du söker i Boverkets e-tjänst och Länsstyrelsen beslutar.",
    keyFacts: [
      {
        label: "Bidragets storlek",
        value: "30 % av materialkostnaden inkl. moms, högst 60 000 kr per småhus",
      },
      {
        label: "Lägsta bidrag",
        value: "10 000 kr, alltså minst 33 334 kr i material",
      },
      {
        label: "Krav på huset",
        value: "En- eller tvåbostadshus, värdeår före 1990, ej anslutet till fjärrvärme",
      },
      {
        label: "Sista dag att söka",
        value: "6 månader efter att arbetet påbörjades, senast 1 juni 2030",
      },
      {
        label: "Budget",
        value: "300 miljoner kr per år till slutet av 2030",
      },
      {
        label: "Kombination med ROT",
        value: "Bidrag på materialet, rotavdrag 30 % på arbetet",
      },
    ],
    sections: [
      {
        h2: "Vem kan söka Villaeffekten?",
        body: [
          "Villaeffekten kan sökas av privatpersoner som helt eller delvis äger ett småhus och bor stadigvarande i det, senast när de begär utbetalning. Huset ska vara permanentbostad och du ska normalt vara folkbokförd där. Fritidshus ger inte bidrag.",
          "Huset ska vara ett en- eller tvåbostadshus, friliggande eller par-, rad- eller kedjehus. Det ska ha ett värdeår före 1990 och får inte vara anslutet till ett fjärrvärmenät.",
          "Värdeåret står i Skatteverkets beslut om fastighetstaxering och är ofta samma som byggåret. Det kan ha flyttats fram efter en större om- eller tillbyggnad, så ett äldre hus kan ändå ha ett för sent värdeår. Söker du i e-tjänsten hämtas värdeåret automatiskt från Lantmäteriets fastighetsregister.",
        ],
      },
      {
        h2: "Vilka åtgärder ger bidrag från Villaeffekten?",
        body: [
          "Bidraget gäller material för att förbättra husets värmesystem eller klimatskärm. Du kan söka för en eller flera åtgärder, i vilken ordning du vill.",
          "Värmepumpen ska vara styrbar, det vill säga kunna planera och justera värmen automatiskt efter till exempel utetemperatur eller elpris. Produkterna ska ligga i någon av de två högsta energiklasserna som används inom produktgruppen. Bidrag ges inte för utrymmen som inte har värmts upp tidigare.",
          "Regeringens frågor och svar skriver att luftvärmepumpar inte omfattas, men förordningen och Boverket nämner luft-vattenvärmepump uttryckligen. Det är luft-luftvärmepumpen som är undantagen.",
        ],
        bullets: [
          "Styrbar värmepump: frånluft, luft-vatten, berg, sjö eller jord – inte luft-luft",
          "Styrbar varmvattenberedare med inbyggd värmepump",
          "Nyinstallation av vattenburet värmesystem, inte byte av enstaka radiatorer",
          "Anslutning till fjärrvärme – materialet, inte anslutningsavgiften",
          "Till- och frånluftsventilation med värmeåtervinning (FTX)",
          "Effektstyrd biobränsleanordning med automatisk bränslematning, till exempel pelletskamin",
          "Tilläggsisolering och vindtätning av klimatskärmen",
          "Tilläggsglas eller tilläggsisolering av befintliga fönster och dörrar, eller byte till nya",
        ],
      },
      {
        h2: "Hur mycket kan man få, och går det att kombinera med rotavdrag?",
        body: [
          "Du kan få högst 30 % av materialkostnaden inklusive moms och högst 60 000 kr per småhus. Bidrag under 10 000 kr beviljas inte, så materialet måste kosta minst 33 334 kr. Bidrag som betalats ut i förra omgången, 2023–2025, räknas in i taket.",
          "Exempel: material för 100 000 kr ger 30 000 kr i bidrag, och taket nås vid 200 000 kr i material. Arbetskostnader och avgifter ger inget bidrag, och inte heller kostnader som försäkringen har ersatt. Bidraget betalas ut vid högst två tillfällen.",
          "Eftersom bidraget bara gäller material kan du få rotavdrag på arbetet. Rotavdraget är 30 % av arbetskostnaden, högst 50 000 kr per person och år. Skatteverket ger inte rotavdrag för arbete som staten ger bidrag för, men Villaeffekten täcker inte arbetet.",
        ],
      },
      {
        h2: "Hur och var söker man Villaeffekten?",
        body: [
          "Du söker i Boverkets e-tjänst med e-legitimation. Ansökan går automatiskt till Länsstyrelsen i det län där huset ligger, och det är Länsstyrelsen som handlägger och beslutar. Boverket sköter e-tjänsten, betalar ut bidraget och prövar överklaganden.",
          "Kan du inte använda e-tjänsten finns blanketter hos Boverket som du skickar direkt till Länsstyrelsen. I Stockholms län går det att mejla blanketten. Frågor om villkoren ställer du till Länsstyrelsen, tekniska problem med e-tjänsten till Boverket.",
        ],
        bullets: [
          "Alltid: teknisk specifikation eller produktblad som visar egenskaper och energiklass",
          "Före arbetet: offert eller beställning där materialkostnaden är specificerad",
          "Efter arbetet: fakturor eller kvitton där material och arbete står var för sig, med datum för start och färdigställande",
          "Anlitar du ett företag ska det vara godkänt för F-skatt",
        ],
      },
      {
        h2: "Ska man söka Villaeffekten före eller efter att arbetet görs?",
        body: [
          "Du kan söka både före och efter, men ansökan ska vara inne inom sex månader från att arbetet påbörjades och senast 1 juni 2030. Arbetet räknas som påbörjat när installationen startar. Projektering och andra förberedelser räknas inte.",
          "Påbörjades arbetet mellan 17 oktober 2025 och 31 augusti 2026 är sista dag 28 februari 2027. Bidrag ges bara för material som beställts tidigast 17 oktober 2025. Levererar företaget materialet räknas dagen du beställde tjänsten.",
          "Söker du före och beviljas bidrag får du ett preliminärt beslut med högsta möjliga belopp och sista dag att begära utbetalning. Det slutliga bidraget kan inte bli högre än det preliminära. Pengarna betalas ut först när arbetet är klart och du har begärt utbetalning, och är arbetet redan klart kan du begära utbetalning direkt i ansökan.",
        ],
      },
      {
        h2: "Hur lång är handläggningstiden och kan pengarna ta slut?",
        body: [
          "Varken Boverket eller Länsstyrelsen anger någon handläggningstid i oktober 2026. Länsstyrelsen handlägger ansökningarna i den ordning de kommer in, och Boverkets e-tjänst har ibland ett väntrum när många är inne samtidigt.",
          "Regeringen har avsatt 300 miljoner kr per år till slutet av 2030, och enligt förordningen lämnas bidrag bara om det finns medel. Tar 2026 års pengar slut behandlas ansökningarna ändå i turordning, och du kan få utbetalning ur nästa års medel.",
          "Boverket räknar med att cirka 25 000 småhusägare kan få bidrag 2026–2030 om alla får maxbeloppet. Eftersom kön går i turordning hamnar en tidig ansökan tidigare i kön.",
        ],
      },
    ],
    faq: [
      {
        q: "Kan man få Villaeffekten för en luft-luftvärmepump?",
        a: "Nej. Villaeffekten gäller styrbara frånlufts-, luft-vatten-, berg-, sjö- och jordvärmepumpar samt varmvattenberedare med inbyggd värmepump, men inte luft-luftvärmepumpar.",
      },
      {
        q: "Kan man få Villaeffekten för arbete som redan är gjort?",
        a: "Ja, om arbetet påbörjades tidigast 17 oktober 2025 och materialet beställdes från det datumet. Påbörjades arbetet före 1 september 2026 ska ansökan vara inne senast 28 februari 2027.",
      },
      {
        q: "Gäller Villaeffekten om huset har fjärrvärme?",
        a: "Nej, hus som är anslutna till fjärrvärme omfattas inte av Villaeffekten. Däremot kan du få bidrag för materialet om du ansluter ett hus utan fjärrvärme till fjärrvärmenätet.",
      },
      {
        q: "Får man Villaeffekten om man gör jobbet själv?",
        a: "Ja, Villaeffekten gäller materialet även om du utför arbetet själv. Du behöver ändå följa byggregler och elsäkerhetskrav.",
      },
      {
        q: "Kan man få både Villaeffekten och rotavdrag?",
        a: "Ja. Villaeffekten ger 30 % av materialkostnaden och rotavdraget 30 % av arbetskostnaden 2026, så de gäller olika delar av samma jobb.",
      },
    ],
  },

  "ladda-elbil-hemma-kostnad": {
    answer: "Att ladda elbilen hemma kostar elpriset gånger bilens förbrukning. Nya elbilar som registrerades 2025 drog i snitt 1,7 kWh per mil i WLTP-provet, visar Trafikverkets siffror. Räknar du med 2 kWh per mil och ett exempelpris på 2 kr per kWh blir det 4 kr per mil. Elsäkerhetsverket avråder från regelbunden laddning i vanligt vägguttag, och en installerad laddbox ger 50 % grönt avdrag på arbete och material 2026.",
    keyFacts: [
      {
        label: "Förbrukning, nya elbilar 2025 (WLTP)",
        value: "17 kWh per 100 km, alltså 1,7 kWh per mil",
      },
      {
        label: "Räkneexempel: 1 200 mil, 2 kWh/mil, 2 kr/kWh",
        value: "2 400 kWh och 4 800 kr per år (4 kr per mil)",
      },
      {
        label: "Vanligt vägguttag",
        value: "Elsäkerhetsverket avråder från regelbunden laddning; måste du ändå, max 8–10 A",
      },
      {
        label: "Laddeffekt",
        value: "1-fas 2,3–3,7 kW, 3-fas 3 × 16 A = 11 kW, 3 × 32 A = 22 kW",
      },
      {
        label: "Grönt avdrag för laddbox 2026",
        value: "50 % av arbete och material, högst 50 000 kr per person och år",
      },
      {
        label: "Bostadsrätt",
        value: "Avdrag bara om laddpunkten är din egen, avtalet tecknas med dig och den följer lägenheten",
      },
    ],
    sections: [
      {
        h2: "Hur mycket el drar en elbil per mil?",
        body: [
          "En ny elbil som registrerades i Sverige 2025 drog i snitt 17 kWh per 100 km enligt WLTP-provet, alltså 1,7 kWh per mil. Siffran kommer från Trafikverkets sammanställning av nya personbilar.",
          "WLTP är ett standardiserat prov. Trafikverket påpekar att provet ligger närmare verklig körning än äldre metoder, men att det fortfarande finns faktorer som det inte tar hänsyn till. Din egen förbrukning kan därför bli högre. Bilens färddator eller laddboxens mätning visar vad just din bil drar.",
        ],
      },
      {
        h2: "Vad kostar det att ladda elbilen hemma per år?",
        body: [
          "Kostnaden är antalet kWh du laddar gånger vad du betalar per kWh, allt inräknat. Exempel: du kör 1 200 mil per år och räknar med 2 kWh per mil, alltså lite mer än WLTP-snittet. Det blir 2 400 kWh per år.",
          "Anta att du betalar 2 kr per kWh för elhandel, nätets överföringsavgift, energiskatt och moms tillsammans. Det är ett antaget exempelpris, inte ett aktuellt pris. Då kostar laddningen 4 800 kr per år, eller 4 kr per mil. Betalar du 1,50 kr per kWh blir det 3 600 kr, och vid 2,50 kr blir det 6 000 kr.",
          "När du laddar kan också spela roll. Med Vattenfall Eldistributions tidstariff 2026 kostar överföringen 76,5 öre per kWh vardagar kl. 6–22 i januari, februari, mars, november och december, och 30,5 öre per kWh övrig tid, inklusive moms. En laddbox som går att styra kan lägga laddningen på de billigare tiderna.",
        ],
      },
      {
        h2: "Kan man ladda elbilen i ett vanligt vägguttag?",
        body: [
          "Det går, men Elsäkerhetsverket avråder från regelbunden laddning i vanliga vägguttag (Schuko) och motorvärmaruttag. De är inte gjorda för hög belastning under lång tid. Över tid kan det bli brandrisk, och risken beror bland annat på laddström, hur ofta du laddar och elanläggningens skick.",
          "Laddning i vanligt uttag sker med mod 2, som inte ger samma säkerhet som en laddbox med mod 3. Gamla eller felaktiga kopplingar i huset kan bli varma vid hög belastning.",
          "Måste du ändå ladda i ett vanligt uttag ger myndigheternas gemensamma vägledning de här råden:",
        ],
        bullets: [
          "Låt ett elinstallationsföretag kontrollera att elanläggningen klarar belastningen.",
          "Begränsa laddströmmen till 8–10 A. Ju lägre ström, desto säkrare.",
          "Använd inga förlängningssladdar, timrar eller grenuttag mellan uttaget och laddkabeln.",
          "Låt inte en tung kontrollbox hänga i kabeln, eftersom det kan ge glapp i uttaget.",
        ],
      },
      {
        h2: "Ska man välja 1-fas eller 3-fas, 11 kW eller 22 kW?",
        body: [
          "En laddbox på 3-fas med 16 A per fas, alltså 11 kW, är det vanliga valet och räcker gott för nattladdning. På 1-fas blir effekten 2,3–3,7 kW, och laddningen tar längre tid.",
          "Räkneexempel: 11 kW i en timme ger 11 kWh, vilket motsvarar ungefär 5 mil vid 2 kWh per mil. Även 3,7 kW i åtta timmar ger cirka 30 kWh, eller runt 15 mil. Den som kör 1 200 mil per år behöver i snitt drygt 3 mil per dag.",
          "22 kW kräver 3 × 32 A, vilket är mer än en huvudsäkring på 16, 20 eller 25 A klarar. Bilens inbyggda laddare styr dessutom hur stor effekt bilen kan ta emot, så en större laddbox laddar inte snabbare om bilen inte klarar det.",
        ],
      },
      {
        h2: "Vad är lastbalansering och behöver man det?",
        body: [
          "Lastbalansering behövs om huvudsäkringen inte räcker när laddboxen och resten av huset drar ström samtidigt. Funktionen fördelar husets tillgängliga effekt mellan laddboxen och övriga apparater, så att laddboxen drar ner laddningen när till exempel värmepump, spis och tvättmaskin går.",
          "Sedan 1 januari 2025 har alla elmätare en anslutning som en lastbalanserare kan använda för att läsa av husets förbrukning i realtid.",
          "Alternativet är ofta en större huvudsäkring, och den kostar mer varje år. Hos Vattenfall Eldistribution kostar 20 A 8 085 kr och 25 A 10 125 kr per år i fast avgift 2026, inklusive moms. Steget upp kostar alltså 2 040 kr per år. Behöver du större säkring ska du kontakta ditt nätbolag.",
        ],
      },
      {
        h2: "Vilket grönt avdrag får man för laddbox 2026, och gäller det i bostadsrätt?",
        body: [
          "Du får 50 % skattereduktion på arbete och material när ett företag installerar laddboxen, högst 50 000 kr per person och år för all grön teknik sammanlagt. Vid fast pris räknas 97 % av priset som arbete och material, så avdraget blir 48,5 % av totalen. Avdraget dras direkt på fakturan.",
          "Laddboxen ska vara väggfast eller en fristående laddstolpe, bara användas av ditt hushåll, vara förberedd för elmätning och ha Typ 2- eller CCS-anslutning enligt standarden EN 62196-2 eller EN 62196-3. Mobila laddare, extra laddkablar och nyinstallation, byte eller utökning av elcentralen ingår inte. För elcentralen hänvisar Skatteverket i stället till reglerna för rotavdrag.",
          "Bor du i bostadsrätt kan du få avdraget, men bara om laddpunkten är kopplad till just din lägenhet och nyttan bara går till den. Avtalet ska tecknas med dig som enskild bostadsrättshavare, och laddpunkten ska följa med lägenheten om du säljer. Gemensamma laddplatser som flera hushåll använder ger inget avdrag. Beställer föreningen installationen och du betalar föreningen är det osäkert om kravet på avtal med dig är uppfyllt. Fråga Skatteverket innan.",
        ],
      },
    ],
    faq: [
      {
        q: "Behöver man en laddbox för att ladda elbil hemma?",
        a: "Enligt myndigheternas gemensamma vägledning från 2025 finns inget krav på laddbox för privat laddning upp till 16 A. Elsäkerhetsverket rekommenderar ändå laddbox och avråder från regelbunden laddning i vanliga vägguttag, eftersom de inte är gjorda för hög belastning under lång tid.",
      },
      {
        q: "Hur lång tid tar det att ladda en elbil hemma?",
        a: "En laddbox på 11 kW tillför i teorin 11 kWh per timme, ungefär 5 mil vid 2 kWh per mil. På 1-fas med 3,7 kW tar samma påfyllning ungefär tre gånger så lång tid. Bilens inbyggda laddare kan begränsa effekten.",
      },
      {
        q: "Kan jag få både grönt avdrag och rotavdrag för samma laddbox?",
        a: "Nej, Skatteverket ger inte grönt avdrag och rotavdrag för samma arbete. Utbyte eller utbyggnad av elcentralen ingår inte i det gröna avdraget, och för det arbetet hänvisar Skatteverket till rotreglerna.",
      },
      {
        q: "Är det billigare att ladda elbilen på natten?",
        a: "Det beror på ditt elavtal och ditt nätbolag. Med Vattenfall Eldistributions tidstariff 2026 kostar överföringen 30,5 öre per kWh utanför höglasttid, mot 76,5 öre vardagar kl. 6–22 i januari–mars, november och december.",
      },
      {
        q: "Får man grönt avdrag för laddbox i bostadsrätt?",
        a: "Ja, om laddpunkten bara används av ditt hushåll, är kopplad till din lägenhet, avtalet tecknas med dig och laddpunkten följer med lägenheten vid försäljning. Gemensamma laddplatser i föreningen ger inget avdrag för den enskilda medlemmen.",
      },
    ],
  },

  "spotpris-och-elomraden": {
    answer: "Spotpriset är elens marknadspris på elbörsen, satt dagen före för varje elområde. Sedan leveransdygnet 1 oktober 2025 sätts spotpriset per kvart i stället för per timme. Sverige har fyra elområden sedan 2011: SE1 Luleå, SE2 Sundsvall, SE3 Stockholm och SE4 Malmö. Södra Sverige får oftare högre pris när ledningarna från norr inte räcker till. Utöver spotpriset betalar du elhandlarens påslag, elnätsavgift, energiskatt (36,0 öre/kWh exklusive moms 2026) och moms.",
    keyFacts: [
      {
        label: "Elområden",
        value: "4 st sedan 2011: SE1 Luleå, SE2 Sundsvall, SE3 Stockholm, SE4 Malmö",
      },
      {
        label: "Spotpriset sätts",
        value: "Per kvart (15 minuter) sedan 1 oktober 2025, tidigare per timme",
      },
      {
        label: "Priset för nästa dygn",
        value: "Fastställs klockan 13.00 dagen före",
      },
      {
        label: "Energiskatt på el 2026",
        value: "36,0 öre/kWh exklusive moms, 45 öre/kWh inklusive moms",
      },
      {
        label: "Energiskatt 2025",
        value: "43,9 öre/kWh exklusive moms",
      },
      {
        label: "Kolla ditt elområde",
        value: "natomraden.se – sök på kommun, nätområde eller nätbolag",
      },
    ],
    sections: [
      {
        h2: "Vad är spotpriset och hur sätts det?",
        body: [
          "Spotpriset är vad elen kostar på elbörsen, och det sätts dagen före leverans för varje elområde. Elhandlare och elproducenter lägger bud, och priset hamnar där utbud och efterfrågan möts, med hänsyn till hur mycket el ledningarna klarar att föra mellan områdena.",
          "Handeln sker i den gemensamma europeiska dagen före-marknaden (SDAC), där Nord Pool är en av börserna. Enligt Nord Pool infördes 15-minuterspriser i alla europeiska budområden på handelsdagen 30 september 2025, för leveransdygnet 1 oktober 2025. Sedan dess får du fyra spotpriser i timmen i stället för ett.",
          "Enligt Energimarknadsinspektionen (Ei) fastställs spotpriset för nästkommande dygn klockan 13.00. Har du ett avtal som följer spotpriset kan du alltså se dagen innan när elen blir dyrast och billigast.",
        ],
      },
      {
        h2: "Varför delades Sverige in i fyra elområden 2011?",
        body: [
          "Sverige delades in i fyra elområden 2011 för att hantera flaskhalsar i transmissionsnätet (stamnätet) på ett sätt som är förenligt med EU:s konkurrensregler. Tidigare begränsade Svenska kraftnät exporten av el, bland annat kalla vinterdagar när nätet inte räckte för att föra el från norr till söder och vidare till grannländerna.",
          "EU-kommissionen krävde att Svenska kraftnät skulle hantera begränsningarna på ett annat sätt, så att kunder i andra länder inte diskriminerades. Lösningen blev elområden, där gränserna dras där de fysiska flaskhalsarna finns. Det var alltså inte EU som ritade områdena, men EU:s krav var skälet till att Sverige bytte metod.",
          "Indelningen kan ändras. Enligt Ei föreslog en EU-gemensam översyn i april 2025 inga ändringar för Sveriges del. Regeringen har därefter gett Svenska kraftnät ett nytt uppdrag om elområdesindelningen, som utökades i maj 2026 och ska redovisas senast den 29 januari 2027.",
        ],
      },
      {
        h2: "Varför är elen ofta dyrare i södra Sverige?",
        body: [
          "Elen blir dyrare i södra Sverige när det behövs mer el där än ledningarna från norr kan föra över. Enligt Svenska kraftnät produceras mest el i norra Sverige och mest används i södra. Så länge det finns plats i ledningarna jämnas priset ut, men när de är fulla uppstår en flaskhals och priset blir högre i området med underskott.",
          "Det märks mest under årets kallaste dagar, när elanvändningen är som högst. Svenska kraftnät pekar också på att kraftverk i södra Sverige har lagts ner samtidigt som vindkraften byggts ut i norr, vilket har ökat prisskillnaderna.",
          "Svenska kraftnät bygger ut stamnätet för att minska skillnaderna. SydVästlänken togs i drift fullt ut 2021 och investeringspaketet NordSyd ska öka överföringen från norr till söder. Ei skriver att det är svårt att förutsäga hur mycket och hur ofta priserna kommer att skilja mellan områdena.",
        ],
      },
      {
        h2: "Vad består elräkningen av utöver spotpriset?",
        body: [
          "Utöver spotpriset består elräkningen av elhandlarens påslag, elnätsavgiften, energiskatt och moms. Elhandeln och elnätet är två olika avtal: elhandlaren väljer du fritt, men elnätsavgiften går till det nätbolag som äger ledningarna där du bor.",
          "Energiskatten tas ut på elnätsfakturan och betalas för varje kWh. Enligt Skatteverket sänktes den 1 januari 2026 från 43,9 till 36,0 öre/kWh. Med moms blir det 45 öre/kWh, enligt Ei. I vissa kommuner i norra Sverige är skatten 9,6 öre/kWh lägre för hushåll.",
        ],
        bullets: [
          "Elhandel: spotpris (eller avtalat pris) plus elhandlarens påslag och moms.",
          "Elnät: avgift till nätbolaget, oftast en fast del efter huvudsäkringens storlek och en rörlig överföringsavgift per kWh.",
          "Energiskatt 2026: 36,0 öre/kWh exklusive moms, 45 öre/kWh inklusive moms.",
          "Moms läggs på både elhandel, elnät och energiskatt.",
          "Räkneexempel SE3 2026: spotpriset var i snitt 77 öre/kWh januari–september 2026 enligt Nord Pool. Med 5 öre i påslag blir elhandeln 82 öre, med moms 1,03 kr. Lägg till energiskatt 45 öre och Ellevios rörliga överföringsavgift 26 öre, båda inklusive moms, så kostar en kilowattimme cirka 1,74 kr. Under dygnets dyraste kvartar är spotpriset ofta det dubbla, och då hamnar totalen över 2,50 kr/kWh. Fasta avgifter för elnät och elhandel tillkommer per månad.",
        ],
      },
      {
        h2: "Kvartspris, månadspris eller fast pris – vad är skillnaden?",
        body: [
          "Skillnaden är hur ofta priset ändras och om du själv kan påverka det. Med kvartspris betalar du spotpriset för varje kvart plus påslag och moms. Flyttar du till exempel elbilsladdning eller uppvärmning till billiga kvartar sjunker kostnaden, men använder du mycket el när priset är högt kan kvartspris bli dyrare än andra avtal.",
          "Med månadspris, det som många kallar rörligt pris, betalar du samma pris för hela månaden. Det sätts i efterhand som ett volymvägt medelvärde av spotpriset plus påslag, och påverkas av hur alla elhandlarens kunder med samma avtal använder el. Du kan inte sänka kostnaden genom att flytta din elanvändning.",
          "Med fast pris betalar du samma pris per kWh hela avtalstiden, oftast 1, 2 eller 3 år. Det är förutsägbart men enligt Ei ofta dyrare över tid, eftersom elhandlaren tar höjd för stigande inköpspriser.",
        ],
        bullets: [
          "Timpris: har till största del ersatts av kvartspris. Dagens timprisavtal ger inte individuell prissättning per kvart.",
          "Mixpris: blandning, ofta månadspris och fast pris.",
          "Anvisat pris: det du får om du inte väljer själv. Ofta dyrare, högst 14 dagars uppsägningstid.",
          "Har du både kvartspris och effektavgift på elnätet behöver du ta hänsyn till båda när du styr elanvändningen.",
        ],
      },
      {
        h2: "Hur tar du reda på vilket elområde du bor i?",
        body: [
          "Det enklaste sättet är att söka på natomraden.se, som Ei hänvisar till. Där kan du söka på kommun, nätområde eller nätbolag och se vilket elområde nätet tillhör.",
          "Elområdet bestäms av var huset är anslutet, inte av vilken elhandlare du har. Stockholmsområdet ligger i SE3, som heter Elområde Stockholm.",
        ],
      },
    ],
    faq: [
      {
        q: "Vilket elområde ligger Stockholm i?",
        a: "Stockholm ligger i elområde SE3, Elområde Stockholm. Vill du kontrollera din egen adress kan du söka på kommun eller nätbolag på natomraden.se.",
      },
      {
        q: "När infördes kvartspris på el?",
        a: "Elbörsen gick över till 15-minuterspriser för leveransdygnet 1 oktober 2025, med handel dagen före, 30 september 2025. Sedan dess sätts spotpriset per kvart i alla europeiska budområden, även i SE1–SE4.",
      },
      {
        q: "Vad kostar en kilowattimme el totalt 2026, med skatt och nätavgift?",
        a: "I elområde SE3 cirka 1,74 kr/kWh i rörlig kostnad vid snittspotpris: spotpriset låg i snitt på 77 öre/kWh januari–september 2026 enligt Nord Pool, plus 5 öre i påslag och moms blir 1,03 kr, plus energiskatt 45 öre och Ellevios rörliga överföringsavgift 26 öre inklusive moms. Med Vattenfall Eldistributions tidstariff är överföringen 76,5 öre/kWh på höglasttid vintertid, så totalen kan bli över 2,20 kr/kWh även vid snittspotpris. Fasta månadsavgifter för elnät och elhandel tillkommer, och i norra Sverige är spotpriset lägre.",
      },
      {
        q: "Hur mycket är energiskatten på el 2026?",
        a: "Energiskatten på el är 36,0 öre/kWh exklusive moms 2026, sänkt från 43,9 öre/kWh den 1 januari 2026. Inklusive moms blir det 45 öre/kWh. I vissa kommuner i norra Sverige är skatten 9,6 öre/kWh lägre.",
      },
      {
        q: "Varför skiljer sig elpriset mellan SE3 och SE4?",
        a: "Elpriset skiljer sig när ledningarna mellan elområdena är fulla. Då blir priset högre i området som har underskott på el, oftast längre söderut, och lägre där det finns överskott.",
      },
      {
        q: "Kommer elområdena att ändras?",
        a: "Inget beslut finns. En EU-gemensam översyn föreslog 2025 oförändrad indelning för Sverige, men Svenska kraftnät har ett utökat regeringsuppdrag om elområdena som ska redovisas senast den 29 januari 2027.",
      },
    ],
  },

  "luft-vatten-eller-bergvarme": {
    answer: "Bergvärme passar bäst om huset har vattenburen värme, ett stort värmebehov och du får borra på tomten. Bergvärmen påverkas inte av utetemperaturen och har högre årsvärmefaktor, SCOP 4,0–5,5, än luft-vatten med 3,0–4,5. En luft-vattenvärmepump kostar ofta mindre, cirka 100 000–160 000 kr mot 120 000–250 000 kr för bergvärme (2023 års nivå), men tappar effekt i sträng kyla. Båda kan ge ROT och Villaeffekten 2026.",
    keyFacts: [
      {
        label: "Årsvärmefaktor (SCOP)",
        value: "Bergvärme 4,0–5,5, luft-vatten 3,0–4,5, frånluft 2,5–4,0",
      },
      {
        label: "Vanlig kostnad för villa (2023)",
        value: "Bergvärme 120 000–250 000 kr, luft-vatten 100 000–160 000 kr",
      },
      {
        label: "Värme ur borrhål",
        value: "Cirka 145 kWh per meter borrhål och år",
      },
      {
        label: "ROT 2026 vid fast pris",
        value: "30 % av arbetet, där arbetet räknas som 35 % (berg) eller 30 % (luft) av totalpriset",
      },
      {
        label: "Villaeffekten 2026",
        value: "30 % av materialet, max 60 000 kr – berg, luft-vatten och frånluft, inte luft-luft",
      },
      {
        label: "Krav för bergvärme",
        value: "Anmälan till kommunen innan du borrar",
      },
    ],
    sections: [
      {
        h2: "Vad är skillnaden mellan bergvärme och luft-vattenvärmepump?",
        body: [
          "Skillnaden är var värmen hämtas. En bergvärmepump tar värme ur ett borrhål i berget, där temperaturen är ungefär densamma året om. En luft-vattenvärmepump tar värmen ur uteluften via en utedel med fläkt.",
          "Båda lämnar värmen till husets vattenburna system, alltså radiatorer eller golvvärme, och båda kan värma tappvarmvattnet. Har huset bara direktverkande el måste du först installera rör och radiatorer innan någon av dem är aktuell.",
          "Energimyndigheten beskriver bergvärme som ett alternativ för större hus med många boende, och luft-vatten som ett alternativ för både mindre och större hus i södra Sverige. Enligt energi- och klimatrådgivningen är bergvärme lönsamt för hus som behöver 15 000–25 000 kWh värme och varmvatten per år eller mer.",
        ],
      },
      {
        h2: "Varför har bergvärme högre årsvärmefaktor än luft-vatten i kallt klimat?",
        body: [
          "Bergvärmen får högre årsvärmefaktor för att berget håller jämn temperatur, medan uteluften är som kallast just när huset behöver mest värme. Årsvärmefaktorn, SCOP, är ett säsongsmedelvärde: hur många kWh värme pumpen ger per kWh el över ett helt år.",
          "Energimyndighetens värmepumpsguide från 2025 anger SCOP 4,0–5,5 för bergvärme och 3,0–4,5 för luft-vatten. SCOP mäts för tre klimatzoner i Europa och Sverige hör till zonen för kallt klimat. Jämför därför alltid värdet för kallt klimat på energimärkningen.",
          "Nyare luft-vattenvärmepumpar ger värme ner till −20 eller −30 °C, men då behövs extra energi, oftast från en elpatron. Märkningens SCOP är ett standardiserat värde. I verklig drift brukar en bergvärmepump ge 3–4 gånger så mycket värme som den använder i el, enligt energi- och klimatrådgivningen.",
        ],
      },
      {
        h2: "Vad kostar bergvärme och luft-vatten att köpa och att driva?",
        body: [
          "Enligt energi- och klimatrådgivningen kostar bergvärme för en villa vanligen 120 000–250 000 kr och en luft-vattenvärmepump 100 000–160 000 kr. Siffrorna gäller 2023. Intervallen överlappar, så det billigaste alternativet för just ditt hus syns först när du har flera offerter.",
          "Driftkostnaden styrs av hur mycket el pumpen drar, alltså av årsvärmefaktorn. Förenklat räkneexempel: huset behöver 20 000 kWh värme per år. Med SCOP 3 köper du cirka 6 700 kWh el, med SCOP 4,5 cirka 4 400 kWh. Skillnaden, cirka 2 200 kWh per år, gånger ditt elpris är vad den effektivare pumpen sparar.",
          "Storleken påverkar också. En tumregel är att pumpen ska täcka cirka 95 % av husets årliga energibehov och att resten tas av spetsvärme, oftast en elpatron. En för liten pump kräver mycket spetsvärme till hög driftkostnad, en för stor blir en onödig investering.",
        ],
      },
      {
        h2: "Vad krävs för att installera bergvärme eller luft-vatten?",
        body: [
          "För bergvärme krävs en anmälan till kommunen innan du borrar. En del kommuner kräver tillstånd, och i till exempel vattenskyddsområden kan bergvärme vara helt förbjudet. Hör därför med kommunen innan du skriver avtal.",
          "Luft-vatten kräver ingen borrning, men utedelen har en fläkt som hörs. Placera den där den inte stör grannar eller din egen nattsömn, och led bort smältvattnet så att det inte bildas is. Energimärkningen visar pumpens ljudeffektnivå.",
        ],
        bullets: [
          "Borrhål: minst 20 meter mellan borrhål, 10 meter till tomtgränsen och 4 meter till huset, enligt energi- och klimatrådgivningen.",
          "Grannens borrhål: Sveriges geologiska undersökning (SGU) har en databas över energibrunnar där du kan se om ditt hål hamnar nära ett annat.",
          "Luft-vatten: rör och radiatorer ska klara 55 grader, och gör pumpen tappvarmvatten ska den klara minst 60 grader för att motverka legionella.",
          "El: installationen ska göras av ett registrerat elföretag, och du kan behöva en större huvudsäkring.",
        ],
      },
      {
        h2: "Hur mycket ger ROT och Villaeffekten på en värmepump 2026?",
        body: [
          "ROT-avdraget 2026 är 30 % av arbetskostnaden. Vid totalentreprenad till fast pris räknas arbetet enligt Skatteverkets schablon: 35 % av totalpriset för vätska-vattenvärmepump, till exempel bergvärme, och 30 % för luftvärmepumpar som luft-vatten, luft-luft och frånluft. ROT blir då cirka 10,5 % respektive 9 % av totalpriset, inte 30 %.",
          "Villaeffekten, bidraget för energieffektivisering i småhus, ger 30 % av materialkostnaden, högst 60 000 kr per hus. Det gäller bergvärme, luft-vatten och frånluft men inte luft-luft. Huset ska ha värdeår före 1990 och inte vara anslutet till fjärrvärme, och du ska äga och bo i det. Bidrag under 10 000 kr beviljas inte.",
          "Räkneexempel: bergvärme för 200 000 kr till fast pris. Arbetet räknas som 70 000 kr och ROT blir 21 000 kr. Anger fakturan 130 000 kr i material blir Villaeffekten 39 000 kr.",
          "Luft-vatten för 130 000 kr ger på samma sätt 11 700 kr i ROT och, med 91 000 kr i material, 27 300 kr i bidrag. Bidraget räknas på materialet som specificeras på fakturan, inte på schablonen.",
        ],
      },
      {
        h2: "När är frånluftsvärmepump eller luft-luft ett bättre val?",
        body: [
          "En frånluftsvärmepump passar om huset redan har mekanisk frånluftsventilation. Den tar värme ur inomhusluften innan den lämnar huset, och den luften har jämn temperatur året om. Men luftmängden är begränsad och räcker inte alltid till hela värme- och varmvattenbehovet. SCOP ligger på 2,5–4,0 enligt Energimyndighetens guide.",
          "En luft-luftvärmepump är enligt Energimyndigheten ett av få enkla alternativ om huset har direktverkande el. Den värmer rumsluften men inte tappvarmvattnet, fungerar sämre i norra Sverige och gör mest nytta med inomhusdelen centralt placerad. Frånluft omfattas av Villaeffekten, luft-luft gör det inte.",
        ],
      },
    ],
    faq: [
      {
        q: "Behöver man tillstånd för bergvärme?",
        a: "Bergvärme kräver alltid en anmälan till kommunen innan du borrar. En del kommuner kräver tillstånd, och i till exempel vattenskyddsområden kan bergvärme vara helt förbjudet.",
      },
      {
        q: "Fungerar en luft-vattenvärmepump när det är riktigt kallt?",
        a: "Ja, nyare luft-vattenvärmepumpar ger värme ner till −20 eller −30 °C, men då behöver de hjälp av en elpatron. Uteluftvärmepumpar lämpar sig bäst i södra och mellersta Sverige, eftersom de blir mindre effektiva när det är riktigt kallt.",
      },
      {
        q: "Hur länge håller en värmepump?",
        a: "Energimyndighetens värmepumpsguide anger ingen fast livslängd utan betonar skötseln: service en gång om året eller vartannat år, helst före uppvärmningssäsongen. Går pumpen sönder tar spetsvärmen över, så huset blir varmt men elräkningen betydligt högre.",
      },
      {
        q: "Får man Villaeffekten för en luft-luftvärmepump?",
        a: "Nej. Villaeffekten gäller styrbara frånlufts-, luft-vatten-, berg-, sjö- och jordvärmepumpar men inte luft-luftvärmepumpar. Luft-luft ger däremot rotavdrag på arbetet.",
      },
      {
        q: "Hur stort blir rotavdraget på bergvärme 2026?",
        a: "Rotavdraget 2026 är 30 % av arbetskostnaden. Vid fast pris räknas arbetet för bergvärme som 35 % av totalpriset, så avdraget blir cirka 10,5 % av totalen, till exempel 21 000 kr på en installation för 200 000 kr.",
      },
    ],
  },

  "aterbetalningstid-solceller": {
    answer: "Återbetalningstiden för solceller blir cirka 8,5–19 år 2026 i vårt räkneexempel för 7 kWp i Stockholm (SE3), beroende på vad anläggningen kostar. Du räknar ut den som nettopriset efter grönt avdrag delat med årlig nytta: egenanvänd el gånger hela elpriset plus såld el gånger spotpriset. Exemplet ger cirka 5 900 kr per år. Högre egenanvändning, elområde SE4 och, med batteri, stödtjänster kortar tiden. Att skattereduktionen på 60 öre/kWh för såld el slopades 2026 förlängde den.",
    keyFacts: [
      {
        label: "Räkneexempel 2026: 7 kWp i Stockholm (SE3)",
        value: "Cirka 5 900 kr per år: 8,5 år vid 50 000 kr och 19 år vid 110 000 kr netto",
      },
      {
        label: "Värde per kWh 2026 (SE3, Ellevios nät)",
        value: "Egenanvänd cirka 1,40 kr, såld cirka 55 öre",
      },
      {
        label: "Grönt avdrag 2026 vid fast pris",
        value: "14,55 % för solceller och 48,5 % för batteri, högst 50 000 kr per person och år",
      },
      {
        label: "Skattereduktion 60 öre/kWh för såld el",
        value: "Slopad för el som matas in från 1 januari 2026",
      },
      {
        label: "Spotpris vägt efter solproduktion, okt 2025–sep 2026",
        value: "Cirka 55 öre/kWh i SE3 och 64 öre/kWh i SE4",
      },
      {
        label: "Energimyndighetens solelkalkyl, förifyllda värden (okt 2026)",
        value: "Cirka 23 år för en typisk villa, med 2 % kalkylränta",
      },
    ],
    sections: [
      {
        h2: "Hur räknar man ut återbetalningstiden steg för steg?",
        body: [
          "Du räknar ut återbetalningstiden genom att dela nettopriset med den årliga nyttan, alltså värdet av el du slipper köpa plus ersättningen för el du säljer. Det ger en enkel återbetalningstid i år, utan ränta och reparationer. Gör så här:",
        ],
        bullets: [
          "Nettopris: totalpriset minus grönt avdrag. Avdraget är 15 % av kostnaden för arbete och material för solceller och 50 % för batteri. Vid fast pris räknas 97 % av totalpriset som arbete och material, så avdraget blir 14,55 % respektive 48,5 % av totalpriset. Taket är 50 000 kr per person och år för all grön teknik.",
          "Årsproduktion: effekten i kWp, kilowatt toppeffekt, gånger antalet kWh per kWp och år. Energimyndigheten anger 800–1 100 kWh per kW och år som normalt för ett fast system utan skuggning.",
          "Egenanvändning: den del av solelen du använder själv i samma stund som den produceras. Energimyndighetens solelkalkyl utgår från 40 % för en typisk villa. Resten matas ut på nätet och säljs.",
          "Värde per kWh: egenanvänd el ersätter spotpris, elhandlarens påslag, energiskatt, rörlig nätavgift och moms. Såld el ger ungefär spotpriset, alltså elbörsens pris, plus några öre i nätnytta från nätbolaget.",
          "Återbetalningstid = nettopris ÷ (egenanvända kWh × köppris + sålda kWh × säljpris).",
        ],
      },
      {
        h2: "Vad är en kWh solel värd 2026?",
        body: [
          "En egenanvänd kWh är värd cirka 1,40 kr och en såld kWh cirka 55 öre i vårt exempel för Stockholm 2026, alltså ungefär 2,5 gånger mer. Därför betyder egenanvändningen så mycket.",
          "Spotpriset 55 öre/kWh är samma nivå som Energimyndigheten antar för såld el i sin solelkalkyl. Det motsvarar också vad solelen var värd i SE3 under oktober 2025–september 2026: vägt efter när solceller producerar var spotpriset cirka 55 öre/kWh, mot 73 öre i snitt för alla timmar. Det är vår beräkning med en produktionsprofil från PVGIS, EU:s beräkningsverktyg för solel.",
          "Skattereduktionen på 60 öre/kWh gäller inte el som matas in från 1 januari 2026. Ersättningen för såld el är inkomst av kapital, men 40 000 kr per år och privatbostad dras av som schablon.",
        ],
        bullets: [
          "Spotpris: 55 öre/kWh, cirka 69 öre med 25 % moms.",
          "Energiskatt: 36,0 öre/kWh 2026, 45 öre med moms.",
          "Rörlig överföringsavgift hos Ellevio från 1 juni 2026: 20,8 öre/kWh, 26,0 öre med moms. Andra nätbolag har andra avgifter.",
          "Egenanvänd kWh: 69 + 45 + 26 öre, alltså cirka 1,40 kr, plus eventuellt påslag från elhandlaren.",
          "Såld kWh: spotpriset, cirka 55 öre, utan moms om du säljer varor och tjänster för högst 120 000 kr per år. Nätnyttan, vanligen några öre per kWh, räknar vi inte med.",
        ],
      },
      {
        h2: "Hur mycket påverkar egenanvändningen återbetalningstiden?",
        body: [
          "Tio procentenheter mer egenanvändning ger cirka 600 kr mer per år för 7 kWp, eftersom 700 kWh då ersätter köpt el för 1,40 kr i stället för att säljas för 55 öre. Det kan flytta återbetalningstiden flera år.",
          "Räkneexemplets antaganden: 7 kWp i Stockholm, till exempel 14 paneler på 500 W, som ger 7 000 kWh per år. Det är 1 000 kWh per kWp, i nivå med vad PVGIS ger för ett skuggfritt tak i söderläge. Nettopriset är antingen 50 000 kr, i nivå med Optimera Energis riktpris för en typisk villa med 14 paneler, eller 110 000 kr, som motsvarar Energimyndighetens medelpris för 2024 på 18 400 kr per kW före avdrag.",
        ],
        bullets: [
          "20 % egenanvändning: cirka 5 000 kr per år. Knappt 10 år vid 50 000 kr och cirka 22 år vid 110 000 kr.",
          "35 % egenanvändning: cirka 5 900 kr per år. Cirka 8,5 år respektive 19 år.",
          "50 % egenanvändning: cirka 6 800 kr per år. Drygt 7 år respektive 16 år.",
          "Ju mer el du använder dagtid, desto högre egenanvändning. Disk, tvätt och elbilsladdning när solen lyser höjer den, liksom ett batteri. En anläggning som är stor jämfört med din elanvändning dagtid sänker den.",
        ],
      },
      {
        h2: "Hur skiljer sig återbetalningstiden mellan SE3 och SE4?",
        body: [
          "Samma anläggning betalar sig cirka 1,5 år snabbare i Malmö (SE4) än i Stockholm (SE3) i vårt exempel: knappt 7 år mot 8,5 år vid 50 000 kr. Två saker skiljer: spotpriset och hur mycket solen ger.",
          "Under oktober 2025–september 2026 var spotpriset i snitt 43 öre/kWh i SE1, 44 öre i SE2, 73 öre i SE3 och 90 öre i SE4, enligt Nord Pool. Vägt efter när solceller producerar var skillnaden mellan SE3 och SE4 ungefär hälften så stor, cirka 55 mot 64 öre/kWh, enligt vår beräkning. Elen är nämligen ofta billigare när solen lyser än på kvällen.",
          "PVGIS ger cirka 10 % högre årsproduktion i Malmö än i Stockholm för samma tak: cirka 1 080 mot 980 kWh per kWp, med 35 graders lutning mot söder.",
        ],
        bullets: [
          "Stockholm (SE3): 7 000 kWh, 35 % egenanvändning och 55 öre ger cirka 5 900 kr per år. Cirka 8,5 år vid 50 000 kr och 19 år vid 110 000 kr.",
          "Malmö (SE4): 7 700 kWh, 35 % egenanvändning och 64 öre ger cirka 7 300 kr per år, och en egenanvänd kWh är värd cirka 1,51 kr. Knappt 7 år respektive cirka 15 år.",
          "Vi räknar med Ellevios överföringsavgift i båda fallen, så att bara elområdet skiljer. Kontrollera ditt eget nätbolags avgift. I SE1 och SE2 är varje kWh solel mindre värd, eftersom spotpriset har varit lägre där.",
        ],
      },
      {
        h2: "Blir återbetalningstiden kortare med batteri?",
        body: [
          "Ja. Vår bedömning är att ett batteri till befintliga solceller betalar sig på ungefär 3–7 år, och sol och batteri tillsammans på 4–7 år, mot 8,5 år för solcellerna ensamma i vårt exempel. Ett installerat 10 kWh-batteri kostar 70 000–110 000 kr hos oss före grönt avdrag på 48,5 %.",
          "Batteriet tjänar pengar på två sätt. Det flyttar solel till kvällen: i stället för att säljas för cirka 43 öre mitt på dagen ersätter varje kWh köpt el för cirka 1,94 kr på kvällen, med moms, energiskatt och nätavgift. Det bygger på att spotpriset i SE3 april–september 2026 i snitt var 43 öre/kWh klockan 10–15 och 98 öre klockan 17–21, exklusive moms, enligt vår beräkning. Och det prisstyr: det laddar när elen är billig och används när den är dyr, vilket ger mest på vintern när solen ger lite.",
          "Stödtjänster innebär att Svenska kraftnät köper effekt i förväg för att hålla elnätet i balans. Villaägare säljer oftast stödtjänsten FCR-D via en aggregator, men ersättningen har sjunkit: Mölndal Energi betalade i snitt 52 kr per kW och månad 2025, cirka 33 kr januari–juni 2026 och bara 17 kr i juni 2026, exklusive moms. Under de timmar batteriet är sålt kan det inte prisstyra, så för de flesta ger prisstyrning och egen solel mer.",
        ],
        bullets: [
          "Kortast tid: elområde SE4, hög förbrukning, mycket solöverskott och ett nätbolag med effektavgift.",
          "Längre tid: SE1 och SE2, där elpriset svänger mindre, låg förbrukning och ett för stort batteri.",
          "Batteri utan solceller: ungefär 5–9 år, eftersom det då inte ger något grönt avdrag.",
          "De flesta batterier har 10 års garanti, enligt Energimyndigheten. Jämför återbetalningstiden med den.",
        ],
      },
      {
        h2: "Varför ger olika kalkyler så olika återbetalningstid?",
        body: [
          "Kalkylerna skiljer sig mest i pris per kW, produktion, elpris och ränta. Energimyndighetens solelkalkyl ger med sina förifyllda värden för en typisk villa cirka 23 år, betydligt längre än vårt exempel.",
          "Den utgår bland annat från medelpriset 2024 på 18 400 kr per kW före avdrag och 900 kWh per kW och år, som är medelproduktionen för anläggningar i elcertifikatsystemet. Den räknar också med kalkylränta, alltså vad pengarna kunde ha gett med en annan placering eller vad ett lån kostar. Förifyllt är 2 %, och Energimyndigheten anger 1–4 % som rimligt för en privatperson.",
          "Lägger du in vårt exempel med 50 000 kr netto i solelkalkylen blir återbetalningstiden cirka 10 år med 2 % kalkylränta, mot 8,5 år i den enkla kalkylen. Tänk också på garantierna: Energimyndigheten anger cirka 15 års produktionsgaranti för solceller men 5 år för de flesta växelriktare, så ta höjd för en reparation eller ett byte.",
        ],
        bullets: [
          "Längre tid: högre pris per kW, skugga eller sämre väderstreck, låg egenanvändning, lägre elpris, ränta och reparationer.",
          "Kortare tid: lägre pris, hög egenanvändning, högre elpris, elområde SE4 och ett batteri som prisstyr.",
          "Be alltid om antagandena bakom en kalkyl: pris efter avdrag, kWh per kWp, egenanvändning och elpris.",
        ],
      },
    ],
    faq: [
      {
        q: "Hur påverkade slopade 60-öringen återbetalningstiden för solceller?",
        a: "Utan 60 öre/kWh blev återbetalningstiden knappt 3 år längre i vårt grundexempel. De 4 550 kWh som säljs gav tidigare cirka 2 700 kr per år i skattereduktion, om hushållet köpte minst lika mycket el från nätet. Då betalades 50 000 kr på knappt 6 år i stället för 8,5. Underlaget var högst 30 000 kWh per år, och skattereduktionen gäller inte el som matas in från 1 januari 2026.",
      },
      {
        q: "Räknar man med grönt avdrag i återbetalningstiden?",
        a: "Ja. Räkna på nettopriset efter avdraget, eftersom företaget drar av det direkt på fakturan. För solceller är avdraget 15 % av arbete och material, vid fast pris 14,55 % av totalpriset, och för batteri 48,5 %. Taket är 50 000 kr per person och år, och du måste ha betalat tillräckligt med skatt för att få hela avdraget.",
      },
      {
        q: "Ska man räkna med att elpriset stiger?",
        a: "Räkna hellre med flera elpriser än med en stadig ökning. Spotpriset i SE3 var i snitt 41 öre/kWh 2024, 51 öre 2025 och 77 öre januari–september 2026, enligt Nord Pool. Energimyndighetens scenarier pekar på omkring 50–60 öre/kWh i snitt 2030–2060. Högre elpris kortar återbetalningstiden och lägre elpris förlänger den.",
      },
      {
        q: "Vad räknar Energimyndighetens solelkalkyl med?",
        a: "Förifyllt för en typisk villa: 18 400 kr per kW före avdrag, 900 kWh per kW och år, 40 % egenanvändning, 2 kr/kWh för köpt el, 55 öre för såld el, 5 öre i nätnytta, 2 % kalkylränta och 30 års ekonomisk livslängd. Det ger cirka 23 år. Byt till dina egna värden, särskilt pris och produktion, så ändras resultatet mycket.",
      },
      {
        q: "Hur gör man en kalkyl för solceller med batteri?",
        a: "Lägg ihop nettopriserna och den årliga nyttan av båda. Batteriets nytta är skillnaden mellan kvällens köppris och dagens säljpris för den el det flyttar, plus det prisstyrningen ger och eventuell effektavgift du slipper. Vår bedömning är att sol och batteri tillsammans betalar sig på ungefär 4–7 år.",
      },
    ],
  },

  "gront-avdrag-2026": {
    answer: "Grönt avdrag 2026 är 15 % av kostnaden för arbete och material när ett företag installerar solceller, och 50 % för batteri som lagrar egenproducerad el och för laddbox till elbil. Vid fast pris blir det 14,55 % respektive 48,5 % av totalpriset. Avdraget är högst 50 000 kr per person och år för all grön teknik och dras direkt på fakturan. Budgetpropositionen för 2027 ändrar inte procentsatserna eller taket.",
    keyFacts: [
      {
        label: "Solceller 2026",
        value: "15 % av arbete och material, sänkt från 20 % den 1 juli 2025",
      },
      {
        label: "Batteri och laddbox 2026",
        value: "50 % av arbete och material",
      },
      {
        label: "Vid fast pris 2026",
        value: "14,55 % av totalpriset för solceller, 48,5 % för batteri och laddbox",
      },
      {
        label: "Tak för grönt avdrag 2026",
        value: "50 000 kr per person och år för all grön teknik tillsammans",
      },
      {
        label: "Värmepump 2026",
        value: "Inget grönt avdrag – rotavdrag med 30 % av arbetskostnaden",
      },
      {
        label: "Grönt avdrag 2027",
        value: "Samma procentsatser och tak i budgetpropositionen för 2027; skärpt kontroll från 1 januari 2027",
      },
    ],
    sections: [
      {
        h2: "Hur mycket är grönt avdrag 2026?",
        body: [
          "Grönt avdrag 2026 är 15 % av kostnaden för arbete och material för solceller och 50 % för batteri och laddbox. Det formella namnet är skattereduktion för installation av grön teknik, och den har funnits sedan 1 januari 2021. Avdraget för solceller sänktes från 20 till 15 % den 1 juli 2025, efter beslut i riksdagen.",
          "Bara arbete och material ger avdrag. Har du och företaget kommit överens om ett fast pris för hela installationen, så kallad totalentreprenad, får arbete och material enligt Skatteverket räknas som 97 % av totalpriset. Avdraget blir då 14,55 % av totalpriset för solceller och 48,5 % för batteri och laddbox.",
          "Taket är 50 000 kr per person och år, och det är gemensamt för solceller, batteri och laddbox. Installerar du solceller och batteri vid samma tillfälle räknas växelriktaren till solcellsinstallationen, enligt Skatteverket. Solcellerna och batteriet bör redovisas var för sig på fakturan.",
          "Räkneexempel med påhittade priser: solceller för 120 000 kr och ett batteri för 100 000 kr, båda till fast pris. Avdraget blir 17 460 kr för solcellerna och 48 500 kr för batteriet, totalt 65 960 kr. Äger du huset ensam stannar avdraget vid 50 000 kr. Äger ni huset tillsammans, båda betalar och ni delar lika blir det 32 980 kr var. Exemplet förutsätter att ingen av er har använt grönt avdrag för något annat samma år och att ni har betalat tillräckligt med skatt.",
        ],
      },
      {
        h2: "Vilka villkor gäller för grönt avdrag?",
        body: [
          "Du får grönt avdrag om du äger bostaden när arbetet görs, installationen hör till ditt eller din förälders hushåll och ett företag gör jobbet. Bostaden kan vara ett småhus, en ägarlägenhet, en bostadsrätt som du har eller ett hus under byggnad som ska bli småhus eller ägarlägenhet. Även ett fritidshus som du äger räknas.",
          "Bor du i bostadsrätt ska installationen vara kopplad till din lägenhet och bara komma den till nytta, men den behöver inte sitta i eller på lägenheten. Avtalet ska tecknas med dig, och installationen ska följa med lägenheten om du säljer. En gemensam anläggning som flera hushåll använder, till exempel solceller som förser hela huset, ger inget grönt avdrag. Avdraget ges bara till privatpersoner, inte till föreningen.",
          "Dessutom gäller det här:",
        ],
        bullets: [
          "Företaget ska vara godkänt för F-skatt när ni gör avtalet eller när du betalar. Det kan du kontrollera i Skatteverkets tjänst Hämta företagsinformation.",
          "Köper du bara material får du inget avdrag. Har du eget material får du avdrag bara för arbetet.",
          "Du ska betala elektroniskt, till exempel med kort, Swish eller via banken. Kontant betalning ger inget avdrag.",
          "Bostaden ska vara ansluten till elnätet. Hyrd eller uthyrd bostad och ditt barns bostad ger inget avdrag, och inte heller en installation som också förser till exempel ett uthyrt hus med el.",
          "Du ska ha fyllt 18 år senast vid årets slut och vara skattskyldig i Sverige.",
          "Får du rotavdrag, försäkringsersättning eller bidrag från stat, kommun eller region för installationen ger den inget grönt avdrag.",
        ],
      },
      {
        h2: "Vad ingår i grönt avdrag för solceller, batteri och laddbox?",
        body: [
          "Grönt avdrag gäller själva installationen och det material som behövs för den, men inte kostnader runt omkring som resor, frakt, maskiner, projektering och administration. Den delen betalar du fullt ut. Det här står i Skatteverkets lista över godkända arbeten:",
        ],
        bullets: [
          "Solceller: avdraget gäller solcellerna och material som behövs, till exempel stativ, kablage och växelriktare. Anslutningsavgiften till elnätet, byte eller uppgradering av elcentralen, ombyggnad av taket och återställningsarbete ingår inte. Reparation och nedmontering ger inget grönt avdrag men kan ge rotavdrag.",
          "Batteri: batteriet ska vara kopplat till en nätansluten anläggning för egen förnybar el, till exempel solceller, och lagra egenproducerad el. Solcellerna ska redan finnas eller installeras samtidigt. Ett batteri utan egen elproduktion ger inget avdrag, och inte heller reparation och underhåll.",
          "Stödtjänster: sedan 4 juli 2024 godtar Skatteverket att batteriet delvis används för stödtjänster till elnätet eller för elprisarbitrage, alltså att lagra el när den är billig och använda den när den är dyr. Villkoret är att batteriet också lagrar din egen el.",
          "Laddbox: avdraget gäller en väggfast laddbox eller en fristående laddstolpe som bara ditt hushåll använder. Den ska vara förberedd för elmätning och debitering av elkostnad och ha uttag eller kontaktdon av typ 2 eller typ Combo enligt standarderna EN 62196-2 och EN 62196-3.",
          "Det som normalt ger avdrag för laddboxen är själva laddningspunkten, fästet, kabeldragningen till elcentralen och laddkabeln. Nyinstallation, byte eller utökning av elcentralen ingår inte, och inte heller mobila laddare eller extra laddkablar. Arbetet med elcentralen kan i stället ge rotavdrag.",
        ],
      },
      {
        h2: "Hur fungerar grönt avdrag hos Skatteverket?",
        body: [
          "Företaget drar av grönt avdrag direkt på fakturan och begär sedan pengarna från Skatteverket, så du behöver inte ansöka själv. Grönt avdrag är en skattereduktion, alltså en minskning av din skatt, som du får i förskott som avdrag på fakturan. Systemet liknar rot- och rutavdraget men är en egen skattereduktion med eget tak.",
          "Företaget får begära utbetalning först när installationen är klar och slutbetald, och begäran ska ha kommit in till Skatteverket senast den 31 januari året efter att du betalade. När Skatteverket har beslutat får du ett meddelande om preliminär skattereduktion. Kontrollera att företaget, betalningsdagen, beloppet och fastighetsbeteckningen stämmer. Vill du veta om begäran har skickats in frågar du företaget, eftersom Skatteverket inte får lämna ut det.",
          "Avdraget syns i deklarationen året efter. Har du betalat för lite skatt för att rymma avdraget får du betala tillbaka skillnaden. Skatteverkets exempel: blir din slutliga skatt 35 000 kr och företaget har fått 50 000 kr för din installation, betalar du tillbaka 15 000 kr. Med Skatteverkets tjänst Räkna ut skatt kan du uppskatta utrymmet i förväg, särskilt om du också använder rot- eller rutavdrag samma år.",
          "Det är året du slutbetalar som avgör vilket år avdraget räknas till. Betalar du en del i förskott ett år och slutbetalar nästa år räknas båda betalningarna till det andra året. Hur mycket du har kvar av årets tak kan du få veta genom ett intyg från Skatteverket.",
        ],
      },
      {
        h2: "Får man grönt avdrag för värmepump, och kan det kombineras med rotavdrag?",
        body: [
          "Nej, en värmepump ger inte grönt avdrag, men installationen kan ge rotavdrag med 30 % av arbetskostnaden 2026. Grönt avdrag gäller bara solceller, batterier och laddningspunkter, medan Skatteverket räknar installation av värmepump som rotarbete.",
          "Vid fast pris kan arbetet enligt Skatteverkets schablon räknas som 35 % av totalpriset för bergvärme och andra vätska-vattenvärmepumpar och 30 % för luftvärmepumpar, till exempel luft-vatten, luft-luft och frånluft. Rotavdraget blir då cirka 10,5 % respektive 9 % av totalpriset.",
          "Rot- och rutavdrag har ett eget tak på upp till 75 000 kr per person och år, skilt från taket för grönt avdrag. Du kan alltså få båda samma år för olika arbeten, om du har betalat tillräckligt med skatt. Men grönt avdrag och rotavdrag kan aldrig ges för samma arbete.",
          "Skatteverkets exempel: lägger du om taket och installerar sedan solceller kan du få rotavdrag för takomläggningen och grönt avdrag för solcellerna. På samma sätt kan arbete med elcentralen inför en laddbox ge rotavdrag, medan laddboxen ger grönt avdrag.",
        ],
      },
      {
        h2: "Vad gäller för grönt avdrag 2027?",
        body: [
          "Grönt avdrag 2027 ser ut att bli detsamma som 2026: 15 % för solceller och 50 % för batteri och laddbox, högst 50 000 kr per person och år. Budgetpropositionen för 2027, som övergångsregeringen lade fram den 12 november 2026, innehåller inga förslag som ändrar avdraget. Regeringen räknar med att skattereduktionen för grön teknik minskar statens inkomster med cirka 3,8 miljarder kronor 2027.",
          "Budgeten är en övergångsbudget, eftersom ingen ny regering har tillträtt efter valet. Den utgår från den budget riksdagen beslutade för 2026 och följer särskilda principer för en övergångsregering. En ny regering kan lägga fram ändringar senare, men regeringen har i dag inga förslag om grönt avdrag.",
          "Det som ändras från 1 januari 2027 är kontrollen. Riksdagen sa den 11 november 2026 ja till regeringens förslag om effektivare kontroll av rot, rut och grön teknik (proposition 2025/26:282). Företaget ska då lämna uppgifterna i begäran om utbetalning på heder och samvete och ange om underentreprenörer eller bemanningsföretag har anlitats. Skatteverket får också möjlighet till efterbeskattning i vissa fall. Procentsatserna och taket påverkas inte.",
          "Avdraget räknas till det år du slutbetalar och mot det årets tak. Slutbetalar du en installation i januari 2027 räknas den alltså mot 2027 års tak på 50 000 kr.",
        ],
      },
    ],
    faq: [
      {
        q: "Är grönt avdrag per person eller per hushåll?",
        a: "Per person. Taket är 50 000 kr per person och år för all grön teknik tillsammans. Äger ni bostaden tillsammans och båda betalar kan ni dela avdraget, och då har var och en sitt eget tak. Båda behöver ha betalat tillräckligt med skatt, och det bör stå på fakturan hur mycket var och en ska få.",
      },
      {
        q: "Är grönt avdrag samma som rotavdrag?",
        a: "Nej. Grönt avdrag är en egen skattereduktion med eget tak, även om den fungerar på samma sätt med avdrag direkt på fakturan. Grönt avdrag gäller arbete och material, rotavdraget bara arbetskostnaden. Samma arbete kan inte ge båda.",
      },
      {
        q: "Vad händer om min skatt inte räcker till grönt avdrag?",
        a: "Då får du betala tillbaka det du fått för mycket när den slutliga skatten räknas ut, eftersom avdraget inte kan bli större än din slutliga skatt. Är ni gifta eller sambor med gemensamt hushåll kan ni omfördela avdraget till den som har skatt kvar att räkna av mot, om den personen också uppfyller villkoren.",
      },
      {
        q: "Får man grönt avdrag för växelriktaren?",
        a: "Ja, växelriktaren räknas som material som behövs för solcellsinstallationen. Installerar du solceller och batteri vid samma tillfälle räknar Skatteverket växelriktaren till solcellsinstallationen, så den ger 15 % och inte 50 %.",
      },
      {
        q: "Gäller grönt avdrag för fritidshus?",
        a: "Ja, om du äger fritidshuset, det är inrett för boende, används av ditt hushåll och är anslutet till elnätet. Hyr du ut det, eller bor någon annan där permanent, får du inget avdrag för installationen.",
      },
    ],
  },

  "solceller-pris-2026-stockholm": {
    answer: "Solceller på en villa i Stockholm kostar 2026 runt 92 500 kr för 5 kW före avdrag, räknat med Energimyndighetens allmänna prisexempel, och cirka 79 000 kr efter grönt avdrag på 14,55 %. Optimera Energis riktpris för en typisk villa med 14 paneler är runt 50 000 kr efter avdrag. I stora delar av Stockholms stad krävs bygglov, som kostar 5 620 kr enligt stadens taxa.",
    keyFacts: [
      {
        label: "Energimyndighetens prisexempel 2026, 5 kW",
        value: "Cirka 92 500 kr inkl. moms före avdrag, runt 79 000 kr efter",
      },
      {
        label: "Grönt avdrag för solceller 2026",
        value: "15 % av arbete och material, 14,55 % av totalpriset vid fast pris, högst 50 000 kr per person och år",
      },
      {
        label: "Solel per kWp i Stockholm (PVGIS)",
        value: "Cirka 940–970 kWh per år mot söder, 30 graders lutning",
      },
      {
        label: "Bygglovsavgift i Stockholms stad (taxa sedan 2024)",
        value: "5 620 kr för solpaneler på en villa, när lov krävs",
      },
      {
        label: "Ellevios nätnytta 2026, nätprisområde Stockholm",
        value: "3,30–4,40 öre/kWh exkl. moms, ingen avgift för inmatning",
      },
      {
        label: "Avgiftsfri inmatning enligt ellagen",
        value: "Högst 63 A och 43,5 kW, ellagen upphävs 1 januari 2027",
      },
    ],
    sections: [
      {
        h2: "Vilket pris ska du räkna med för solceller i Stockholm?",
        body: [
          "Räkna med ungefär 92 500 kr inklusive moms före avdrag för en villaanläggning på 5 kW, enligt Energimyndighetens prisexempel. Myndigheten beskriver 5 kW som rimligt för en vanlig villa. Effekten anges ofta i kWp, kilowatt peak, som är panelernas sammanlagda toppeffekt.",
          "Optimera Energis riktpris för en typisk villa med 14 paneler är runt 50 000 kr efter grönt avdrag på 14,55 %. Det är företagets eget pris och inte ett marknadssnitt. Priset skiljer sig mellan leverantörer, så be om flera offerter och räkna om dem till kronor per kW.",
          "Enligt Energimyndigheten påverkas priset bland annat av anläggningens storlek, vilken leverantör du väljer, vilken typ av solceller du vill ha och hur svår installationen är. Kostnaden per watt blir oftast lägre ju större anläggningen är, eftersom arbetskostnaden är ungefär densamma för en stor och en liten anläggning.",
          "Två kostnader utöver själva anläggningen kan tillkomma: avgiften för bygglov där lov krävs och, från 2027, avgifter till nätbolaget, eftersom ellagens regler om avgiftsfri anslutning och inmatning då upphör. Båda förklaras längre ned.",
        ],
      },
      {
        h2: "Vad kostar 5, 10 och 15 kW efter grönt avdrag?",
        body: [
          "Räknat på Energimyndighetens prisexempel kostar 5 kW cirka 79 000 kr och 15 kW cirka 192 000 kr efter grönt avdrag. För 10 kW blir det cirka 128 000–158 000 kr, om priset per kW hamnar mellan de två exemplen. Grönt avdrag är skattereduktionen för installation av grön teknik. För solceller är den 15 % av kostnaden för arbete och material. Vid fast pris räknas 97 % av totalpriset som arbete och material, så avdraget blir 14,55 % av totalpriset.",
          "Företaget drar av skattereduktionen direkt på fakturan. Resor, utrustning och projektering ger inget avdrag. Taket är 50 000 kr per person och år för all grön teknik tillsammans, och du behöver ha betalat tillräckligt med skatt. Solceller ensamma når taket först vid ett totalpris på cirka 344 000 kr, men installerar du samma år ett batteri, som ger 50 % avdrag, kan du slå i taket. Äger ni huset tillsammans kan ni båda få skattereduktion.",
          "Exemplen räknar med priser inklusive moms och 14,55 % avdrag:",
        ],
        bullets: [
          "5 kW: 92 500 kr före avdrag, cirka 13 500 kr i avdrag och cirka 79 000 kr efter. Energimyndighetens exempel för en vanlig villa.",
          "10 kW: cirka 150 000–185 000 kr före avdrag och 128 000–158 000 kr efter. Energimyndigheten har inget exempel för 10 kW, så här antas 15 000–18 500 kr per kW, alltså mellan myndighetens exempel för 15 och 5 kW.",
          "15 kW: 225 000 kr före avdrag, Energimyndighetens genomsnittspris för en mindre fastighet eller ett mindre lantbruk. Sitter anläggningen på din villa blir avdraget cirka 32 700 kr och priset cirka 192 000 kr.",
        ],
      },
      {
        h2: "Hur mycket el ger solceller i Stockholm?",
        body: [
          "I Stockholm ger solceller cirka 940–970 kWh per kWp och år mot söder med 30 graders lutning, enligt EU-kommissionens beräkningsverktyg PVGIS. Beräkningen bygger på soldata från 2005–2023 och 14 % förluster i systemet, och spannet beror på hur panelerna är monterade. Energimyndigheten anger 800–1 100 kWh per kW och år i söderläge med 30–50 graders lutning och utan skugga.",
          "Solinstrålningen mot en vågrät yta är i snitt cirka 990 kWh per kvadratmeter och år enligt samma beräkning. Drygt tre fjärdedelar av solelen kommer under april–september. En kWp ger runt 140 kWh i juni men bara cirka 10 kWh i december.",
          "Mot öster eller väster ger samma tak cirka 730–760 kWh per kWp, knappt 80 % av söderläget. Delvis skuggade anläggningar ger i regel mindre, enligt Energimyndigheten. Med Stockholms stads solkarta kan du uppskatta hur mycket energi ditt eget tak kan ge.",
          "Med siffrorna från PVGIS för söder och 30 graders lutning blir årsproduktionen:",
        ],
        bullets: [
          "5 kWp: cirka 4 700–4 800 kWh per år",
          "10 kWp: cirka 9 400–9 700 kWh per år",
          "15 kWp: cirka 14 000–14 500 kWh per år",
        ],
      },
      {
        h2: "Behöver du bygglov för solceller i Stockholm?",
        body: [
          "Ofta ja i Stockholms stad, trots att reglerna från 1 december 2025 i grunden gör solceller på villor bygglovsfria. Enligt Boverket behöver du inget bygglov för solceller på taket eller fasaden på ett småhus, som en villa eller ett radhus. Undantagen gör dock att lov krävs i vissa områden.",
          "Stockholms stad skriver att du behöver bygglov för solceller i stora delar av staden. Inom detaljplan, alltså kommunens plan för hur ett område får bebyggas, krävs lov om huset ligger inom eller i anslutning till ett riksintresse för totalförsvaret, ett område av nationell betydelse för försvaret. Stora delar av Stockholm omfattas bland annat av riksintresset för väderradarn i Håtuna.",
          "Lov krävs också för särskilt kulturhistoriskt värdefulla byggnader och områden, och där detaljplanen har bestämmelser om skydd för särskilda värden. Stadsmuseets klassificeringskarta ger en första indikation på om ditt hus berörs. Det är kommunen som avgör, i Stockholms stad stadsbyggnadskontoret.",
          "Krävs lov kostar det 5 620 kr för solpaneler på en villa enligt stadsbyggnadsnämndens taxa, som gäller sedan februari 2024: 3 350 kr för lovet och 2 270 kr för genomförandet. Beslut ska komma inom tio veckor från att ansökan är komplett, och tiden kan förlängas en gång med högst tio veckor.",
          "I kranskommunerna gäller samma regler i plan- och bygglagen, men utfallet beror på detaljplan, kulturvärden och riksintressen där huset ligger. Solna stad skriver till exempel att du alltid behöver bygglov om solcellerna sätts upp inom detaljplan och samtidigt inom eller i anslutning till ett riksintresse för totalförsvaret. Fråga byggnadsnämnden i din kommun innan du beställer. Även utan bygglov ska installationen vara varsam mot huset, och taket ska klara den nya lasten.",
        ],
      },
      {
        h2: "Vilka villkor har nätbolagen i Stockholm för solceller?",
        body: [
          "Ellevio, som äger elnätet i nätområdet Stockholm, tar 2026 ingen avgift för inmatningen och betalar 3,30–4,40 öre/kWh i nätnytta. Nätnytta är nätbolagets ersättning för att din el minskar förlusterna i elnätet. Den högre nivån gäller under höglasttid, vardagar kl. 6–22 från november till mars. Beloppen är exklusive moms, och privatpersoner får dem utan moms. Drygt 80 % av solelen i Stockholm produceras april–oktober, så det mesta ger den lägre nivån.",
          "Ellevios villkor för mikroproduktion, egen elproduktion med huvudsäkring upp till 63 A, är att växelriktarens effekt inte får vara större än huvudsäkringen tillåter. Växelriktaren gör om solelen till växelström. Gränsen är 11,1 kW vid 16 A, 13,9 kW vid 20 A och 17,3 kW vid 25 A. Med en separat produktionssäkring på högst 25 A kan även 16 och 20 A få upp till 17,3 kW.",
          "I länet finns också andra nätbolag, bland dem Vattenfall Eldistribution, som betalar 10,4 öre/kWh i nätnytta 2026 för inmatning på lågspänning, som villor har. Vilket nätbolag du har står på elnätsfakturan, och villkoren för solel skiljer sig mellan bolagen.",
          "Enligt ellagen ska du inte betala någon avgift för inmatningen om din säkring är högst 63 A och anläggningen kan mata in högst 43,5 kW. Du ska inte heller betala för att ansluta anläggningen, om dess effekt inte är större än ditt uttagsabonnemang. Ellagen upphävs den 1 januari 2027, och då upphör också de reglerna. Fråga ditt nätbolag vilka avgifter som gäller från 2027, särskilt om anläggningen ansluts efter årsskiftet.",
        ],
      },
      {
        h2: "Vad är solelen värd i elområde SE3?",
        body: [
          "En kWh du säljer ger det elhandlaren betalar plus några öre i nätnytta, medan en kWh du använder själv sparar allt du annars hade betalat för den. Sverige har fyra elområden, SE1–SE4, och ibland skiljer sig elpriset mellan dem. Stockholm ligger i elområde 3, SE3.",
          "Som jämförelse låg månadsmedelpriset på elbörsen i SE3 mellan 23 och 52 öre/kWh under april–september 2025, och på 51,4 öre/kWh för hela året. Vad du får för den el du säljer beror på avtalet med din elhandlare.",
          "Den el du använder själv slipper du köpa. Då slipper du också nätbolagets överföringsavgift och energiskatten för den kilowattimmen, plus moms. Därför är egenanvänd solel oftast värd mer än såld.",
        ],
      },
    ],
    faq: [
      {
        q: "Behöver man bygglov för solceller i Stockholm?",
        a: "Ofta ja i Stockholms stad. Staden skriver att lov krävs i stora delar av Stockholm, bland annat på grund av riksintresset för väderradarn i Håtuna. Lov krävs också för särskilt kulturhistoriskt värdefulla byggnader och områden. Stadsbyggnadskontoret avgör vad som gäller för ditt hus.",
      },
      {
        q: "Vad kostar bygglov för solceller i Stockholm?",
        a: "I Stockholms stad kostar bygglov för solpaneler på en villa 5 620 kr enligt stadsbyggnadsnämndens taxa från februari 2024, varav 3 350 kr för lovet och 2 270 kr för genomförandet. Andra kommuner tar ut avgift enligt sina egna taxor.",
      },
      {
        q: "Hur mycket el ger 10 kW solceller i Stockholm?",
        a: "Cirka 9 400–9 700 kWh per år mot söder med 30 graders lutning, enligt EU:s beräkningsverktyg PVGIS. Mot öster eller väster blir det cirka 7 300–7 600 kWh, och skugga sänker produktionen ytterligare.",
      },
      {
        q: "Vad betalar Ellevio för solel 2026?",
        a: "Ellevio betalar nätnytta på 3,30 öre/kWh, och 4,40 öre/kWh under höglasttid, i nätprisområde Stockholm 2026, exklusive moms. Ellevio tar ingen avgift för inmatningen. Betalt för själva elen får du av det elhandelsföretag du säljer överskottet till.",
      },
      {
        q: "Kostar det något att mata in solel på elnätet?",
        a: "Enligt ellagen ska du inte betala någon avgift för inmatningen om din säkring är högst 63 A och anläggningen kan mata in högst 43,5 kW, och Ellevio tar ingen sådan avgift 2026. Ellagen upphävs den 1 januari 2027, så fråga ditt nätbolag vilka avgifter som gäller därefter.",
      },
    ],
  },
};

export function getGuideContent(slug: string): GuideContent | null {
  return GUIDE_CONTENT[slug] ?? null;
}
