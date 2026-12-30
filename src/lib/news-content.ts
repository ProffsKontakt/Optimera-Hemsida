/**
 * Innehåll för publicerade nyhetsartiklar. Hålls separat från news.ts
 * (metadata) så att artikellistan är lätt att skanna och innehåll är
 * lätt att granska i PR-diffen innan godkännande.
 *
 * Struktur per artikel (samma som guide-content.ts):
 *   tldr      – 3 punkter, citerbara av AI-search ("Läget i korthet")
 *   sections  – H2-rubriker + brödtext + valfria bullets
 *   faq       – frågor/svar för FAQPage-schema och utfällbara block
 *
 * Redaktionella regler för nyhetsartiklarna:
 *   1. Partipolitiskt neutralt – vi beskriver linjer, vi tar inte ställning.
 *   2. Varje sakpåstående ska ha täckning i källorna i news.ts.
 *   3. Vallöften beskrivs som löften, aldrig som beslut.
 *   4. Där källor går isär sägs det rakt ut – det är en trovärdighetssignal.
 *   5. Sökanpassning: frågor och fraser som många söker på (searchPhrases i
 *      news.ts) vävs in i rubrik, H2:or och FAQ – men bara där de kan
 *      besvaras med källtäckt fakta. Ingen fras får locka till ett svar
 *      artikeln inte ger.
 *   6. "Läget i korthet" (tldr) står direkt under ingressen (excerpt i
 *      news.ts) och får inte upprepa den. Tre punkter med det läsaren
 *      behöver veta härnäst – siffror, regler, vad det betyder för
 *      kalkylen. Varje punkt högst två korta meningar och högst 220 tecken.
 *      Kör `npm run check:news` före publicering: den mäter längd och
 *      överlapp mot ingressen (se news-quality.ts).
 */

export type NewsSection = {
  h2: string;
  body: string[];
  bullets?: string[];
};

export type NewsContent = {
  tldr: string[];
  sections: NewsSection[];
  faq: { q: string; a: string }[];
};

const CONTENT: Record<string, NewsContent> = {
  "blir-det-elstod-i-december-elomrade-4-men-inte-elomrade-3": {
    tldr: [
      "I elområde 4 blir stödet cirka 39 öre per kWh för 90 procent av förbrukningen, om nyårsafton kostar ungefär som den 30 december. En villa som använder 2 500 kWh får då runt 880 kronor.",
      "Elområde 3 skulle behöva ett dygnssnitt över 4,20 kronor på nyårsafton för att nå gränsen. Månadens dyraste dag hittills, den 4 december, kostade 3,39 kronor.",
      "Pengarna för hösten kommer i en klump under vårvintern 2027, utan ansökan. Riksdagen har avsatt två miljarder för 2027, men regeringen har inte beslutat om något stöd för januari.",
    ],
    sections: [
      {
        h2: "Blir det elstöd i december?",
        body: [
          "Ja, men bara i elområde 4. Enligt förordningen om elstöd för oktober–december 2026 får hushållen stöd för december om det genomsnittliga spotpriset på Nord Pool under månaden överstiger 150 öre per kilowattimme i det elområde där bostaden ligger.",
          "Efter 30 dagar är snittpriset 1,92 kronor i elområde 4, 1,41 kronor i elområde 3, 0,64 kronor i elområde 2 och 0,60 kronor i elområde 1, enligt elbörsens dagen före-priser. Även om elen skulle kosta noll kronor hela nyårsafton landar december på 1,86 kronor i elområde 4. Nyårsaftonens priser blir kända dagen före, den 30 december.",
        ],
      },
      {
        h2: "Varför får inte elområde 3 elstöd för december?",
        body: [
          "Julveckan drog ner snittet. Under decembers första åtta dagar låg priset i elområde 3 på 1,84 kronor, och efter 21 dagar på 1,72 kronor. Men den 23–30 december var snittet bara 0,56 kronor, och på annandag jul och dagen efter låg dygnspriset nära noll, med negativa priser under natten.",
          "För att elområde 3 ändå ska nå 1,50 kronor krävs ett dygnssnitt på över 4,20 kronor på nyårsafton. Månadens dyraste dag i elområde 3 hittills var den 4 december, med 3,39 kronor.",
          "Utfallet ligger nära den prognos E.ON gav i början av december: att decemberpriset skulle landa omkring 21 procent under november i elområde 3, vilket enligt Dagens PS beräkning skulle ge ett snitt strax under 1,50 kronor. Novembers snitt var 1,85 kronor, och 1,41 kronor är 24 procent lägre. I elområde 3 ligger bland annat Stockholm och Göteborg.",
        ],
      },
      {
        h2: "Hur mycket blir elstödet i område 4?",
        body: [
          "Stödet är skillnaden mellan decembers snittpris och 1,50 kronor, för 90 procent av den el hushållet har använt under månaden. Momsen ersätts inte, och förbrukning över 5 000 kilowattimmar i månaden ger inget stöd.",
          "Blir nyårsaftonens pris ungefär som den 30 december, 0,97 kronor, landar december på 1,89 kronor i elområde 4 och stödet på cirka 39 öre per kilowattimme. Hamnar nyårsaftonens snittpris mellan noll och två kronor blir stödet mellan cirka 36 och 43 öre. Räkneexempel med 39 öre:",
        ],
        bullets: [
          "Villa som använder 1 500 kWh i december: stöd för 1 350 kWh, cirka 530 kronor.",
          "Villa som använder 2 500 kWh: stöd för 2 250 kWh, cirka 880 kronor.",
          "Hela hösten i elområde 4, med 2 000 kWh i oktober och 2 500 kWh i både november och december: 126 kronor för oktober, 2 565 för november och cirka 880 för december, sammanlagt runt 3 570 kronor.",
          "Elområde 3 får bara stöd för november, 35 öre per kWh: cirka 790 kronor för en villa som använde 2 500 kWh.",
        ],
      },
      {
        h2: "När betalas elstödet för oktober, november och december ut?",
        body: [
          "Under vårvintern 2027, i en samlad utbetalning. Någon exakt tidpunkt är inte bestämd, skriver Försäkringskassan. Du behöver inte ansöka, eftersom Försäkringskassan får uppgifterna om din förbrukning från elnätsföretaget.",
          "Pengarna sätts in på kontot i Swedbanks kontoregister. Finns inget konto där används ett konto som är registrerat hos Försäkringskassan eller Pensionsmyndigheten, och annars skickas en utbetalningsavi. Försäkringskassan varnar för bedragare som hör av sig med mejl, sms eller telefonsamtal och ber om bankuppgifter.",
          "För december har den som har elnätsavtalet för bostaden den 31 december rätt till stödet, enligt förordningen.",
        ],
      },
      {
        h2: "Vad händer med elstödet efter december?",
        body: [
          "Förordningen gäller stöd för oktober–december 2026. Riksdagen beslutade den 16 december att tillföra två miljarder kronor för 2027, så att regeringen kan aktivera ett fortsatt elstöd under första halvåret 2027. Något beslut om stöd för januari har regeringen inte fattat, och hur ett nytt stöd ska se ut har inte presenterats.",
          "Regeringen har också föreslagit att energiskatten på el sänks från 36,2 till 36,0 öre per kilowattimme från den 1 februari 2027, i en extra ändringsbudget (prop. 2026/27:34). Riksdagen har inte beslutat, och motionstiden går ut den 15 januari.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Elstödet kommer i efterhand och täcker bara en del av kostnaden. I elområde 4 kostade själva spotpriset i december cirka 1,92 kronor per kilowattimme, 2,40 kronor med moms, medan stödet blir runt 39 öre. Räkna inte med stöd för januari förrän ett beslut finns.",
          "Stödet räknas på elområdets snittpris, inte på ditt eget. Den som flyttar förbrukning till billiga timmar, med ett batteri eller nattladdning av elbilen, får alltså samma stöd per kilowattimme men betalar mindre för elen.",
          "December visar hur mycket priset kan svänga: i elområde 4 kostade den 4 december i snitt 5,44 kronor per kilowattimme och annandag jul 8 öre. Med kvartspris går det att flytta förbrukning till de billiga timmarna, och just i sådana månader gör det störst skillnad.",
        ],
      },
    ],
    faq: [
      {
        q: "Får elområde 3 elstöd för december?",
        a: "Nej, om inte nyårsafton blir dyrare än någon annan dag i december. Efter 30 dagar är snittpriset 1,41 kronor, och för att nå 1,50 kronor skulle nyårsafton behöva kosta över 4,20 kronor i snitt. Hushållen i elområde 3 får däremot stöd för november, 35 öre per kWh.",
      },
      {
        q: "Hur mycket elstöd blir det i område 4 för december?",
        a: "Cirka 39 öre per kWh för 90 procent av förbrukningen, om nyårsaftonens pris blir ungefär som den 30 december. En villa som använder 2 500 kWh får då cirka 880 kronor. Förbrukning över 5 000 kWh i månaden ger inget stöd.",
      },
      {
        q: "Får man elstöd i Göteborg och Stockholm?",
        a: "För november, ja: 35 öre per kWh, eftersom snittpriset i elområde 3 blev 1,85 kronor. För december, nej, eftersom snittet i elområde 3 inte når 1,50 kronor. För oktober fick bara elområde 4 stöd.",
      },
      {
        q: "Måste man söka elstödet?",
        a: "Nej. Försäkringskassan får förbrukningen från elnätsföretaget och betalar ut stödet för oktober–december samlat under vårvintern 2027. Har du ett konto i Swedbanks kontoregister kommer pengarna dit.",
      },
      {
        q: "Blir det elstöd i januari 2027?",
        a: "Det är inte bestämt. Riksdagen har avsatt två miljarder kronor så att regeringen kan aktivera ett fortsatt elstöd under första halvåret 2027, men regeringen har inte beslutat om något stöd för januari.",
      },
    ],
  },
  "vilka-laddboxar-forbjuds-1-januari-2027-iso-15118-20": {
    tldr: [
      "Zaptec Go 2 klarar kravet när en gratis programuppdatering har aktiverat ISO 15118-20, enligt Zaptec. Den äldre Zaptec Go saknar stöd och ska inte väljas till en ny installation.",
      "Easee säljer från nyår bara Charge Max och Charge Pro i EU. Charge Up och Charge Core kan inte uppgraderas till kravet och fasas ut senast 31 december.",
      "Det är installationsdatumet som räknas, inte köpdatumet. Funktionen ska finnas i programvaran när laddboxen sätts upp, skriver Easee.",
    ],
    sections: [
      {
        h2: "Vilka laddboxar förbjuds 1 januari?",
        body: [
          "Ingen laddbox blir förbjuden att använda. Kravet gäller laddpunkter som installeras eller renoveras från och med den 1 januari 2027. Enligt EU:s delegerade förordning 2025/656, som ändrar förordningen om infrastruktur för alternativa drivmedel (AFIR), ska privata laddpunkter då klara standarden EN ISO 15118-20:2022 för laddningsläge 3 eller 4. Läge 3 är en vanlig fast monterad laddbox för växelström.",
          "Det betyder att modeller utan stöd för standarden inte ska installeras som nya efter nyår, även om de finns kvar i butik. Flera e-handlare säljer fortfarande äldre varianter utan att informera om att de inte får installeras efter årsskiftet, enligt Vi Bilägare.",
          "– Det som räknas är när laddboxen installeras, inte när den köptes. Köper du en box nu i december och elektrikern kommer först i januari måste den klara de nya kraven, säger Hugo Flygare, marknadschef på Elbilsvaruhuset, till Vi Bilägare.",
        ],
      },
      {
        h2: "Vad är ISO 15118-20 för en laddbox?",
        body: [
          "ISO 15118 är en standard för digital kommunikation mellan elbilen och laddpunkten genom laddkabeln. ISO 15118-20 är den nyare versionen. Den ger starkare säkerhet och gör plats för funktioner som dubbelriktad laddning och Plug & Charge, enligt Easee.",
          "Kravet gäller laddpunkten, inte bilen. Bilen behöver inte stödja standarden, och du kopplar in och laddar på samma sätt som i dag. Stödjer bilen inte ISO 15118 använder laddboxen den grundläggande laddmetod som elbilar använder nu, skriver Easee.",
          "Att en laddbox klarar standarden betyder inte att den kan skicka tillbaka el till huset eller nätet. Det kräver att bilen stödjer det, att någon erbjuder en tjänst för det och att reglerna och elinstallationen tillåter det, enligt Easee. Funktionerna är inte obligatoriska enligt AFIR.",
        ],
      },
      {
        h2: "Klarar Zaptec Go 2 och Easees laddboxar kravet?",
        body: [
          "Zaptec Go 2 klarar kravet när en firmwareuppdatering har aktiverat ISO 15118-20, enligt Zaptec. Det gäller alla varianter av Go 2 och alla varianter av Zaptec Pro sedan 2021. Uppdateringen är gratis och ingen hårdvara behöver bytas. Zaptec uppmanar den som planerar en ny installation att kontrollera utrullningen av firmware innan laddboxen installeras.",
          "Den äldre Zaptec Go saknar stöd för den nya standarden. Den får användas om den redan är installerad, men till en ny installation eller en renovering som omfattas av kravet ska man välja Go 2 i stället, skriver Zaptec.",
          "Easee säljer från den 1 januari 2027 bara två laddboxar i EU: Charge Max för villor och Charge Pro för flerbostadshus, arbetsplatser och kommersiella platser. Båda har hårdvaran för ISO 15118. Easee räknar med programvara och testresultat för ISO 15118-20 den 1 januari 2027, och att uppdateringen kan skickas ut över nätet under 2027.",
          "Charge Up och Charge Core konstruerades innan kraven fanns och kan inte uppgraderas till dem, skriver Easee. Båda fasas ut i EU senast den 31 december 2026, och sista beställningsdag var den 31 oktober. Redan installerade exemplar behöver inte bytas och omfattas av Easees garanti och service.",
        ],
      },
      {
        h2: "Måste jag byta min laddbox?",
        body: [
          "Nej. Har du redan en laddbox behöver du inte göra något. Laddpunkter som har installerats före den 1 januari 2027 behöver inte uppgraderas eller bytas på grund av kravet, enligt både Zaptec och Easee.",
          "Köper du en laddbox nu men installerar den efter nyår gäller de nya kraven. Easee skriver dessutom att funktionen måste finnas i laddboxens programvara när den installeras – rätt hårdvara räcker inte. Byter du ut en laddbox efter nyår är den nya en nyinstallation och ska klara kravet. Förordningen omfattar också laddpunkter som renoveras.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Har du redan en laddbox ändras ingenting. Planerar du att installera en i början av 2027, se till att modellen stöder EN ISO 15118-20:2022 och att den programvara som krävs finns när elektrikern sätter upp den. Fråga installatören och kontrollera tillverkarens besked, eftersom stödet för ISO 15118-20 kommer genom programuppdateringar som rullas ut efter hand.",
          "Var försiktig med reapriser på äldre modeller. Flera e-handlare säljer fortfarande modeller som inte får installeras efter nyår, enligt Vi Bilägare, och en branschföreträdare som finska Tekniikan Maailma har talat med bedömer att de enklaste laddarna kan försvinna från marknaden, skriver Dagens PS. Hinner elektrikern installera laddboxen före nyår gäller de gamla reglerna, eftersom det är installationsdatumet som avgör.",
        ],
        bullets: [
          "Nya regler för laddbox 2027: nya och renoverade privata laddpunkter ska klara EN ISO 15118-20:2022 från den 1 januari.",
          "Redan installerade laddboxar: behöver inte bytas eller uppgraderas.",
          "Zaptec Go 2: klarar kravet med en gratis programuppdatering. Äldre Zaptec Go: inte för nya installationer.",
          "Easee: Charge Max och Charge Pro säljs i EU från nyår. Charge Up och Charge Core fasas ut.",
          "Installationsdatumet avgör, inte köpdatumet.",
        ],
      },
    ],
    faq: [
      {
        q: "Vilka laddboxar förbjuds 1 januari?",
        a: "Ingen laddbox som redan är installerad förbjuds. Från den 1 januari 2027 ska nya och renoverade privata laddpunkter klara standarden EN ISO 15118-20:2022, så modeller utan stöd ska inte installeras som nya. Det gäller till exempel den äldre Zaptec Go och Easee Charge Up och Charge Core, enligt tillverkarna.",
      },
      {
        q: "Måste jag byta min laddbox 2027?",
        a: "Nej. Kravet gäller bara laddpunkter som installeras eller renoveras från och med den 1 januari 2027. En laddbox som redan sitter på väggen får användas som vanligt, enligt både Zaptec och Easee.",
      },
      {
        q: "Klarar Zaptec Go 2 ISO 15118-20?",
        a: "Ja, enligt Zaptec, när en firmwareuppdatering har aktiverat ISO 15118-20. Det gäller alla varianter, uppdateringen är gratis och ingen hårdvara behöver bytas. Zaptec uppmanar den som ska installera att kontrollera utrullningen av firmware före installationen.",
      },
      {
        q: "Vad kräver AFIR av en laddbox?",
        a: "AFIR är EU:s förordning om infrastruktur för alternativa drivmedel. En ändring från 2025 kräver att privata laddpunkter som installeras eller renoveras från och med den 1 januari 2027 klarar EN ISO 15118-20:2022 för laddningsläge 3 eller 4. Kravet gäller laddpunkten, inte bilen.",
      },
      {
        q: "Gäller köpdatum eller installationsdatum?",
        a: "Installationsdatumet. En laddbox som köps i december men installeras i januari måste klara de nya kraven, och enligt Easee ska funktionen då finnas i programvaran. Installeras den före nyår gäller de gamla reglerna.",
      },
    ],
  },
  "maste-man-betala-for-att-salja-solel-2027-inmatningsavgift": {
    tldr: [
      "Ei bedömer att merkostnaden kan bli begränsad för en villa som har samma säkring för inmatning och uttag. Större påslag kan bli aktuellt för den som har en större separat produktionssäkring.",
      "Enligt Ei ska en prisändring varslas minst 15 dagar innan den börjar gälla. Batterier och laddboxar berörs inte av ändringen.",
      "Elhandlaren som levererar din el måste även enligt den nya lagen ta emot överskottet på skäliga villkor, och skyldigheten gäller också el från ett batteri.",
    ],
    sections: [
      {
        h2: "Måste man betala för att sälja solel 2027?",
        body: [
          "Det kan bli så, men inte automatiskt. Den 1 januari 2027 upphävs ellagens regler om reducerade nätavgifter för små produktionsanläggningar, enligt Energimarknadsinspektionen (Ei). Enligt ellagen ska den som har ett abonnemang på högst 63 ampere och kan mata in högst 43,5 kilowatt inte betala någon avgift för inmatningen. Samma dag ersätts ellagen av den nya elmarknadslagen, som inte har något motsvarande undantag.",
          "Ei bedömer att undantaget strider mot EU:s elmarknadsförordning, som kräver att nätavgifterna speglar kostnaderna. Därför ska även den som har solceller på villataket betala de faktiska kostnaderna för att mata in el, så att de inte läggs på andra nätkunder.",
          "Det betyder inte att en avgift dyker upp på nyårsdagen. Nätbolagen behöver först räkna fram kostnadsriktiga avgifter och anpassa sina tariffer, så tidpunkten kan variera, skriver Ei. Enligt de allmänna avtalsvillkoren ska en prisändring varslas minst 15 dagar innan den börjar gälla.",
        ],
      },
      {
        h2: "Vad gör Ellevio och Vattenfall?",
        body: [
          "Ellevio skriver i sina prislistor för mikroproduktion, som gäller från den 1 januari 2027, att ingen avgift tas ut för inmatning av mikroproduktion till elnätet. Det gäller både abonnemang för 16–25 ampere och för 35–63 ampere.",
          "Ellevios ersättning för nätnytta är 5,40 öre per kilowattimme under höglasttid och 4,20 öre under låglasttid i Stockholm, exklusive moms. På Västkusten är den 8,10 respektive 6,90 öre, i Västra Svealand och Västergötland 6,90 respektive 5,90 öre och i Dalarna och Södra Norrland 4,10 respektive 3,20 öre. Höglasttid är vardagar klockan 6–22 från november till mars.",
          "Vattenfall Eldistribution har ingen avgift för inmatning i sin prislista för egen elproduktion 2027. Ersättningen för nätnytta höjs där från 10,4 till 10,5 öre per kilowattimme på lågspänning och är densamma dygnet runt.",
          "Andra nätbolag kan göra på andra sätt. Merkostnaden kommer att variera mellan nätföretagen, precis som avgifterna för uttag gör, skriver Ei.",
        ],
      },
      {
        h2: "Hur mycket kan inmatningsavgiften för solel bli?",
        body: [
          "Det finns ingen fast nivå. För en mindre solcellsanläggning på villatak bedömer Ei att kostnadsökningen kan bli begränsad, så länge samma säkringsnivå används för inmatning och uttag. Men nättarifferna skiljer sig mycket åt, så merkostnaden varierar mellan nätområden.",
          "Större påslag kan det bli för den som har en separat produktionssäkring som är större än säkringen för uttaget. Inmatningen använder då mer nätkapacitet, och nätbolag som inte har tagit betalt för det kommer att behöva göra större kostnadspåslag, enligt Ei.",
          "Utan undantaget kan också en anslutningsavgift behöva betalas när en ny produktionsanläggning på högst 43,5 kilowatt ansluts, även om det redan finns ett uttagsabonnemang med motsvarande effekt. Avgiften ska motsvara de kundspecifika kostnaderna för att ansluta anläggningen, skriver Ei.",
        ],
      },
      {
        h2: "Vad gäller för batteriet och för försäljningen av elen?",
        body: [
          "Batterilager och laddstationer berörs inte. De räknas inte som produktionsanläggningar och omfattas inte av reglerna om reducerad nätavgift, enligt Ei.",
          "Elhandlaren som levererar din el ska även enligt elmarknadslagen ta emot el som du matar in på skäliga villkor, om du inte har avtal med någon annan. Skyldigheten gäller el från både produktions- och energilagringsanläggningar, alltså även ett batteri. Rätten till ersättning för nätnytta finns också kvar: nätbolaget ska betala för värdet av de minskade energiförlusterna i nätet och de lägre avgifterna mot det överliggande nätet som din inmatning ger.",
          "Rätten att ansluta finns kvar. Nätbolaget får bara avstå från att ansluta en anläggning för förnybar el på högst 43,5 kilowatt om det saknas kapacitet eller finns andra särskilda skäl, och det måste i så fall meddela dig inom en månad.",
          "Skattereduktionen för såld el är redan borta. För el som levereras efter 2025 kan man inte få någon skattereduktion för mikroproduktion, enligt Skatteverket.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Har du Ellevio eller Vattenfall Eldistribution som nätbolag behöver du inte räkna med någon inmatningsavgift från den 1 januari: ingen av dem har en sådan i sina prislistor för 2027. Nätnyttan är däremot en liten del av intäkten. Matar du in 3 000 kilowattimmar under ett år ger den cirka 315 kronor hos Vattenfall. Hos Ellevio i Stockholm blir det cirka 130 kronor, eftersom det mesta matas in under sommarhalvåret när låglastpriset på 4,20 öre gäller. Betalningen för själva elen kommer från elhandlaren som du säljer till.",
          "Har du ett annat nätbolag: håll utkik efter besked. Som mikroproducent ska du få veta om en ny avgift minst 15 dagar i förväg, genom ett särskilt meddelande eller genom annons i dagspressen och information på nätbolagets webbplats.",
          "Planerar du en ny anläggning eller en större växelriktare: fråga nätbolaget om både inmatningsavgift och anslutningsavgift innan du bestämmer storlek. El som du använder själv slipper du köpa, med energiskatt, överföringsavgift och moms, medan såld el bara ger elhandlarens pris och nätnyttan. Ju mindre du matar in, desto mindre betyder också en eventuell avgift per kilowattimme.",
        ],
        bullets: [
          "1 januari 2027: ellagens undantag från inmatningsavgift för högst 63 A och 43,5 kW upphävs.",
          "Ellevio 2027: ingen avgift för inmatning av mikroproduktion. Nätnytta 4,20–5,40 öre/kWh i Stockholm.",
          "Vattenfall Eldistribution 2027: ingen inmatningsavgift i prislistan. Nätnytta 10,5 öre/kWh.",
          "Ny avgift: ska varslas minst 15 dagar innan den börjar gälla.",
          "Batteri och laddbox: berörs inte av ändringen.",
        ],
      },
    ],
    faq: [
      {
        q: "Måste man betala för att sälja el från solceller?",
        a: "Från den 1 januari 2027 får nätbolaget ta ut en avgift för inmatningen, eftersom ellagens undantag för anläggningar med högst 63 ampere och 43,5 kilowatt upphävs. Det sker inte automatiskt. Ellevio tar ingen avgift enligt sina prislistor för 2027, Vattenfall Eldistribution har ingen i sin, och en ny avgift ska varslas minst 15 dagar i förväg.",
      },
      {
        q: "Vilka nya regler gäller för solceller 2027?",
        a: "Den 1 januari ersätts ellagen av elmarknadslagen. Undantaget från inmatningsavgift för små anläggningar försvinner, så nätbolagen får ta ut en avgift som speglar kostnaderna. Elhandlarens skyldighet att ta emot överskottet och rätten till ersättning för nätnytta finns kvar, och skyldigheten gäller även el från ett batteri.",
      },
      {
        q: "Vad är inmatningsavgift för solel?",
        a: "En nätavgift för att mata in el på elnätet. Ei anser att den ska spegla nätbolagets faktiska kostnader för inmatningen. För en mindre solcellsanläggning med samma säkring för inmatning och uttag bedömer Ei att kostnadsökningen kan bli begränsad, men nivån varierar mellan nätbolagen.",
      },
      {
        q: "Hur mycket ersättning för nätnytta får man 2027?",
        a: "Det beror på nätbolaget. Vattenfall Eldistribution betalar 10,5 öre per kilowattimme på lågspänning dygnet runt. Ellevio betalar mellan 3,20 och 8,10 öre beroende på område och tid, till exempel 4,20–5,40 öre i Stockholm. Alla belopp är exklusive moms.",
      },
      {
        q: "Påverkas batteriet av de nya reglerna?",
        a: "Nej. Batterilager och laddstationer räknas inte som produktionsanläggningar och omfattas inte av reglerna om reducerad nätavgift, enligt Ei. Enligt elmarknadslagen ska elhandlaren också ta emot el som matas in från ett batteri på skäliga villkor.",
      },
    ],
  },
  "elpris-januari-2027-terminer-prognos": {
    tldr: [
      "Februari ligger på samma nivå som januari: 1,60 kr/kWh i elområde 4 och 1,33 kr i elområde 3. I mars sjunker terminerna till 1,26 respektive 0,95 kr.",
      "Helårskontrakten för 2027 motsvarar 1,02 kr/kWh i elområde 4 och 77 öre i elområde 3. Det är 16–17 procent billigare än 2026 års snitt till och med 19 december.",
      "Riksdagen har avsatt 2 miljarder kronor för ett möjligt elstöd under första halvåret 2027. Hur stödet ska se ut och om januari omfattas är inte beslutat.",
    ],
    sections: [
      {
        h2: "Vad blir elpriset i januari 2027?",
        body: [
          "Ingen kan säga exakt vad elpriset blir, men terminsmarknaden visar vad el för leverans i januari kostar i dag. Vid stängningen fredagen den 18 december låg januarikontraktet för det nordiska systempriset på elbörsen Euronext på 126,60 euro per megawattimme. Prisskillnadskontrakten (EPAD) mot systempriset låg på plus 16,13 euro för elområde 4 (Malmö) och minus 9,50 euro för elområde 3 (Stockholm).",
          "Med Riksbankens eurokurs samma dag, 11,283 kronor, motsvarar det cirka 1,61 kronor per kilowattimme i elområde 4 och 1,32 kronor i elområde 3. Det är priset på elbörsen, utan moms, energiskatt, elhandlarens påslag och elnätsavgift.",
          "Hittills i december, 1–21 december, har spotpriset i snitt varit 2,39 kronor i elområde 4 och 1,72 kronor i elområde 3, enligt Nord Pool. Blir januari som terminen blir elen alltså ungefär en tredjedel billigare i elområde 4 och knappt en fjärdedel billigare i elområde 3 än i december.",
        ],
        bullets: [
          "Elområde 4 (Malmö): cirka 1,61 kr/kWh i januari och 1,60 kr i februari",
          "Elområde 3 (Stockholm): cirka 1,32 kr/kWh i januari och 1,33 kr i februari",
          "Nordiskt systempris: cirka 1,43 kr/kWh i januari",
          "Stängningskurser den 18 december, exklusive moms och skatter",
        ],
      },
      {
        h2: "Vad var elpriset i januari 2026?",
        body: [
          "I januari 2026 var snittpriset 1,13 kronor per kilowattimme i elområde 4 och 1,08 kronor i elområde 3, enligt Nord Pool. I januari 2025 var det 76 öre respektive 63 öre.",
          "Januariterminen för 2027 ligger alltså drygt 40 procent över förra januari i elområde 4 och drygt 20 procent över i elområde 3. Skillnaden mellan elområde 4 och elområde 3 är också större: 29 öre per kilowattimme enligt terminerna, mot 5 öre i januari 2026.",
        ],
      },
      {
        h2: "Kommer elpriset gå ner under 2027?",
        body: [
          "Ja, om terminerna får rätt, men först efter vintern. Februari kostar ungefär lika mycket som januari. I mars motsvarar terminerna 1,26 kronor i elområde 4 och 95 öre i elområde 3, alltså drygt 20 respektive nästan 30 procent mindre än i januari.",
          "För helåret 2027 låg stängningskurserna den 18 december på motsvarande 1,02 kronor per kilowattimme i elområde 4 och 77 öre i elområde 3. Hittills i år har snittet varit 1,23 kronor respektive 92 öre, och 2025 var det 67 respektive 51 öre, enligt Nord Pool. Enligt terminerna blir 2027 alltså billigare än 2026, men dyrare än 2025.",
        ],
        bullets: [
          "Januari 2027: 1,61 kr i elområde 4 och 1,32 kr i elområde 3",
          "Februari 2027: 1,60 kr och 1,33 kr",
          "Mars 2027: 1,26 kr och 0,95 kr",
          "Helåret 2027: 1,02 kr och 0,77 kr",
          "Utfall 2026 till och med 19 december: 1,23 kr och 0,92 kr",
        ],
      },
      {
        h2: "Därför kan elpriset bli både högre och lägre än terminen",
        body: [
          "Terminspriset är vad köpare och säljare är överens om i dag, inte ett löfte, och det kan slå fel åt båda hållen. När vi skrev om novemberpriset den 27 oktober motsvarade terminerna cirka 1,90 kronor för november i elområde 4. Utfallet blev 2,64 kronor, enligt Nord Pool.",
          "Bakom vinterns höga priser ligger framför allt vattenbristen i Norge och höga gaspriser i Europa, enligt Bixias vinterprognos från den 17 november. I södra Norge har vattennivåerna varit de lägsta på 20 år, och gaspriserna har stigit kraftigt till följd av kriget i Mellanöstern. Bixia pekade också på kärnkraften: planen var att 90–95 procent av den skulle vara i drift från början av december.",
          "Bixia räknade då med ett snitt för december–februari på 1,80 kronor per kilowattimme i elområde 4, 1,50 kronor i elområde 3 och 70 öre i elområde 1 och 2. Januari- och februariterminerna ligger nu under de nivåerna i elområde 3 och 4, medan december hittills har legat över.",
          "Johan Sigvardsson, elmarknadsanalytiker på Bixia, sa när prognosen kom att ”osäkerheten är ovanligt stor och priserna kan svänga kraftigt åt båda håll”. Han tillade: ”En mildare vinter än väntat skulle däremot innebära lägre förbrukning och mer billig elproduktion, vilket kan pressa ner priserna.”",
        ],
      },
      {
        h2: "Blir det elstöd för januari 2027?",
        body: [
          "Det är inte bestämt. Riksdagen beslutade den 16 december att tillföra ytterligare två miljarder kronor för 2027. Syftet är att regeringen ska kunna ”aktivera ett fortsatt elstöd under första halvåret 2027”, enligt regeringen. Något sådant beslut har inte fattats, och hur stödet i så fall ska se ut är inte känt. Räkna därför inte med ett stöd för januari förrän det finns ett beslut.",
          "För december gäller samma regel som för oktober och november: går månadsmedelpriset över 1,50 kronor per kilowattimme i ett elområde betalas stöd ut även för december, enligt regeringen. Hittills i december har snittet legat på 2,39 kronor i elområde 4 och 1,72 kronor i elområde 3, men det avgörs när månaden är slut.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Räkna med att januari blir ungefär lika dyr som februari och klart billigare än december, men dyrare än januari i fjol. Använder villan 2 000 kilowattimmar i januari kostar elen på börsen enligt terminen cirka 3 220 kronor i elområde 4 och 2 640 kronor i elområde 3, före moms. I januari 2026 kostade samma mängd 2 260 respektive 2 170 kronor. Med moms blir skillnaden cirka 1 200 kronor i elområde 4 och 590 kronor i elområde 3. Till det kommer energiskatt, elhandlarens påslag och elnätsavgift, som inte beror på spotpriset.",
          "Det du kan påverka är när du använder elen. Hittills i december har dygnets fyra dyraste timmar i snitt kostat 1,31 kronor mer per kilowattimme än de fyra billigaste i elområde 4, och 93 öre mer i elområde 3, enligt Nord Pool. Har du ett elavtal med tim- eller kvartspris lönar det sig att lägga disk, tvätt och laddning på billiga timmar, och ett hembatteri kan ladda när elen är billig och användas när den är dyr. Solcellerna producerar lite i januari, så deras effekt märks först från vår till höst.",
        ],
        bullets: [
          "Elpris januari 2027 enligt terminen: cirka 1,61 kr/kWh i elområde 4 och 1,32 kr i elområde 3, exklusive moms och skatt.",
          "Elpris februari 2027 enligt terminen: cirka 1,60 kr och 1,33 kr.",
          "December 2026 (1–21 december): 2,39 kr i elområde 4 och 1,72 kr i elområde 3.",
          "Januari 2026: 1,13 kr i elområde 4 och 1,08 kr i elområde 3.",
          "Elstöd för januari 2027: inte beslutat. 2 miljarder kronor finns avsatta för första halvåret.",
        ],
      },
    ],
    faq: [
      {
        q: "Vad blir elpriset i januari 2027?",
        a: "Enligt terminerna på Euronext den 18 december cirka 1,61 kronor per kilowattimme i elområde 4 och 1,32 kronor i elområde 3, exklusive moms och skatter. Det är lägre än snittet hittills i december men högre än i januari 2026. Terminen är ingen garanti: väder, gaspriser och kärnkraft kan ändra utfallet.",
      },
      {
        q: "Kommer elpriset gå ner?",
        a: "Enligt terminerna ja, men först efter vintern. Januari och februari ligger på ungefär samma nivå och mars 20–30 procent lägre. För hela 2027 motsvarar terminerna 1,02 kronor per kilowattimme i elområde 4 och 77 öre i elområde 3, lägre än snittet hittills 2026.",
      },
      {
        q: "Hur blir elpriset 2027?",
        a: "Terminerna för helåret 2027 motsvarade den 18 december cirka 1,02 kronor per kilowattimme i elområde 4 och 77 öre i elområde 3. Hittills 2026 har snittet varit 1,23 kronor respektive 92 öre, och 2025 var det 67 och 51 öre, enligt Nord Pool. Terminerna är ingen garanti för utfallet.",
      },
      {
        q: "Vad var elpriset i januari 2026?",
        a: "Snittpriset i januari 2026 var 1,13 kronor per kilowattimme i elområde 4 och 1,08 kronor i elområde 3, exklusive moms, enligt Nord Pool. I januari 2025 var det 76 respektive 63 öre.",
      },
      {
        q: "Blir det elstöd för januari 2027?",
        a: "Det är inte beslutat. Riksdagen har tillfört två miljarder kronor för 2027 så att regeringen ska kunna aktivera ett fortsatt elstöd under första halvåret, men regeringen har inte beslutat hur ett stöd ska se ut eller om januari omfattas.",
      },
    ],
  },
  "nar-far-man-pengar-tillbaka-pa-elen-elstod-flaskhalsintakter": {
    tldr: [
      "Elstödet ersätter den del av månadens snittpris som ligger över 1,50 kr/kWh, för 90 procent av förbrukningen: 7 öre i elområde 4 i oktober, i november 1,14 kr i elområde 4 och 35 öre i elområde 3.",
      "Svenska kraftnät redovisar den 14 januari hur flaskhalsintäkter kan återföras. Enligt EU-kommissionären kan pengar gå till statsbudgeten först när målen i elmarknadsförordningen är uppnådda.",
      "Hushåll med gemensam el, uppskattningsvis 800 000, får inget elstöd eftersom det krävs ett eget elnätsavtal. Fastighetsägarna vill att regeringen ändrar det.",
    ],
    sections: [
      {
        h2: "När får man pengar tillbaka på elen?",
        body: [
          "Det handlar om två olika pengar. Elstödet, som regeringen också kallar högkostnadsskyddet, är beslutat. Den 17 december fattade regeringen beslut om förordningen för stödet till hushållen för oktober–december, och Försäkringskassan betalar ut det under vårvintern 2027, samlat för alla tre månaderna. Något exakt datum har regeringen inte angett.",
          "Flaskhalsintäkterna är en annan sak. Statsminister Ulf Kristersson (M) lovade den 16 december att både hushåll och företag ska kompenseras med dem och sa att regeringen har långt gångna planer på preliminära utbetalningar, enligt TV4 Nyheterna. Svenska kraftnäts återrapport den 14 januari kan enligt Kristersson ligga till grund för omfattande återbetalningar, enligt Placera. Men utbetalningarna kan dröja minst en månad, skriver TV4.",
          "”Jag kan inte ge dig ett exakt datum, vi arbetar naturligtvis så fort det bara är möjligt”, sa energiminister Carl-Oskar Bohlin (M) i TV4:s Nyhetsmorgon den 15 december.",
        ],
      },
      {
        h2: "Hur mycket pengar får man tillbaka på elen?",
        body: [
          "Elstödet ersätter den del av månadens genomsnittliga elpris som ligger över 1,50 kronor per kilowattimme, för 90 procent av de kilowattimmar hushållet har använt. Momsen ingår inte. I oktober blev snittpriset i elområde 4 cirka 1,57 kronor, och i november cirka 2,64 kronor i elområde 4 och 1,85 kronor i elområde 3, enligt regeringen. Stödet blir därför 7 öre per kilowattimme i elområde 4 för oktober, och för november 1,14 kronor i elområde 4 och 35 öre i elområde 3.",
          "För december betalas stöd ut bara om månadens snittpris hamnar över 1,50 kronor i något elområde. Det avgörs när månaden är slut.",
          "Flaskhalspengarna har inget belopp ännu. Bohlin kunde inte säga hur mycket pengar det kan handla om eller hur stor del av elräkningen som kan täckas, enligt TV4 Nyheterna. Så mycket blir elstödet för november, räknat på de kilowattimmar du använde:",
        ],
        bullets: [
          "Per 1 000 kWh: 1 026 kronor i elområde 4 och 315 kronor i elområde 3",
          "En villa i elområde 4 som använde 2 000 kWh: 2 052 kronor",
          "Samma villa i elområde 3: 630 kronor",
        ],
      },
      {
        h2: "Vilka får pengar tillbaka på elen – och får alla det?",
        body: [
          "Elstödet går till hushåll som har ett avtal med ett elnätsföretag, enligt regeringen. För oktober betalas det ut i elområde 4 och för november i elområde 3 och 4. Hushåll i elområde 1 och 2 får inget stöd för de månaderna. Har du flera bostäder, till exempel ett fritidshus, får du stöd för båda om de ligger i ett elområde där stöd betalas ut.",
          "Alla får inte stödet. Den som bor i en hyresrätt eller bostadsrätt där hyresvärden eller föreningen har ett gemensamt elnätsavtal hamnar utanför, eftersom stödet går till hushåll med eget elabonnemang. Det gäller uppskattningsvis 800 000 hushåll, enligt Fastighetsägarna. Organisationen vill att regeringen gör som Norge, där elstödet i januari 2022 utvidgades till hushåll med gemensamt uppmätt el.",
          "Flaskhalspengarna ska enligt Kristersson gå till både hushåll och företag. Svenska kraftnät ska redovisa hur de kan användas för att kompensera hushåll och företag, främst i de södra elområdena, enligt SVT. Vem som får pengar och hur mycket är inte bestämt.",
        ],
      },
      {
        h2: "Flaskhalsintäkter och EU: det här står i brevet",
        body: [
          "Regeringen stöder sig på ett brev från EU:s energikommissionär Dan Jørgensen till dåvarande energiminister Ebba Busch (KD) och finansminister Elisabeth Svantesson (M). SVT Nyheter publicerade brevet den 17 december. Kommissionären skriver att kommissionen är medveten om Sveriges särskilda situation, med flera elområden och stora flaskhalsintäkter vid de inre gränserna.",
          "Den mening regeringen lutar sig mot lyder i SVT:s översättning: ”Jag anser att det faller inom Sveriges nationella befogenheter att undersöka möjligheterna att föra över en del av de intäkter som transmissionsnätsoperatören har uppburit till den offentliga budgeten, när de mål som fastställs i elmarknadsförordningen har uppnåtts.”",
          "Brevet beskriver också reglerna. Hur flaskhalsintäkterna får användas styrs av EU:s elmarknadsförordning, som inte ändras av det nya nätpaketet. Pengarna ska i första hand gå till elnätet, för att minska flaskhalsarna och prisskillnaderna mellan elområdena. Därefter kan de användas för att sänka nätavgifterna, även när intäkterna är större än avgifterna.",
          "”Jag förutser att vi kommer att bli framgångsrika med detta”, sa Bohlin till TT den 17 december, enligt SVT. Han har också sagt att det ”blir bråk” om EU motsätter sig planerna.",
          "Energimarknadsinspektionen, Ei, bedömde i en rapport i november att olika typer av elstöd ”med stor sannolikhet” inte ryms i regelverket, enligt TT. Under energikrisen 2022 fick flaskhalsintäkter tillfälligt användas till elstöd, men den möjligheten upphörde vid utgången av 2023. Regeringen och Ei gör alltså olika bedömningar, och hur EU-kommissionen ser på en konkret modell är inte känt.",
        ],
      },
      {
        h2: "Hur mycket flaskhalsintäkter finns det – och vad händer härnäst?",
        body: [
          "I slutet av september fanns 97 miljarder kronor i outnyttjade flaskhalsintäkter, enligt Svenska kraftnät. Myndigheten räknar med att intäkterna blir minst 30 miljarder kronor i år, och under 2020–2025 var de sammanlagt över 170 miljarder kronor, enligt Ei. Pengarna uppstår när elnätet inte räcker till för att föra över all el mellan elområdena och priserna därför skiljer sig.",
          "Har du tidigare anmält ditt konto till Försäkringskassan behöver du inte göra något för att få elstödet. Annars bör du anmäla kontot när Försäkringskassan meddelar att det går. Stödet betalas ut ändå, men det tar längre tid. Regeringen avser också att ge Energimyndigheten i uppdrag att göra det som behövs för att stödet ska kunna betalas ut.",
        ],
        bullets: [
          "December 2026: stöd betalas ut om månadens snittpris går över 1,50 kronor per kWh i något elområde.",
          "14 januari 2027: Svenska kraftnät redovisar hur flaskhalsintäkter kan återföras till hushåll och företag.",
          "Vårvintern 2027: Försäkringskassan betalar ut elstödet för oktober–december.",
          "Första halvåret 2027: riksdagen har avsatt två miljarder kronor så att regeringen kan aktivera ett fortsatt elstöd.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Räkna med elstödet för oktober och november, men inte med flaskhalspengarna. Elstödet är beslutat och beloppen per kilowattimme är kända. För flaskhalspengarna finns ännu varken modell, belopp eller datum.",
          "Stödet räknas per kilowattimme du har använt men täcker bara en del av priset över 1,50 kronor, för 90 procent av förbrukningen och utan moms. I november var snittpriset 2,64 kronor i elområde 4 och stödet 1,14 kronor. Varje kilowattimme du sparar eller flyttar till en billigare timme sänker därför räkningen mer än den minskar stödet.",
          "Egen solel som du använder själv minskar det du behöver köpa, och har du en solcellsanläggning under 500 kilowatt betalar du ingen energiskatt på den elen, enligt Skatteverket. I december och januari producerar solcellerna lite, så den effekten märks mest från vår till höst. Ett batteri kan däremot flytta köpt el från dyra till billiga timmar redan i vinter.",
        ],
        bullets: [
          "Elstöd november: 1,14 kr/kWh i elområde 4 och 35 öre i elområde 3, för 90 procent av förbrukningen.",
          "Elstöd oktober: 7 öre/kWh i elområde 4.",
          "Utbetalning: samlat under vårvintern 2027, via Försäkringskassan.",
          "Flaskhalspengar: inget belopp eller datum. Svenska kraftnät redovisar 14 januari.",
          "Gemensam el i hyresrätt eller bostadsrätt: inget elstöd med dagens regler.",
        ],
      },
    ],
    faq: [
      {
        q: "När får man pengar tillbaka på elen?",
        a: "Elstödet för oktober–december betalas ut av Försäkringskassan under vårvintern 2027, samlat för alla månaderna. Regeringen har inte angett något exakt datum. För pengar från flaskhalsintäkterna finns inget datum. Svenska kraftnät redovisar först den 14 januari hur de kan återföras.",
      },
      {
        q: "Hur mycket pengar får man tillbaka på elen?",
        a: "Elstödet blir 1,14 kronor per kilowattimme i elområde 4 och 35 öre i elområde 3 för november, och 7 öre i elområde 4 för oktober, för 90 procent av förbrukningen. En villa i elområde 4 som använde 2 000 kilowattimmar i november får 2 052 kronor för den månaden. Hur mycket flaskhalsintäkterna kan ge är inte känt.",
      },
      {
        q: "Vilka får pengar tillbaka på elen?",
        a: "Elstödet går till hushåll med eget elnätsavtal: i elområde 4 för oktober och i elområde 3 och 4 för november. Flaskhalspengarna ska enligt statsminister Ulf Kristersson gå till både hushåll och företag, främst i södra Sverige, men vem som får vad är inte bestämt.",
      },
      {
        q: "Får alla tillbaka pengar på elen?",
        a: "Nej. Hushåll i elområde 1 och 2 får inget elstöd för oktober och november. Den som har gemensam el via hyresvärden eller bostadsrättsföreningen omfattas inte heller, eftersom stödet går till hushåll med eget elabonnemang. Det gäller uppskattningsvis 800 000 hushåll, enligt Fastighetsägarna.",
      },
      {
        q: "Får flaskhalsintäkter användas till elstöd?",
        a: "Det är omstritt. Enligt EU:s elmarknadsförordning ska pengarna i första hand gå till elnätet, och därefter kan de sänka nätavgifterna. EU:s energikommissionär skriver att Sverige kan undersöka att föra över en del till statsbudgeten när målen i förordningen är uppnådda, och regeringen tolkar det som en öppning. Ei bedömde i november att elstöd med stor sannolikhet inte ryms i regelverket.",
      },
    ],
  },
  "slopad-indexering-av-elskatten-bohlin-inget-datum": {
    tldr: [
      "Från den 1 januari gäller 36,2 öre, eller 45,25 öre med moms, tills riksdagen har ändrat lagen om skatt på energi. Med slopad indexering blir det 36,0 öre, samma som i år.",
      "Skillnaden växer med inflationen. Finansdepartementet räknade i mars med 2,2 öre lägre skatt 2029 än med indexering – cirka 550 kronor om året för en villa med 20 000 kWh.",
      "Någon sänkning av själva elskatten eller momsen är inte beslutad. Svenska kraftnät ska den 14 januari föreslå hur flaskhalsintäkter kan återföras till elnätskunderna.",
    ],
    sections: [
      {
        h2: "Slopad indexering av elskatten: det här sa Carl-Oskar Bohlin i SVT:s Agenda",
        body: [
          "Energiminister Carl-Oskar Bohlin (M) gav beskedet i en intervju i SVT:s Agenda söndagen den 13 december. ”Det jag kan berätta här ikväll är att regeringen kommer att ta bort indexeringen av elskatten”, sa han, enligt TV4 Nyheterna. Han kallade indexeringen ”i grunden stötande” i ett läge där hushåll och företag går på knäna, enligt TT.",
          "”Vi kommer att så snabbt som möjligt ta initiativ att slopa den här indexeringen för att få bort den från bordet. Sedan är vi öppna för att diskutera beskattningen av el på bredden”, sa Bohlin, enligt TT.",
          "Beskedet kom fyra dagar efter att riksdagen hade antagit budgeten för 2027. M, KD och L föreslog i sin budgetmotion att indexeringen skulle slopas från den 1 januari 2027, och SD föreslog samma sak i sin motion. Ändå kom det inte med i budgeten, som byggde på den förra regeringens övergångsbudget. Därför höjs elskatten vid årsskiftet, som vi skrev den 12 december.",
        ],
      },
      {
        h2: "När slopas indexeringen – och vad blir den nya elskatten 2027?",
        body: [
          "Från den 1 januari 2027 är energiskatten på el 36,2 öre per kilowattimme, enligt Skatteverket. Med moms blir det 45,25 öre. Enligt lagen om skatt på energi räknas skatten om efter inflationen varje år, och regeringen fastställer nästa års nivå före utgången av november. Slopas indexeringen blir skatten i stället 36,0 öre, samma som i år, eller 45 öre med moms.",
          "För att 36,0 öre ska gälla måste riksdagen ändra lagen. Det var vad Finansdepartementet föreslog i mars, i promemorian Slopad indexering av energiskatten på el: indexeringen skulle tas bort och 36,0 öre skrivas in direkt i lagen från den 1 januari 2027. Förslaget skickades på remiss men kom inte med i budgeten.",
          "I de citat från intervjun som TT, TV4 och Tidningen Energi har återgett ger Bohlin inget datum. Regeringen har inte sagt när ett lagförslag kommer eller från vilken dag en ändring ska gälla. Tills riksdagen har ändrat lagen gäller 36,2 öre från den 1 januari.",
          "Hur förslaget ska läggas fram är inte heller klart. Ändringar i statens budget under året görs i ändringsbudgetar. SD, som röstade för budgeten, har sagt att partiet vill förhandla med regeringen om en extra ändringsbudget efter nyår, enligt TV4 Nyheterna. ”Så kan man komma tillbaka i början på nästa år, med en extra ändringsbudget”, sa SD:s ekonomisk-politiske talesperson Henrik Vinge inför budgetomröstningen.",
        ],
      },
      {
        h2: "Hur mycket ska elskatten sänkas? 50 kronor nästa år – och mer på sikt",
        body: [
          "Slopas indexeringen blir elskatten 0,2 öre lägre per kilowattimme 2027 än den nivå som annars gäller, eller 0,25 öre med moms. Jämfört med i år blir den oförändrad. Villaägarnas riksförbund har räknat på vad det betyder per år med moms: 5 kronor vid 2 000 kilowattimmar, 12,50 kronor vid 5 000, 25 kronor vid 10 000 och 50 kronor för en villa med elvärme som använder 20 000 kilowattimmar, enligt TV4 Nyheterna.",
          "Indexeringen följer inflationen varje år, så skillnaden blir större med tiden. I promemorian från mars räknade Finansdepartementet med att skatten utan indexering blir 0,9 öre lägre 2028 och 2,2 öre lägre 2029 än med fortsatt indexering. För ett hushåll som använder 10 000 kilowattimmar om året motsvarar det 113 kronor 2028 och 275 kronor 2029, med moms. För en villa som använder 20 000 kilowattimmar blir det ungefär dubbelt så mycket, cirka 225 respektive 550 kronor.",
          "Siffrorna bygger på en prognos för inflationen och kan bli andra. För 2027 räknade promemorian med en skillnad på 0,1 öre, men höjningen blev 0,2 öre.",
          "Hur mycket tjänar staten på elskatten? I regeringens beräkning av statens inkomster för 2027 ger skatten på elektrisk kraft 27,9 miljarder kronor, utan moms, enligt finansutskottets betänkande om budgeten. Att slopa indexeringen kostar staten omkring 1,8 miljarder kronor om året på sikt, enligt Finansdepartementets beräkning i mars.",
        ],
      },
      {
        h2: "När sänks elskatten? Krav på mer – men inget beslut",
        body: [
          "Regeringen har inte beslutat om någon sänkning av själva skattesatsen. ”Vi är öppna för att diskutera beskattningen av el på bredden. Vårt ingångsvärde är att få ner skatten på el, men den diskussionen måste föras brett i riksdagen”, sa Bohlin i Agenda, enligt Tidningen Energi.",
          "Villaägarnas riksförbund välkomnar beskedet men vill att elskatten sänks till EU:s miniminivå, som är runt ett öre per kilowattimme. ”Vi välkomnar att man tar bort indexeringen, men det vore fullständigt huvudlöst att i det här akuta läget höja energiskatten”, säger förbundets chefsekonom Helen Forslind till TV4 Nyheterna. Förbundet vill också bredda elstödet så att det kompenserar för momsen och sänka gränsen för när stödet betalas ut.",
          "Energiföretagen Sverige vill att regeringen tillfälligt sänker både energiskatten och momsen på el. Det vore ”en administrativt enkel och snabb åtgärd jämfört med elkompensationsstöd där utbetalning sker långt i efterhand”, säger Erik Thornström, ansvarig för styrmedel och skatter, i ett pressmeddelande. Regeringen har inte lagt fram något förslag om sänkt moms på el.",
          "Socialdemokraternas partiledare Magdalena Andersson har krävt att höjningen dras tillbaka och att elskatten sänks. ”Svenska hushåll ska inte betala mer i skatt mitt i en elpriskris. Sänk elskatten”, sa hon till Expressen, enligt TV4 Nyheterna. Flera EU-länder har sänkt elskatten till EU:s miniminivå, enligt TT, och EU:s energikommissionär Dan Jørgensen har uppmanat medlemsländerna att sänka elbeskattningen, enligt Energiföretagen.",
        ],
      },
      {
        h2: "Vad händer härnäst?",
        body: [
          "I samma intervju sa Bohlin att Svenska kraftnät den 14 januari ska lämna förslag på hur delar av flaskhalsintäkterna kan återföras till elnätskunderna. ”Vi har ett brev från EU:s energikommissionär som ger oss tolkningsutrymme att pröva en modell där vi återför delar av flaskhalsintäkterna till elnätskunderna”, sa han, enligt Tidningen Energi. Han räknar med att pengar kan återföras till elnätskunderna i södra Sverige och att en del ska användas till ny elproduktion. Hur mycket det kan bli för ett hushåll är inte klart.",
        ],
        bullets: [
          "1 januari 2027: elskatten blir 36,2 öre per kWh, 45,25 öre med moms.",
          "14 januari 2027: Svenska kraftnät lämnar förslag om flaskhalsintäkterna.",
          "Efter nyår: SD vill förhandla om en extra ändringsbudget. För slopad indexering finns inget datum.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Beskedet om indexeringen märks knappt i plånboken: 50 kronor om året för en villa som använder 20 000 kilowattimmar. Hela elskatten för samma villa blir 9 050 kronor med moms 2027 med indexering och 9 000 kronor utan. Elpriset betyder mycket mer. Är elpriset 10 öre högre per kilowattimme kostar det samma villa 2 500 kronor mer om året, med moms.",
          "Elskatten tas bara ut på el du köper. Solel som du producerar och använder själv är fri från energiskatt om anläggningen är under 500 kilowatt, enligt Skatteverket. Varje egen kilowattimme du använder sparar därför 45,25 öre i skatt och moms 2027, eller 45 öre om skatten blir 36,0 öre, utöver det du sparar på elpriset.",
          "Skulle elskatten sänkas kraftigt blir elräkningen lägre för alla, men då minskar också värdet av egen solel per kilowattimme. Med en skatt på ett öre per kilowattimme skulle villan med 20 000 kilowattimmar betala 250 kronor om året i elskatt med moms, och varje egen kilowattimme skulle spara 44 öre mindre i skatt och moms än 2027. Något beslut om en sådan sänkning finns inte.",
          "Ett batteri ändrar inte skatten per kilowattimme. Men lagrar det din egen solel till kvällen slipper du köpa den kilowattimmen, och då slipper du också skatten på den.",
        ],
        bullets: [
          "Elskatt från 1 januari 2027: 36,2 öre per kWh, 45,25 öre med moms.",
          "Om indexeringen slopas: 36,0 öre, 45 öre med moms.",
          "Skillnad 2027: 50 kronor om året vid 20 000 kWh.",
          "När: inget datum. Riksdagen måste ändra lagen.",
          "Sänkt elskatt eller sänkt moms på el: inga beslut.",
        ],
      },
    ],
    faq: [
      {
        q: "När slopas indexeringen av elskatten?",
        a: "Det finns inget datum. Energiminister Carl-Oskar Bohlin sa i SVT:s Agenda den 13 december att regeringen så snabbt som möjligt ska ta initiativ till att slopa indexeringen. Det kräver att riksdagen ändrar lagen om skatt på energi. Tills dess gäller 36,2 öre per kilowattimme från den 1 januari 2027.",
      },
      {
        q: "Vad blir den nya elskatten 2027?",
        a: "36,2 öre per kilowattimme utan moms och 45,25 öre med moms från den 1 januari 2027, enligt Skatteverket. Slopas indexeringen blir den 36,0 öre, eller 45 öre med moms. I vissa kommuner i norra Sverige är skatten 9,6 öre lägre per kilowattimme.",
      },
      {
        q: "Hur mycket ska elskatten sänkas?",
        a: "Med 0,2 öre per kilowattimme jämfört med den nivå som annars gäller 2027, om indexeringen slopas. Det motsvarar 50 kronor om året med moms för en villa som använder 20 000 kilowattimmar. Jämfört med i år blir skatten oförändrad, 36,0 öre. Någon större sänkning är inte beslutad.",
      },
      {
        q: "När sänks elskatten?",
        a: "Det finns inget beslut om att sänka elskatten. Bohlin säger att regeringen vill få ner skatten på el men att frågan måste diskuteras brett i riksdagen. Villaägarnas riksförbund vill sänka skatten till EU:s miniminivå, och Socialdemokraterna har krävt sänkt elskatt.",
      },
      {
        q: "Blir det sänkt moms på el?",
        a: "Regeringen har inte lagt fram något förslag om sänkt moms på el. Energiföretagen Sverige vill att regeringen tillfälligt sänker både energiskatten och momsen, och Villaägarnas riksförbund vill att elstödet också ska kompensera för momsen.",
      },
    ],
  },
  "sankt-elskatt-2027-elskatten-hojs-36-2-ore": {
    tldr: [
      "En villa som använder 20 000 kWh om året betalar cirka 50 kronor mer 2027. Hela elskatten blir då 9 050 kronor om året, med moms.",
      "M, KD, L och SD föreslog i sina budgetmotioner att uppräkningen skulle stoppas, och S, V och MP ställde sig bakom det. Ändå kom det inte med i budgeten som klubbades den 9 december.",
      "Solel som du producerar själv är fri från energiskatt. Varje egen kilowattimme du använder sparar 45,25 öre i skatt och moms 2027, utöver elpriset.",
    ],
    sections: [
      {
        h2: "Elskatten höjs 2027: så mycket blir det",
        body: [
          "Från den 1 januari 2027 är energiskatten på el 36,2 öre per kilowattimme, enligt Skatteverket. I år är den 36,0 öre. Med 25 procent moms blir det 45,25 öre per kilowattimme, mot 45 öre i dag. Regeringen har fastställt den nya nivån i en förordning, enligt Nyheter24.",
          "I kronor är höjningen liten. Ett hushåll som använder 20 000 kilowattimmar om året betalar cirka 50 kronor mer, och med 10 000 kilowattimmar blir det cirka 25 kronor. I vissa kommuner i norra Sverige är skatten 9,6 öre lägre per kilowattimme. Där blir den 26,6 öre 2027, eller 33,25 öre med moms.",
          "När vi skrev om budgetläget i oktober var nivån för 2027 inte fastställd, men utan nya beslut skulle skatten räknas upp till omkring 36,2 öre. Så blev det.",
        ],
      },
      {
        h2: "Hur mycket är elskatten – och hur mycket har den höjts sedan 2022?",
        body: [
          "Elskatten heter formellt energiskatt på el och tas ut för varje kilowattimme du köper. Momsen läggs på ovanpå. En villa som använder 20 000 kilowattimmar om året betalar 9 050 kronor i elskatt med moms 2027.",
          "Sedan 2022 har skatten först stigit och sedan sänkts. Från 2022 till 2025 steg den med sammanlagt 7,9 öre, till 43,9 öre. Den 1 januari 2026 sänktes den med nästan 20 procent, till 36,0 öre, enligt regeringen. Jämfört med 2022 är elskatten 2027 alltså 0,2 öre högre. Så här har skattesatsen sett ut utan moms, enligt Skatteverket:",
        ],
        bullets: [
          "2022: 36,0 öre per kWh",
          "2023: 39,2 öre per kWh",
          "2024: 42,8 öre per kWh",
          "2025: 43,9 öre per kWh",
          "2026: 36,0 öre per kWh",
          "2027: 36,2 öre per kWh, 45,25 öre med moms",
        ],
      },
      {
        h2: "Vad är indexering av elskatten – och varför stoppades den inte i budgeten?",
        body: [
          "Indexeringen betyder att skatten räknas om varje år efter hur priserna i samhället har ändrats. Enligt lagen om skatt på energi jämförs prisläget i juni med juni året innan, och regeringen ska före utgången av november fastställa nästa års skatt i en förordning. Det är den regeln som ger 36,2 öre 2027.",
          "I mars 2026 föreslog den dåvarande regeringen att indexeringen skulle slopas för gott, så att 36,0 öre skulle gälla även efter årsskiftet. Enligt promemorian leder indexeringen annars till fortsatt ökade elkostnader. Förslaget skickades på remiss, men övergångsbudgeten som regeringen lade fram efter valet innehöll det inte.",
          "Flera partier ville stoppa uppräkningen. M, KD och L föreslog i sin budgetmotion att indexeringen skulle slopas från den 1 januari 2027, och Sverigedemokraterna föreslog samma sak i sin motion. S, V och MP ställde sig bakom förslaget i sin gemensamma reservation i finansutskottet och räknade med att det skulle minska skatteintäkterna med 200 miljoner kronor 2027.",
          "Men förslaget fanns inte med i finansutskottets förslag, och riksdagen avslog motionernas förslag om skatteändringar. Den 9 december röstade riksdagen för utskottets förslag om budgetens ramar med 176 röster mot 136. M, KD, L, C och SD röstade ja, och S, V och MP röstade nej. Uppräkningen gäller därför som vanligt.",
        ],
      },
      {
        h2: "Blir det sänkt elskatt 2027? Det här säger partierna",
        body: [
          "Det finns inget beslut om sänkt elskatt för 2027. Skattesatsen står i lagen om skatt på energi, och för att ändra den krävs att riksdagen beslutar om en lagändring.",
          "Socialdemokraternas partiledare Magdalena Andersson kräver att regeringen backar från uppräkningen och sänker elskatten. ”Svenska hushåll ska inte betala mer i skatt mitt i en elpriskris. Sänk elskatten”, sa hon i en intervju med Expressen, enligt TT. Hon vill också att flaskhalsintäkterna betalas tillbaka till familjer och företag och att regeringen lägger fram ett krispaket mot de höga elpriserna inom en vecka.",
          "Energiminister Carl-Oskar Bohlin (M) har inte lovat någon sänkning. ”Jag har inga nya skattebesked att ge här i dag. Mitt fokus just nu är att se till att vi kan använda flaskhalsintäkter på ett rimligt sätt”, sa han den 10 december på väg in till sitt första EU-möte som energiminister, enligt TT. Han påpekade att den förra regeringen sänkte elskatten med ungefär 20 procent. På X har han skrivit att hans fulla fokus är ”att mildra situationen på kort sikt genom att försöka ta kontroll över flaskhalsintäkter”.",
          "Det finns också röster för en sänkning i hans eget parti. Carl Johan Sonesson (M), regionstyrelsens ordförande i Skåne, vill se akuta åtgärder i vinter och tycker att en sänkt elskatt vore ett enkelt och snabbt sätt att få ner kostnaderna, enligt TT.",
        ],
      },
      {
        h2: "Elskatt i Europa: EU:s miniminivå och elskatten i Danmark",
        body: [
          "EU:s energiskattedirektiv sätter en lägsta skatt på el: 1 euro per megawattimme för el som inte används yrkesmässigt, som hushållens, och 0,5 euro för yrkesmässig användning. För hushållen motsvarar det 0,1 eurocent per kilowattimme, runt ett öre, enligt TT. Den svenska elskatten på 36,2 öre ligger alltså långt över miniminivån.",
          "Danmark har sänkt sin elafgift till 0,8 danska öre per kilowattimme från den 1 januari 2026 till den 31 december 2027, enligt danska Skattestyrelsen. Sänkningen är tillfällig.",
          "Energiföretagen Sverige kritiserar att skatten fortsätter att räknas upp. ”De successiva uppräkningarna av energiskatten på el gör att Sverige fortsätter ligga bland de länder i Europa med högst energiskatt på el”, säger Erik Thornström, ansvarig för skatter och styrmedel, enligt Nyheter24.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Höjningen 2027 märks knappt: cirka 50 kronor om året för en villa som använder 20 000 kilowattimmar. Elpriset betyder mycket mer. Är elpriset 10 öre högre per kilowattimme kostar det samma villa 2 500 kronor mer om året, med moms.",
          "Elskatten tas bara ut på el du köper. Har du en solcellsanläggning under 500 kilowatt behöver du inte betala energiskatt på elen du producerar, enligt Skatteverket, och en anläggning på ett villatak blir inte så stor. Varje kilowattimme egen solel som du använder i stället för att köpa sparar därför 45,25 öre i skatt och moms 2027, utöver det du sparar på själva elpriset.",
          "Ett batteri ändrar inte skatten per kilowattimme, den är densamma alla timmar. Men lagrar batteriet din egen solel till kvällen slipper du köpa den kilowattimmen, och då slipper du också skatten på den.",
        ],
        bullets: [
          "Elskatt per kWh 2027: 36,2 öre utan moms.",
          "Elskatt inkl. moms 2027: 45,25 öre per kWh.",
          "Höjning: cirka 50 kronor om året vid 20 000 kWh.",
          "Sänkt elskatt 2027: inget beslut. S kräver en sänkning, regeringen har inga nya besked.",
          "Egen solel som du använder själv: ingen energiskatt.",
        ],
      },
    ],
    faq: [
      {
        q: "Blir det sänkt elskatt 2027?",
        a: "Det finns inget beslut om det. Elskatten höjs till 36,2 öre per kilowattimme den 1 januari 2027. Socialdemokraterna kräver en sänkning, och energiminister Carl-Oskar Bohlin säger att han inte har några nya skattebesked. En sänkning kräver att riksdagen ändrar lagen om skatt på energi.",
      },
      {
        q: "Hur mycket är elskatten 2027?",
        a: "36,2 öre per kilowattimme utan moms och 45,25 öre med moms. I vissa kommuner i norra Sverige är den 26,6 öre, eller 33,25 öre med moms.",
      },
      {
        q: "Hur mycket har elskatten höjts sedan 2022?",
        a: "Med 0,2 öre per kilowattimme, räknat från 2022 till 2027. Skatten var 36,0 öre 2022 och räknades upp till 43,9 öre 2025. Den 1 januari 2026 sänktes den till 36,0 öre, och 2027 blir den 36,2 öre.",
      },
      {
        q: "Vad är indexering av elskatten?",
        a: "Att skatten räknas om varje år efter hur konsumentprisindex har ändrats från juni till juni. Regeringen fastställer nästa års nivå före utgången av november. Flera partier har föreslagit att indexeringen ska slopas, men något beslut om det finns inte.",
      },
      {
        q: "Vad är EU:s miniminivå för elskatt?",
        a: "1 euro per megawattimme för el som hushåll använder och 0,5 euro för yrkesmässig användning, enligt EU:s energiskattedirektiv. För hushållen är det runt ett öre per kilowattimme. I Danmark är elafgiften 0,8 danska öre per kilowattimme under 2026 och 2027.",
      },
    ],
  },
  "vem-ar-energiminister-carl-oskar-bohlin-svar-vinter-elpriser": {
    tldr: [
      "Bohlin är jurist och var minister för civilt försvar från 2022. I samma departement blev Emma Ytterell (C) miljö- och klimatminister och Elisabeth Thand Ringqvist (C) näringsminister.",
      "Regeringsförklaringen: kärnkraftsutbyggnaden fortsätter, havsbaserad vindkraft ses som ett viktigt kraftslag och alla fossilfria kraftslag ska få bättre förutsättningar.",
      "Riksdagen sa ja till budgeten för 2027, med cirka 2 miljarder kronor till elstöd, den 9 december. Hur stödet ska se ut, och om det blir mer, är inte beslutat.",
    ],
    sections: [
      {
        h2: "Vem är Sveriges energiminister?",
        body: [
          "Carl-Oskar Bohlin (M). Fredagen den 4 december lämnade statsminister Ulf Kristersson regeringsförklaringen till riksdagen och berättade vilka statsråd som ingår i den nya regeringen. Bohlin blev energiminister och tog över energipolitiken efter Ebba Busch (KD), som var energi- och näringsminister och nu blir utrikesminister.",
          "Bohlin är jurist och har varit minister för civilt försvar sedan 2022, enligt Energiföretagens tidning Energi. Han har också varit ordförande i riksdagens näringsutskott och var en kort tid Moderaternas talesperson i energifrågor före valet 2022. Som minister för civilt försvar hade han bland annat beredskapen i elförsörjningen på sitt bord.",
          "Energifrågorna hör till Klimat- och näringslivsdepartementet. Där blev Emma Ytterell (C) ny miljö- och klimatminister och Centerpartiets partiledare Elisabeth Thand Ringqvist ny näringsminister och vice statsminister.",
        ],
      },
      {
        h2: "Vad säger regeringen om elpriserna?",
        body: [
          "”I Sverige står vi inför en vinter som kan ge rekordhöga elpriser”, sa Ulf Kristersson i regeringsförklaringen. Samma dag skrev Bohlin på X att den stora uppgiften är att komma bort från det som den dagen syntes i ”absurda elpriser i södra delen av landet”. Han skrev också att ”ledtiderna är långa”, enligt tidningen Energi.",
          "I SVT:s Aktuellt den 8 december sa han: ”Allting talar för att vi står inför en mycket, mycket svår vinter i Sverige och på de europeiska energimarknaderna.” Han sa också att ”på kort sikt så kommer vi behöva stötta svenska elkonsumenter så att vi tar oss igenom den här vintern”, enligt TV4. Vänsterpartiets partiledare Nooshi Dadgostar, som debatterade mot honom, kallade läget en elpriskris och inte en elkris.",
          "Elpriset i södra Sverige har varit högt i december. Under 1–9 december var snittpriset 2,90 kronor per kilowattimme i elområde 4 och 1,87 kronor i elområde 3, utan moms, enligt Nord Pool. I elområde 1 och 2 var snittet 0,25 respektive 0,23 kronor.",
        ],
      },
      {
        h2: "Vad är regeringens energipolitik? Det här står i regeringsförklaringen 2026",
        body: [
          "Regeringsförklaringen ger riktningen men få detaljer. Enligt Ny Teknik säger den inte vad målet för fordonen ska vara eller om havsvinden ska få statligt stöd, och en skrivning om breda energipolitiska samtal, som fanns i en tidigare överenskommelse mellan de fyra partierna, har tagits bort.",
          "Det här står om energi och klimat:",
        ],
        bullets: [
          "Den planerade utbyggnaden av ny kärnkraft fortsätter.",
          "Havsbaserad vindkraft ses framöver som ett viktigt kraftslag för att nå energi- och klimatmålen.",
          "Alla fossilfria kraftslag ska ges bättre förutsättningar, och den småskaliga vattenkraften ska värnas.",
          "Möjligheterna till energieffektivisering och omställning ska stärkas.",
          "Ett elektrifieringsmål för nyförsäljning av fordon införs, liksom en breddad elbilspremie.",
        ],
      },
      {
        h2: "Vad är beslutat om elstöd – och vad är öppet?",
        body: [
          "Cirka två miljarder kronor till elstöd ingår i budgeten för 2027, enligt TT, och pengarna ska täcka upp för höga elpriser i vinter. Riksdagen sa ja till budgetens ramar onsdagen den 9 december. Hur stödet ska räknas och vem som får det är inte beslutat. Det gick vi igenom den 6 december.",
          "Det nuvarande högkostnadsskyddet gäller till och med december. Hushållen får stöd för den del av månadens snittpris som ligger över 1,50 kronor per kilowattimme, för 90 procent av förbrukningen. Med snittet hittills i december skulle det bli stöd i elområde 3 och 4, men det är hela månadens snitt som avgör.",
          "Oppositionen vill gå längre. Socialdemokraterna vill att Svenska kraftnät ”utan dröjsmål” ska återföra flaskhalsintäkter till hushåll och företag och att riksdagen beslutar om det i december. Vid årsskiftet 2025/2026 hade Svenska kraftnät drygt 85 miljarder kronor i flaskhalsintäkter, enligt Energiföretagen.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Regeringsbytet ändrar inte din elräkning i vinter. Det som påverkar den är elpriset, ditt elavtal och högkostnadsskyddet, som betalas ut i efterhand: stödet för oktober–december kommer under vårvintern 2027, enligt regeringen.",
          "Regeringens långsiktiga linje, mer kärnkraft och havsbaserad vindkraft, tar lång tid att bygga. Fram till dess beskriver Bohlin själv elpriset som ”beroende av vädrets nycker och kontinentens prissättning”. Det du kan påverka är när du använder el: med ett elavtal som följer timmen eller kvarten lönar det sig att lägga till exempel varmvatten och elbilsladdning på de billigare timmarna.",
        ],
        bullets: [
          "Energiminister: Carl-Oskar Bohlin (M) sedan 4 december 2026.",
          "Elstödet i budgeten för 2027: cirka 2 miljarder kronor, regler inte beslutade.",
          "Högkostnadsskyddet: gäller till och med december, stöd över 1,50 kr/kWh.",
          "December hittills: 2,90 kr/kWh i elområde 4 och 1,87 kr/kWh i elområde 3 (1–9 december).",
        ],
      },
    ],
    faq: [
      {
        q: "Vem är energiminister i Sverige?",
        a: "Carl-Oskar Bohlin (M) är energiminister sedan den 4 december 2026. Han hör till Klimat- och näringslivsdepartementet och var tidigare minister för civilt försvar.",
      },
      {
        q: "Vem var förra energiministern?",
        a: "Ebba Busch (KD), som var energi- och näringsminister i den förra regeringen. I den nya regeringen är hon utrikesminister.",
      },
      {
        q: "Vad står det om energi i regeringsförklaringen 2026?",
        a: "Att den planerade utbyggnaden av ny kärnkraft fortsätter, att havsbaserad vindkraft ses som ett viktigt kraftslag, att alla fossilfria kraftslag ska ges bättre förutsättningar och att den småskaliga vattenkraften ska värnas. Regeringsförklaringen inleds med att Sverige står inför en vinter som kan ge rekordhöga elpriser.",
      },
      {
        q: "Vad gör regeringen åt elpriserna?",
        a: "På kort sikt finns cirka 2 miljarder kronor till elstöd i budgeten för 2027, och Bohlin säger att elkonsumenterna behöver stöd för att ta sig igenom vintern. På längre sikt vill regeringen bygga ut kärnkraften och ser havsbaserad vindkraft som viktig. Några ytterligare åtgärder har inte presenterats.",
      },
    ],
  },
  "nytt-elstod-2027-budgeten-2-miljarder-riksdagen-9-december": {
    tldr: [
      "M, KD och L vill förlänga elstödet under första halvåret 2027. SD vill ha modellen från januari–februari 2026, ett fast belopp per kWh som då var 14–29 öre beroende på elområde.",
      "För november blir stödet 35 öre per kWh i elområde 3 och 1,14 kr i elområde 4. December ligger hittills över gränsen på 1,50 kr i båda områdena.",
      "Försäkringskassan betalar oktober–december samlat under vårvintern 2027, utan ansökan. Ett stöd för 2027 har ännu varken regler eller utbetalningsdag.",
    ],
    sections: [
      {
        h2: "Nytt elstöd 2027: det här står i budgetuppgörelsen",
        body: [
          "Fredagen den 4 december enades M, KD, L och SD om att ställa sig bakom övergångsbudgeten, med tillägg på omkring tre miljarder kronor. Cirka två miljarder av dem är ett elstöd till hushållen och 700 miljoner kronor går till billigare jordbruksdiesel. Enligt SD:s ekonomisk-politiska talesperson Henrik Vinge ingår också några mindre poster av mer teknisk karaktär. Centerpartiet var inte med när uppgörelsen togs fram.",
          "Dagen efter, lördagen den 5 december, meddelade finansminister Elisabeth Svantesson (M) att regeringspartierna är överens om en budget. ”De fyra samarbetspartiernas budget innehåller bland annat ett elstöd till hushåll som är pressade av höga elpriser, och vi stöttar det svenska jordbruket med sänkt skatt på jordbruksdiesel”, skrev hon i ett uttalande till TV4 Nyheterna. Regeringen med M, KD, L och C hade tillträtt dagen innan.",
          "Riksdagens beslut den 9 december visar att båda tilläggen kom med. Ramen för utgiftsområde 21 Energi blev 2 000 miljoner kronor högre än i övergångsbudgeten, och nedsättningen av skatten på jordbruksdiesel förlängs och utökas under 2027.",
          "När vi skrev om elstödet den 21 november fanns inga pengar för 2027. Övergångsbudgeten förlängde inte högkostnadsskyddet, och på regeringens sida om skyddet står det fortfarande att ett beslut för 2027 saknas. Det är tillägget i uppgörelsen som öppnar för ett nytt stöd.",
        ],
      },
      {
        h2: "När röstar riksdagen om budgeten? Beslutet kom den 9 december",
        body: [
          "Riksdagen röstade onsdagen den 9 december och sa ja till finansutskottets förslag om budgetens ramar för 2027. Elstödet ligger i utgiftsområde 21 Energi, på anslaget för energistöd, och ramen för området blev 2 000 miljoner kronor högre än i regeringens övergångsbudget. M, KD och L motiverade ökningen i sin budgetmotion med ett förlängt elstöd under första halvåret 2027.",
          "S, MP och V har tillsammans fler mandat än regeringen, enligt TT, så budgeten behövde SD:s stöd för att gå igenom. Det stödet kom med uppgörelsen den 4 december.",
          "Riksdagens ja betyder att pengarna finns i budgeten, inte att stödet är klart. I nästa steg beslutar riksdagen om anslagen inom varje utgiftsområde. Tidigare elstöd har regeringen reglerat i förordningar, till exempel förordningen (2026:502) om elstöd för januari–februari 2026, och några regler för ett stöd 2027 finns inte ännu. SD vill dessutom förhandla om en större budget i början av nästa år, enligt Henrik Vinge.",
        ],
      },
      {
        h2: "Hur mycket blir nya elstödet? Två modeller på bordet",
        body: [
          "Det är inte bestämt. Uppgörelsen anger en summa, cirka två miljarder kronor, men inte hur stödet ska räknas eller hur mycket varje hushåll får. Enligt Nu.se krävs ytterligare beslut innan hushållen kan räkna ut sin ersättning.",
          "M, KD och L skriver i sin budgetmotion att anslaget ska ökas ”för att möjliggöra finansieringen av ett förlängt elstöd under det första halvåret 2027”. Pengarna ska kunna användas om Svenska kraftnäts arbete med att återföra kapacitetsavgifter till nätkunderna dröjer. Någon modell för stödet beskrivs inte.",
          "SD vill i sin motion om utgiftsområde 21 Energi att stödet utformas enligt förordningen (2026:502) om elstöd till konsumenter för januari och februari 2026. Den gav ett fast belopp för varje kilowattimme som användes under de två månaderna: 14 öre i elområde 1 och 2, 26 öre i elområde 3 och 29 öre i elområde 4. Stöd gavs för högst 10 000 kilowattimmar per uttagspunkt, och pengarna gick till den som stod på elnätsavtalet den 28 februari.",
          "Källorna beskriver SD:s modell olika. Nu.se skriver att den innebär stöd när månadssnittet i ett elområde går över 1,50 kronor per kilowattimme, för 90 procent av förbrukningen. Det är högkostnadsskyddets modell, som gäller i höst. Förordningen som SD hänvisar till gav i stället ett fast belopp per kilowattimme, oavsett månadens snittpris.",
          "Räkneexempel med 2026 års belopp: ett hushåll i elområde 3 som använde 4 000 kilowattimmar i januari och februari fick 1 040 kronor, och i elområde 4 blev det 1 160 kronor. Vilka belopp som skulle gälla 2027 är inte bestämt.",
        ],
      },
      {
        h2: "Elstöd december 2026: högkostnadsskyddet gäller året ut",
        body: [
          "Högkostnadsskyddet gäller till och med december. Stöd ges för den del av månadens snittpris som ligger över 1,50 kronor per kilowattimme, för 90 procent av de kilowattimmar hushållet har använt, och moms ingår inte.",
          "I november blev snittpriset cirka 1,85 kronor i elområde 3 och 2,64 kronor i elområde 4. Stödet blir därför 35 öre per kilowattimme i elområde 3 och 1,14 kronor i elområde 4. Ett hushåll som använde 2 000 kilowattimmar i november får stöd för 1 800 av dem: cirka 630 kronor i elområde 3 och cirka 2 050 kronor i elområde 4. I elområde 1 och 2 blev snittet 0,54 kronor, och där blir det inget stöd.",
          "December har börjat dyrt. Under 1–6 december är snittet 1,93 kronor i elområde 3 och 3,04 kronor i elområde 4, enligt Nord Pools dygnspriser. Den 4 december var dygnssnittet 5,44 kronor i elområde 4. Det är snittet för hela månaden som avgör, så det går inte att säga säkert ännu om december ger stöd.",
          "Försäkringskassan betalar ut stödet för oktober, november och december samlat under vårvintern 2027. Har du anmält kontouppgifter till Försäkringskassan vid tidigare stöd behöver du inte göra något.",
        ],
      },
      {
        h2: "Kan elstödet betalas med flaskhalspengar?",
        body: [
          "Det blir svårt efter EU:s besked. Onsdagen den 2 december enades Europaparlamentet och rådet om den sista delen av EU:s nätpaket. Flaskhalsinkomster som uppstår mellan elområden inom ett land undantas från kravet att användas till gränsöverskridande elnätsprojekt, så Sverige får behålla dem. Men förslaget om att få använda flaskhalsinkomster till att kompensera elkunder för höga elpriser kom inte med.",
          "Därför finns EU:s begränsningar kvar, och det är svårt att betala elstöd direkt med flaskhalspengarna. Svenska kraftnät bedömer enligt Företagarna att det finns en öppning i dagens regelverk för återbetalningar till elanvändare som drabbas hårt av höga elpriser, men hur en sådan återföring skulle gå till är inte klarlagt. Det var den frågan vi skrev om den 18 november.",
          "M, KD och L:s två miljarder är tänkta att användas om återföringen av kapacitetsavgifter dröjer. SD vill att regeringen ber EU-kommissionen om att få använda flaskhalsintäkter till elstödet, och lyckas det ska de två miljarderna i stället gå till att sänka elskatten 2027.",
          "M, KD och L föreslog i sin budgetmotion också att den årliga indexeringen av elskatten slopas, så att dagens 36,0 öre per kilowattimme fortsätter gälla. Det kom inte med i budgeten som riksdagen sa ja till, så elskatten räknas upp som vanligt vid årsskiftet. Det skrev vi om den 12 december.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Räkna inte med elstödet när du räknar på din elkostnad. Pengarna kommer i efterhand, och hur ett stöd för 2027 ska räknas är inte bestämt. Med högkostnadsskyddets modell betalar du dessutom själv hela elpriset upp till 1,50 kronor per kilowattimme, och stödet täcker inte momsen.",
          "När priset är högt skiljer det mycket mellan dygnets timmar. Den 4 december kostade elen på elbörsen i elområde 4 mellan 2,88 och 8,38 kronor per kilowattimme utan moms, beroende på kvart, enligt Nord Pool. Med ett elavtal där priset följer timmen eller kvarten lönar det sig att flytta förbrukning, som varmvatten och elbilsladdning, till de billigare timmarna. Ett batteri kan göra samma sak automatiskt.",
        ],
        bullets: [
          "Elstöd 2027: cirka 2 miljarder kronor i budgeten, som riksdagen sa ja till den 9 december. Regler och belopp är inte beslutade.",
          "November 2026: 35 öre per kWh i stöd i elområde 3 och 1,14 kr i elområde 4, för 90 procent av förbrukningen.",
          "December 2026: stöd om månadens snittpris går över 1,50 kr per kWh. Hittills 1,93 kr i elområde 3 och 3,04 kr i elområde 4.",
          "Utbetalning: oktober–december samlat under vårvintern 2027, via Försäkringskassan.",
        ],
      },
    ],
    faq: [
      {
        q: "När betalas elstödet ut 2027?",
        a: "Stödet för oktober, november och december 2026 betalar Försäkringskassan ut samlat under vårvintern 2027, och man behöver inte söka. För ett nytt elstöd 2027 finns ingen utbetalningsdag ännu, eftersom reglerna inte är beslutade.",
      },
      {
        q: "Hur mycket blir nya elstödet?",
        a: "Det är inte bestämt. Budgetuppgörelsen avsätter cirka 2 miljarder kronor till elstöd 2027 men säger inte hur mycket varje hushåll får. SD vill använda modellen från januari–februari 2026, som gav 14–29 öre per kilowattimme beroende på elområde.",
      },
      {
        q: "Blir det elstöd för december 2026?",
        a: "Det avgörs av december månads snittpris. Går det över 1,50 kronor per kilowattimme i ett elområde får hushållen där stöd för december. Under 1–6 december var snittet 1,93 kronor i elområde 3 och 3,04 kronor i elområde 4.",
      },
      {
        q: "När röstar riksdagen om budgeten?",
        a: "Riksdagen röstade onsdagen den 9 december och sa ja till budgetens ramar för 2027. Ramen för energiområdet blev 2 000 miljoner kronor högre än i övergångsbudgeten, men reglerna för ett elstöd 2027 är ännu inte beslutade.",
      },
      {
        q: "Finns det elstöd i övergångsbudget för 2027?",
        a: "Nej. Övergångsbudgeten förlängde inte högkostnadsskyddet efter 2026. Elstödet på cirka 2 miljarder kronor är ett tillägg som M, KD, L och SD enades om den 4 december, och det kom med när riksdagen sa ja till budgetens ramar den 9 december.",
      },
    ],
  },
  "hur-mycket-hojs-elnatsavgiften-2027-vattenfall-ellevio": {
    tldr: [
      "Hos Vattenfall går den fasta avgiften för 20 A från 8 085 till 8 495 kr om året och överföringen från 44,5 till 46,5 öre per kWh. Med 20 000 kWh blir det 810 kr mer per år.",
      "Bolagen hänvisar till investeringar och dyrare material. Ei och Konkurrensverket menar att regleringen har överkompenserat nätbolagen, och från 2027 gäller en ny lag om intäktsramarna.",
      "Du kan inte byta elnätsbolag. En mindre huvudsäkring sänker den fasta delen – hos Vattenfall kostar 16 A 2 425 kr mindre om året än 20 A.",
    ],
    sections: [
      {
        h2: "Hur mycket höjs elnätsavgiften 2027?",
        body: [
          "Det beror på vilket elnätsbolag du har, hur stor huvudsäkring du har och hur mycket el du använder. Från den 1 januari 2027 höjer Vattenfall Eldistribution elnätsavgiften med i snitt 5 procent och Ellevio med i snitt 4,8 procent. Vattenfall Eldistribution levererar el till mer än 900 000 företag och privatpersoner.",
          "”Det motsvarar ungefär 14 kronor i månaden för en lägenhetskund och 68 kronor i månaden för en villakund”, säger Lina Aglén, chef för avgiftsfrågor på Vattenfall, till Aftonbladet. Ellevio räknar med mellan 5 och omkring 60 kronor mer i månaden beroende på abonnemang och elanvändning, till exempel 49 kronor för en villa med elvärme som har 20 A säkring och använder 20 000 kWh om året.",
          "Det kommer ovanpå tidigare höjningar. Vattenfalls förra höjning, den 1 januari 2026, motsvarade enligt Aftonbladet ungefär 130 kronor i månaden för en villa. Eon, det tredje stora elnätsbolaget, hade enligt Nu.se:s genomgång den 2 december inte lämnat något bekräftat besked om priserna för 2027.",
        ],
      },
      {
        h2: "Vattenfall elnätsavgift 2027: så mycket dyrare blir det",
        body: [
          "Vattenfalls prislistor för säkringsabonnemang med enkeltariff visar hur höjningen fördelas. Den fasta avgiften, som beror på huvudsäkringen, går för 16 A från 5 775 till 6 070 kronor om året, för 20 A från 8 085 till 8 495 kronor och för 25 A från 10 125 till 10 640 kronor. Överföringsavgiften för varje kWh som du tar ut från nätet höjs från 44,5 till 46,5 öre. Priserna är inklusive moms, och energiskatten tillkommer.",
          "Vi har räknat på tre exempel med Vattenfalls priser. En villa med 16 A som använder 10 000 kWh om året får betala 495 kronor mer. En villa med 20 A och 20 000 kWh får betala 810 kronor mer, från 16 985 till 17 795 kronor om året, vilket motsvarar Vattenfalls 68 kronor i månaden. En större villa med 25 A och 25 000 kWh får betala 1 015 kronor mer.",
        ],
      },
      {
        h2: "Ellevio höjer elnätsavgiften – så mycket blir det",
        body: [
          "Ellevios egna exempel för 2027 visar ökningen per månad: 5–10 kronor för en lägenhet med 16 A och 2 000 kWh, 27 kronor för ett radhus med fjärrvärme, 32 kronor för ett fritidshus som använder 10 000 kWh, 49 kronor för en villa med elvärme (20 A, 20 000 kWh) och 61 kronor för en stor villa (25 A, 25 000 kWh).",
          "”Jag förstår att ingen blir glad över en höjd elnätsavgift. Därför är det viktigt att vi är tydliga med vad pengarna går till”, säger Jonatan Björck, expert på energifrågor på Ellevio. Enligt bolaget går ungefär hälften av elnätsfakturan för en vanlig villakund till staten i form av energiskatt, moms och myndighetsavgifter, och i Ellevios villaexempel är runt 55 procent skatt och moms. Ellevio skriver också att bolagets prisökningar de senaste tio åren har legat i linje med den allmänna kostnadsutvecklingen (KPI).",
        ],
      },
      {
        h2: "Varför höjs elnätsavgiften?",
        body: [
          "Bolagen hänvisar till investeringar och stigande kostnader. Ellevio investerar runt 6 miljarder kronor i elnätet under 2026 och skriver att det har blivit dyrare att köpa material, underhålla anläggningar och anlita entreprenörer, samtidigt som avgifterna till Svenska kraftnät och olika myndigheter ökar. Vattenfall hänvisar till högre kostnader för investeringar i elnäten, och enligt Aftonbladet behöver 35 procent av elnätet bytas ut de kommande tio åren.",
          "Den 9 oktober skrev vi att Svenska kraftnät använder 8,3 miljarder kronor i flaskhalsintäkter för att sänka avgifterna för stamnätet 2027, men att det inte gick att säga i förväg vad det blir för villan. Eon skriver att återföringen för 2027 är mindre än den för 2026, så att bolagets kostnader för transmissionsnätet ökar, och att beskedet inte innebär någon ny kostnadsminskning utöver den som redan var inräknad.",
          "Myndigheterna ger en delvis annan bild. Energimarknadsinspektionen (Ei) beslutar hur mycket varje elnätsbolag får ta in, en så kallad intäktsram, för fyra år i taget, och bolagen bestämmer själva sina avgifter inom ramen. Inför perioden 2024–2027 höjdes de samlade intäktsramarna från 168 till 270 miljarder kronor, enligt Konkurrensverket, och Ei har sagt att regleringen överkompenserar elnätsbolagen. Konkurrensverket ser en risk att bolagen tar ut avgifter som inte är skäliga och motiverade av faktiska kostnader, och granskar vidare vilka priser de har valt.",
          "Den 1 januari 2027 träder en ny lag i kraft som säger att intäktsramarna inte ska vara större än vad bolagen behöver. Ei:s nya metod ska enligt myndigheten ge 37 miljarder kronor lägre ramar för 2028–2031 än dagens metod. Men bolagen får ta med sig outnyttjat utrymme från tidigare år, och för 2024–2027 ser det ut att landa på ungefär 40 miljarder kronor, enligt Ei. Metoden ska alltså bromsa framtida höjningar, inte sänka avgifterna.",
        ],
      },
      {
        h2: "Kan man byta elnätsbolag?",
        body: [
          "Nej. Elnätsbolagen har monopol inom sitt geografiska område, och du måste ha avtal med det bolag som äger elnätet där du bor. På Svenska kraftnäts webbplats nätområden.se kan du se vilket bolag det är. Elnätsbolagen rapporterar sina avgifter till Ei en gång om året, och Ei sammanställer dem så att de går att jämföra.",
          "Alla bolag höjer inte. Enligt Nu.se:s genomgång av prislistorna lämnar Eskilstuna Energi och Miljö avgifterna oförändrade för villor med 16–25 A, och Mälarenergi sänker för många lägenhetskunder men höjer den fasta avgiften för övriga säkringskunder samtidigt som överföringsavgiften sänks. Sundsvall Elnät höjer med i snitt 5 procent.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Den fasta delen av elnätsavgiften betalar du oavsett hur mycket el du använder, och den styrs av huvudsäkringen. Hos Vattenfall kostar 16 A 2 425 kronor mindre om året än 20 A 2027. Huvudsäkringen avgör hur mycket el huset kan använda samtidigt, så en mindre säkring förutsätter att den räcker när mycket är igång.",
          "Den rörliga delen följer det du köper från nätet. Varje kWh som du inte köper slipper överföringsavgiften, 46,5 öre hos Vattenfall 2027, utöver elpriset och energiskatten. Solel som du använder själv räknas på samma sätt: 4 000 kWh egenanvänd solel motsvarar 1 860 kronor i överföringsavgift om året med Vattenfalls priser.",
          "Matar du in solel på nätet får du ersättning för nätnytta av elnätsbolaget. Hos Vattenfall är den 10,5 öre per kWh för inmatning på lågspänning 2027.",
        ],
        bullets: [
          "Vattenfall 2027: 6 070 kr (16 A), 8 495 kr (20 A) eller 10 640 kr (25 A) om året plus 46,5 öre per kWh, inklusive moms.",
          "Ellevio 2027: i snitt +4,8 procent, 49 kr mer i månaden för en villa med elvärme (20 A, 20 000 kWh).",
          "Egen solel som du använder själv minskar de kWh du köper – och därmed överföringsavgiften.",
        ],
      },
    ],
    faq: [
      {
        q: "Hur mycket höjs elnätsavgiften 2027?",
        a: "Det beror på elnätsbolag, huvudsäkring och elanvändning. Vattenfall höjer med i snitt 5 procent och Ellevio med i snitt 4,8 procent den 1 januari 2027. Vattenfall räknar med ungefär 68 kronor mer i månaden för en villakund, och Ellevio med 49 kronor för en villa med elvärme.",
      },
      {
        q: "Höjer Vattenfall elnätsavgiften 2027?",
        a: "Ja. Vattenfall Eldistribution höjer med i snitt 5 procent den 1 januari 2027. Den fasta avgiften för 20 A går från 8 085 till 8 495 kronor om året och överföringsavgiften från 44,5 till 46,5 öre per kWh, inklusive moms.",
      },
      {
        q: "Varför höjs elnätsavgiften?",
        a: "Elnätsbolagen hänvisar till investeringar i elnätet och dyrare material, underhåll och entreprenörer, och Ellevio även till högre avgifter till Svenska kraftnät och myndigheter. Energimarknadsinspektionen har samtidigt sagt att regleringen överkompenserar bolagen, och från 2027 gäller en ny lag om att intäktsramarna inte ska vara större än vad bolagen behöver.",
      },
      {
        q: "Kan man byta elnätsbolag?",
        a: "Nej. Elnätsbolagen har monopol i sina områden, så du måste ha avtal med bolaget som äger elnätet där du bor. Själva elen köper du från ett elhandelsföretag, som är ett separat avtal.",
      },
      {
        q: "Vad kostar elnätsavgiften för en villa?",
        a: "Det skiljer sig mellan elnätsbolagen. Hos Vattenfall kostar en villa med 20 A säkring 8 495 kronor om året i fast avgift 2027, plus 46,5 öre per kWh i överföringsavgift, inklusive moms. Med 20 000 kWh blir det 17 795 kronor om året, knappt 1 500 kronor i månaden, före energiskatt.",
      },
    ],
  },
  "ny-elbilspremie-2027-36-000-kronor-oavsett-inkomst": {
    tldr: [
      "Förslaget gäller nya bilar som köps eller leasas 2027–2028 och är inte beslutat. C har i en egen motion föreslagit att en bilbonus på 50 000 kr utreds, även för begagnade bilar.",
      "Dagens premie ger 46 800 kr till hushåll på landsbygden med inkomst under gränsen. Av 28 262 ansökningar fram till 15 november fick 46 procent avslag.",
      "En elbil som skaffas i år omfattas inte av förslaget. Uppfyller du villkoren för dagens premie kan du söka den nu, även för en begagnad bil.",
    ],
    sections: [
      {
        h2: "Blir det en ny elbilspremie 2027?",
        body: [
          "Det är inte beslutat. Moderaterna, Kristdemokraterna och Liberalerna föreslår i en gemensam budgetmotion för 2027, lämnad till riksdagen den 27 november, att en ny elbilspremie införs som ”riktas till alla oavsett inkomst och geografisk hemvist”.",
          "Premien ska enligt motionen gälla nyregistrerade bilar som kostar upp till 550 000 kronor att köpa, eftersom köpare i det segmentet bedöms vara mest priskänsliga. Både köp och leasing ska ingå. Premien ska betalas ut med 1 000 kronor i månaden i tre år, sammanlagt 36 000 kronor, och gälla bilar som köps eller leasas under 2027 och 2028.",
          "Partierna vill finansiera premien genom att öka anslaget för åtgärder inom EU:s sociala klimatfond med 377 miljoner kronor 2027 och 954 miljoner kronor 2028. Motionen säger inte hur premien ska sökas eller vilken myndighet som ska betala ut den.",
        ],
      },
      {
        h2: "Vad betyder en ny regering för elbilspremien?",
        body: [
          "M, C, KD och L har skrivit en inriktningsöverenskommelse för den regering de vill bilda tillsammans. Där står att ett elektrifieringsmål ska införas för att, tillsammans med andra åtgärder, öka försäljningen av elfordon, ”bland annat genom att elbilspremien breddas”. Hur premien ska breddas framgår inte.",
          "Centerpartiet har inte skrivit under budgetmotionen från M, KD och L. I en egen motion den 26 november vill C att regeringen utreder möjligheten att införa ”en bilbonus på 50 000 kronor för elbilar eller gasbilar”, som även ska gälla begagnade miljöbilar ”till en kostnad om max 500 000 kronor”. C vill också att regeringen överväger miljöleasing av nya och begagnade el- och gasbilar.",
          "Förslagen går alltså isär. M, KD och L vill ge 36 000 kronor för nya bilar, medan C vill utreda en större bonus som också gäller begagnade bilar. Enligt överenskommelsen ska regeringen söka stöd för sin budget genom förhandlingar i riksdagens finansutskott. Vad en ny regering till slut föreslår är inte känt.",
        ],
      },
      {
        h2: "Vilka villkor gäller för elbilspremien i dag?",
        body: [
          "Dagens elbilspremie går att söka hos Naturvårdsverket sedan den 18 mars 2026. Den gäller hushåll som bor i premiens stödområde, som omfattar Sveriges landsbygdskommuner och områden i andra kommuner som SCB klassar som landsbygd.",
          "Hushållets inkomst får vara högst 80 procent av medelinkomsten i Sverige, justerat efter hur många personer inkomsterna ska räcka till, och ingen i hushållet får betala statlig inkomstskatt. Enligt Naturvårdsverkets exempel är gränsen 372 000 kronor om året för en vuxen, 561 720 kronor för två vuxna och 911 400 kronor för två vuxna med två barn.",
          "Premien gäller köp eller leasing av en elbil, inte laddhybrid, och både nya och begagnade bilar. Vid köp ska bilen kosta 64 800–450 000 kronor, och vid leasing ska månadskostnaden vara 1 800–4 600 kronor. Ingen i hushållet får ha ägt eller leasat en elbil eller laddhybrid de senaste 12 månaderna, och premien går bara att få en gång.",
          "För ansökningar till och med den 30 juni 2028 är premien 46 800 kronor, som betalas ut varje månad i 36 månader. Har hushållet en inkomst under 50 procent av medelinkomsten kan det också få ett starttillägg på 18 000 kronor. Premien finansieras till 75 procent av EU:s sociala klimatfond.",
          "Fram till den 15 november hade Naturvårdsverket fått 28 262 ansökningar. Av dem hade 14 736 beviljats och 13 028 fått avslag, vilket motsvarar 46 procent av ansökningarna.",
        ],
      },
      {
        h2: "Vad vill de andra partierna med elbilspremien?",
        body: [
          "Socialdemokraterna vill i sin budgetmotion lägga 200 miljoner kronor mer på stödet, så att fler kan köpa eller leasa en elbil. Partiet vill att regeringen ser över hur stödkriterierna kan breddas, till exempel genom att premien blir tillgänglig på fler platser i landet eller att inkomstkraven ses över, och att ett bättre system finns på plats den 1 juli 2027.",
          "Miljöpartiet vill öka anslaget med 750 miljoner kronor så att fler hushåll i områden där kollektivtrafiken är svag kan få den inkomstprövade premien. Vänsterpartiet vill att regeringen tar fram en bredare elbilspremie som gör det möjligt för fler hushåll i hela landet att ställa om till elbil. Partiet skriver att dagens premie har kritiserats för snäva och krångliga villkor.",
          "Sverigedemokraternas budgetmotion nämner inte elbilspremien. Samtliga förslag är motioner till riksdagen, inte beslut.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Räkna inte med den nya premien än. Den är ett förslag, och enligt motionen gäller den bilar som köps eller leasas under 2027 och 2028. En elbil som skaffas i år omfattas alltså inte av förslaget som det är skrivet, och hur premien ska sökas är inte bestämt.",
          "Uppfyller du villkoren för dagens premie kan du söka den redan nu, även för en begagnad elbil. Den ger 46 800 kronor, mer än de 36 000 kronor som M, KD och L föreslår. Du kan söka före köpet eller senast två månader efter att du har skaffat bilen. Motionen säger inte om de två premierna ska gå att kombinera.",
          "Ska bilen laddas hemma med en laddbox ger installationen grönt avdrag, skattereduktion för grön teknik, om du anlitar ett företag. Avdraget är 50 procent av kostnaden för arbete och material och högst 50 000 kronor per person och år, sammanlagt för laddningspunkter, solceller och batterier som lagrar egen el. För solceller är avdraget 15 procent och för batterierna 50 procent.",
        ],
        bullets: [
          "Förslaget: 1 000 kr i månaden i tre år, 36 000 kr, för nya bilar upp till 550 000 kr som köps eller leasas 2027–2028. Inte beslutat.",
          "I dag: 46 800 kr för hushåll i stödområdet under inkomstgränsen, för nya och begagnade elbilar som kostar högst 450 000 kr.",
          "Laddbox: grönt avdrag med 50 procent av arbete och material, högst 50 000 kr per person och år.",
        ],
      },
    ],
    faq: [
      {
        q: "Blir det en ny elbilspremie 2027?",
        a: "Det är inte beslutat. M, KD och L föreslår i sin budgetmotion 1 000 kronor i månaden i tre år, sammanlagt 36 000 kronor, för nya bilar upp till 550 000 kronor som köps eller leasas 2027 och 2028 – oavsett inkomst och bostadsort. I överenskommelsen mellan M, C, KD och L står att elbilspremien ska breddas, men inte hur.",
      },
      {
        q: "Kan man få elbilspremie vid leasing?",
        a: "Ja. Dagens premie gäller både köp och leasing av elbil, och vid leasing ska månadskostnaden vara 1 800–4 600 kronor. Även den premie som M, KD och L föreslår för 2027 och 2028 ska gälla både köp och leasing, men den är inte beslutad.",
      },
      {
        q: "Gäller elbilspremien begagnad bil?",
        a: "Ja, dagens premie gäller både nya och begagnade elbilar som kostar 64 800–450 000 kronor. Förslaget från M, KD och L gäller bara nyregistrerade bilar, medan Centerpartiet vill utreda en bilbonus som även gäller begagnade miljöbilar.",
      },
      {
        q: "Vilken inkomst får man ha för elbilspremie 2026?",
        a: "Hushållets inkomst får vara högst 80 procent av medelinkomsten, justerat efter hushållets storlek, och ingen i hushållet får betala statlig inkomstskatt. Enligt Naturvårdsverket är gränsen 372 000 kronor om året för en vuxen och 561 720 kronor för två vuxna. För de flesta utgår myndigheten från inkomsterna 2025 i Skatteverkets beslut om slutlig skatt.",
      },
      {
        q: "Vilka villkor gäller för elbilspremien?",
        a: "Du ska bo i stödområdet, som omfattar landsbygdskommuner och områden som SCB klassar som landsbygd, och hushållet ska klara inkomstgränsen. Bilen ska vara en elbil, inte laddhybrid, och ingen i hushållet får ha ägt eller leasat en elbil eller laddhybrid de senaste 12 månaderna. Premien går bara att få en gång, och bilen får inte användas i näringsverksamhet.",
      },
    ],
  },
  "kommer-60-oringen-tillbaka-centerpartiet-kristersson-regering": {
    tldr: [
      "Skattereduktionen var 60 öre per inmatad kWh, högst 18 000 kr per år, och gäller inte el som matas in från 1 januari 2026. Deklarationen 2027 blir den första utan.",
      "I Ny Tekniks valenkät svarade C ja till att återinföra den, medan M, KD och L svarade nej. Vad fyrpartiöverenskommelsen innehåller är inte känt.",
      "Riksdagen röstar om Kristersson måndag 30 november klockan 13. Förslaget faller bara om minst 175 av 349 ledamöter röstar nej.",
    ],
    sections: [
      {
        h2: "Kommer 60-öringen tillbaka?",
        body: [
          "Det finns inget beslut om det. Skattereduktionen för mikroproduktion av förnybar el, som brukar kallas 60-öringen, gäller inte el som matas in på elnätet från och med den 1 januari 2026. Det var riksdagen som beslutade att den skulle försvinna, enligt Skatteverket, och det krävs ett nytt beslut för att den ska komma tillbaka.",
          "Frågan är aktuell igen eftersom Centerpartiet, som vill återinföra 60-öringen, kan bli regeringsparti. Den 24 november lade talman Andreas Norlén fram Ulf Kristersson (M) som förslag till statsminister för en regering av Moderaterna, Centerpartiet, Kristdemokraterna och Liberalerna. Två dagar senare rekommenderade Centerpartiets partistyrelse och riksdagsgrupp att partiet röstar ja och tar plats i regeringen. Beslutet hade majoritet men var inte enhälligt, skriver partiet.",
          "Vad de fyra partierna har kommit överens om är inte känt, enligt Ny Teknik. C-ledaren Elisabeth Thand Ringqvist beskriver överenskommelsen som en politik för tillväxt och klimatarbete, men i partiets besked den 26 november nämns inte 60-öringen.",
        ],
      },
      {
        h2: "Vad tycker partierna om att återinföra 60-öringen?",
        body: [
          "Centerpartiet vill återinföra den. I Elbruks enkät före valet skrev partiet: ”Vi vill också återinföra skattereduktionen (60-öringen) för såld solel”. I Ny Tekniks valenkät svarade Centerpartiet ja på frågan om 60-öringen ska återinföras, medan Moderaterna, Kristdemokraterna och Liberalerna svarade nej.",
          "De tre partierna har andra prioriteringar för solel. Moderaterna skrev till Elbruk att partiet under mandatperioden har ”minskat subventionen till solkraft då det är en fullt mogen teknik”. Kristdemokraterna vill att ekonomiska incitament i första hand ska gå till energilagring snarare än till solel, och Liberalerna vill bredda och utöka det gröna avdraget.",
          "I oppositionen vill Vänsterpartiet och Miljöpartiet också återinföra skattelättnaden för solel, enligt Elbruk. Socialdemokraterna vill i stället höja rotavdraget till 50 procent för energieffektivisering, till exempel solceller. Det är partiernas positioner före valet, inte beslut.",
        ],
      },
      {
        h2: "Vad var 60-öringen värd?",
        body: [
          "Skattereduktionen var 60 öre per kilowattimme som matades in på elnätet. Underlaget kunde aldrig bli större än den el man tog ut från nätet under året, och högst 30 000 kilowattimmar. Därför var den högsta skattereduktionen 18 000 kronor per år. I Skatteverkets räkneexempel ger 2 000 inmatade kilowattimmar 1 200 kronor.",
          "Den sista skattereduktionen gavs i deklarationen våren 2026, för el som matades in under 2025. Deklarationen 2027 blir den första utan, enligt Skatteverket. Det som försvann var alltså skattereduktionen ovanpå ersättningen för den sålda elen.",
        ],
      },
      {
        h2: "Blir Kristersson statsminister? Så går omröstningen till",
        body: [
          "Riksdagen prövar talmannens förslag måndagen den 30 november klockan 13. Förslaget går inte igenom om minst 175 av riksdagens 349 ledamöter röstar nej. Annars är det godkänt, så det krävs ingen majoritet som röstar ja.",
          "Sverigedemokraterna har sagt att partiet lägger ned sina röster och i praktiken tolererar Kristersson som statsminister i en fyrpartiregering. SD-ledaren Jimmie Åkesson skriver samtidigt att inget stöd garanteras på förhand och att SD går i opposition. Socialdemokraterna, Vänsterpartiet och Miljöpartiet har 151 mandat tillsammans. Om SD lägger ned sina röster och Centerpartiet röstar ja eller avstår kan förslaget alltså inte falla. Då skulle minst 24 av Centerpartiets 25 ledamöter behöva rösta nej för att fälla det, även om alla ledamöter i S, V och MP gör det.",
          "Först ska Centerpartiets förtroenderåd, som har 59 medlemmar, ta ställning till ledningens rekommendation. Enligt uppgifter till Aftonbladet möts rådet på söndag. Thand Ringqvist har sagt att hon avgår om det blir extra val eller om Vänsterpartiet släpps in i regeringen.",
          "Det är den tredje statsministeromröstningen sedan valet. Talmannen har fyra försök på sig, och får inget förslag tillräckligt stöd blir det extra val inom tre månader.",
        ],
      },
      {
        h2: "Vad händer om Kristersson blir statsminister?",
        body: [
          "Då utser han ministrarna och lämnar en regeringsförklaring i riksdagen, där han redogör för den politik regeringen vill driva. Regeringsskiftet sker formellt vid en konselj på slottet. Det är i regeringsförklaringen och i budgetarbetet som det kan bli tydligt vad fyrpartiregeringen vill med 60-öringen.",
          "Centerpartiet skiljer sig från M, KD och L i fler energifrågor. I Ny Tekniks valenkät svarade C nej till att bygga ut kärnkraften med statlig finansiering, nej till fortsatt uranbrytning och ja till att staten ska bekosta utbyggnaden av stamnätet till havs. De tre andra partierna svarade tvärtom.",
          "Samtidigt pågår arbetet med budgeten för 2027. Sverigedemokraterna lade den 25 november fram sin budgetmotion, där partiet bland annat vill införa ett nytt elstöd till hushållen och slopa den årliga uppräkningen av elskatten. Enligt uppgifter till TV4 ska M, KD och L lägga fram ett gemensamt budgetförslag som även speglar Centerpartiets prioriteringar. Centerpartiet skriver att det inte finns något avtal om ett strukturerat budgetsamarbete med Sverigedemokraterna.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Räkna utan 60-öringen. Det finns inget beslut om att återinföra den, och även om en ny regering skulle vilja det krävs ett riksdagsbeslut. Två av de tre partier som skulle regera med Centerpartiet har dessutom pekat på andra stöd: Kristdemokraterna på energilagring och Liberalerna på ett bredare grönt avdrag.",
          "Så mycket handlar det om: säljer du 4 000 kilowattimmar solel på ett år, och tar ut minst lika mycket från nätet, skulle 60-öringen ge 2 400 kronor. I dag ger den inget. Utan skattereduktionen är såld solel mindre värd än förut, och det gör det viktigare hur stor del av solelen du använder själv.",
          "Om 60-öringen kommer tillbaka i en framtida budget blir det en extra intäkt för den som har solceller då. Det ändrar inte vad som gäller för el som matas in nu.",
        ],
        bullets: [
          "60-öringen gäller inte el som matas in från 1 januari 2026. Det finns inget beslut om att återinföra den.",
          "C vill återinföra den, men M, KD och L svarade nej i Ny Tekniks valenkät.",
          "Riksdagen röstar om Kristersson som statsminister måndag 30 november klockan 13.",
        ],
      },
    ],
    faq: [
      {
        q: "Kommer 60-öringen tillbaka?",
        a: "Inget är beslutat. Skattereduktionen för såld solel gäller inte el som matas in från 1 januari 2026. Centerpartiet vill återinföra den och kan bli regeringsparti, men Moderaterna, Kristdemokraterna och Liberalerna svarade nej till det i Ny Tekniks valenkät. Vad fyrpartiöverenskommelsen innehåller är inte känt.",
      },
      {
        q: "Blir Kristersson statsminister?",
        a: "Det avgörs i riksdagen måndagen den 30 november klockan 13. Förslaget faller bara om minst 175 av 349 ledamöter röstar nej. Centerpartiets ledning rekommenderar ja, och SD har sagt att partiet lägger ned sina röster. Gör SD det och C röstar ja eller avstår går förslaget igenom.",
      },
      {
        q: "När röstar riksdagen om Kristersson?",
        a: "Måndagen den 30 november klockan 13. Talmannen lade fram förslaget den 24 november, och det bordläggs i kammaren två gånger, den 26 och den 27 november, före omröstningen. Det är den tredje statsministeromröstningen sedan valet.",
      },
      {
        q: "Vad är förtroenderådet i Centerpartiet?",
        a: "Det är förtroenderådet som ska avgöra om Centerpartiet röstar ja till Kristersson. Det har 59 medlemmar, enligt Aftonbladet. Partistyrelsen och riksdagsgruppen har rekommenderat rådet att ställa sig bakom att C röstar ja och tar plats i fyrpartiregeringen.",
      },
      {
        q: "Vad är en fyrpartiregering?",
        a: "I det här fallet en regering av Moderaterna, Centerpartiet, Kristdemokraterna och Liberalerna med Ulf Kristersson som statsminister. Det är den regering talmannen har lagt fram för riksdagen. Sverigedemokraterna ingår inte, och enligt Centerpartiet finns inget avtal om ett strukturerat budgetsamarbete med SD.",
      },
    ],
  },

  "vem-far-elstod-2026-regler-flytt-lagenhet-fritidshus": {
    tldr: [
      "Stödet räknas på 90 procent av månadens förbrukning och på delen av snittpriset över 1,50 kr/kWh. Förbrukning över 5 000 kWh i månaden ger inget stöd.",
      "Elområde 3 ligger på 1,75 kr/kWh efter 24 dagar i november och elområde 4 på 2,64. Elområde 3 hamnar under gränsen bara om resten av månaden kostar under 0,52 kr i snitt.",
      "Försäkringskassan betalar oktober–december samlat under vårvintern 2027, utan ansökan. Remisstiden går ut den 1 december, och först därefter tar regeringen ställning.",
    ],
    sections: [
      {
        h2: "Vem får elstöd 2026?",
        body: [
          "Den som har ett elnätsavtal för sin bostad den sista dagen i månaden. Det framgår av utkastet till förordning om elstöd till konsumenter för oktober–december 2026, som Klimat- och näringslivsdepartementet skickade på remiss den 23 november. Stödet går till privatpersoner som tar ut el ur elnätet för privat bruk, och till dödsbon efter dem. Man behöver inte söka.",
          "För oktober gäller förslaget bara elområde 4, där snittpriset blev cirka 1,57 kronor per kilowattimme. Det som krävs är att du hade avtal med elnätsföretaget den 31 oktober och att det gick åt el i bostaden någon gång under månaden. För november och december gäller samma villkor i de elområden där månadens snittpris går över 1,50 kronor, och då är det avtalet den 30 november respektive den 31 december som avgör.",
          "Används samma anslutning både privat och i en verksamhet ges stöd bara för den privata förbrukningen. Företag och föreningar omfattas inte, eftersom förslaget bara gäller fysiska personer och dödsbon. Enligt promemorian kommer Försäkringskassan att behöva hantera cirka 990 000 utbetalningar, och utgifterna för oktober uppskattas till omkring 25 miljoner kronor. Det är antalet utbetalningar, inte personer: den som har flera elnätsavtal får stöd för varje avtal.",
          "När vi skrev om elstödet den 21 november fanns regeringens frågor och svar från den 9 november, som beskrev modellen. Nu finns förslaget till förordning som ska styra utbetalningen. Regeringen tar ställning efter remissen, där sista svarsdag är den 1 december, så detaljerna kan ändras.",
        ],
      },
      {
        h2: "Hur fungerar nya elstödet? Reglerna i förslaget",
        body: [
          "Stödet räknas för varje uttagspunkt, alltså varje ställe där en bostad tar ut el ur elnätet. Försäkringskassan tar 90 procent av den el som gick åt där under månaden och multiplicerar med skillnaden mellan elområdets snittpris och 1,50 kronor per kilowattimme. Moms ingår inte, enligt regeringens frågor och svar. För elområde 4 i oktober blir det 7 öre per kilowattimme, så ett hushåll som använde 2 000 kilowattimmar får 126 kronor.",
          "Det som inte stod i regeringens frågor och svar är ett tak: stöd ges inte för den del av förbrukningen som går över 5 000 kilowattimmar i månaden i en uttagspunkt. Det är tre gånger så mycket som en villa med elvärme använder i snitt per månad. Energimyndigheten anger cirka 20 000 kilowattimmar per år för en sådan villa, alltså cirka 1 700 i månaden.",
          "Elnätsföretagen rapporterar förbrukningen till Försäkringskassan, tillsammans med namn, person- eller samordningsnummer och faktureringsadress för den som hade avtalet. Försäkringskassan räknar ut stödet och beslutar utifrån de uppgifterna, utan att först låta dig yttra dig över underlaget, men kan be dig om fler uppgifter om det behövs. För att stödet ska kunna betalas direkt till ett bankkonto ska Pensionsmyndigheten på begäran lämna kontonummer till Försäkringskassan.",
          "Enligt regeringens frågor och svar betalas stödet för oktober, november och december ut samlat under vårvintern 2027. Har du anmält konto till Försäkringskassan vid tidigare stöd behöver du inte göra något. Vid elstödet för januari–februari 2026 betalade Försäkringskassan till konton i Swedbanks kontoregister, hos Försäkringskassan eller hos Pensionsmyndigheten. Hittades inget konto skickades en utbetalningsavi.",
        ],
      },
      {
        h2: "Elstöd om man flyttat – vem får pengarna?",
        body: [
          "Den som har elnätsavtalet den sista dagen i månaden får stödet för hela månadens förbrukning i bostaden. Elnätsföretaget rapporterar hur mycket el som gick åt i uttagspunkten under hela månaden och vem som hade avtalet den sista dagen. Samma princip gällde elstödet för januari–februari 2026, som Försäkringskassan betalade ut till cirka fem miljoner hushåll: pengarna gick till den som stod på elnätsavtalet den 28 februari.",
          "Ett exempel: du flyttar från en villa till en lägenhet den 15 november. Har köparen tagit över elnätsavtalet för villan den 30 november får köparen stödet för villans förbrukning under hela november, även för veckorna då du bodde kvar. Har du ett eget elnätsavtal för lägenheten den 30 november får du stöd för lägenhetens förbrukning i november. Står ingen privatperson på avtalet för en bostad den sista dagen ges inget stöd för den.",
          "Elstöd till dödsbo: har den som stod på avtalet avlidit den sista dagen i månaden eller senare får dödsboet stödet på samma villkor. Vid elstödet för januari–februari 2026 kunde efterlevande lösa in en utbetalningsavi till ett dödsbo på ett kontor hos Swedbank eller Sparbankerna, med bland annat bouppteckningen i original.",
        ],
      },
      {
        h2: "Elstöd om man bor i lägenhet – och får man elstöd för fritidshus?",
        body: [
          "Bor du i lägenhet och har ett eget elnätsavtal gäller samma regler som för en villa. Ingår elen i hyran eller i avgiften till föreningen har du inget eget elnätsavtal, och då ger förslaget inget stöd till dig. Bostadsrättsföreningar får inget elstöd heller, eftersom förslaget bara gäller fysiska personer och dödsbon. Föreningens egen el, till exempel i trapphus och tvättstuga, ger alltså inget stöd.",
          "Ett fritidshus kan också ge stöd. Enligt promemorian kan en elkonsument ha flera elnätsavtal och får ersättning för varje avtal, och regeringens frågor och svar nämner just en fast bostad och en sommarbostad. Det krävs att det gick åt el i fritidshuset någon gång under månaden och att du hade avtalet den sista dagen. Taket på 5 000 kilowattimmar gäller för varje uttagspunkt för sig.",
          "Det är elområdet där uttagspunkten finns som avgör. Ligger fritidshuset i elområde 1 eller 2, där snittpriset hittills i november är 0,36 kronor per kilowattimme, ser det inte ut att bli något stöd för det i november, även om du bor i elområde 3.",
        ],
      },
      {
        h2: "Tar Kronofogden elstödet?",
        body: [
          "Det kan den göra. I promemorian skriver departementet att ”Kronofogdemyndigheten har även möjlighet att utmäta stödet för skulder som har lämnats till Kronofogdemyndigheten för indrivning”. Elstödet räknas dessutom som inkomst när kommunen prövar rätten till ekonomiskt bistånd. Den som får bistånd får det sänkt lika mycket som elstödet, så hushållets ekonomi blir oförändrad.",
          "Har stödet betalats ut felaktigt eller med för högt belopp ska Försäkringskassan kräva tillbaka det med ränta, men belopp under 300 kronor krävs inte tillbaka. Den som är missnöjd med beslutet kan överklaga till Förvaltningsrätten i Stockholm. Departementet räknar med cirka 300 överklaganden, utifrån erfarenheterna av de tidigare elstöden.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Stödet för november ser ut att betalas ut i elområde 3 och 4. Efter 24 dagar är snittpriset 1,75 kronor per kilowattimme i elområde 3 och 2,64 kronor i elområde 4, enligt Nord Pools dygnspriser för 1–24 november. Elområde 3 hamnar under gränsen bara om de sex sista dagarna kostar under 0,52 kronor i snitt, och inget dygn i november har varit så billigt: det billigaste var den 15 november med 0,67 kronor. Fjordkraft Företag räknar i sin marknadsrapport med 135–286 öre per kilowattimme i elområde 3 under vecka 48.",
          "Med snittet hittills blir stödet 24,5 öre per kilowattimme i elområde 3. Använder hushållet 2 000 kilowattimmar i november ges stöd för 1 800 av dem, vilket blir cirka 440 kronor. I elområde 4 blir det 1,14 kronor per kilowattimme och cirka 2 050 kronor för samma förbrukning. Taket gör att stöd som mest kan ges för 4 500 kilowattimmar i månaden, alltså 90 procent av 5 000. Med snittet hittills blir stödet för november då som mest cirka 1 100 kronor per uttagspunkt i elområde 3 och cirka 5 100 kronor i elområde 4. Det är räkneexempel, inte prognoser.",
          "Stödet för december avgörs av decemberpriset. Enligt Vattenfall skulle Ringhals 4 starta om natten mot den 24 november efter ett driftstopp sedan slutet av juni, medan återstarten av Ringhals 3 har flyttats fram till den 20 december på grund av ett läckage i en ventil.",
          "Stödet ändrar inte vad elen kostar timme för timme. Det räknas på elområdets månadssnitt och på hur många kilowattimmar du använder, så det spelar ingen roll för stödet om du flyttar förbrukning till billigare timmar. Använder du mindre el minskar stödet med cirka 22 öre per kilowattimme i elområde 3, medan du sparar hela priset: 1,75 kronor i snitt hittills i november, plus energiskatt, elnätets rörliga avgift och moms.",
          "För den som räknar på solceller eller batteri gäller samma sak som tidigare: kalkylen ska bära sig på elpriset och det gröna avdraget, inte på ett tillfälligt stöd. Högkostnadsskyddet är beslutat för 2026, och för 2027 saknas ett beslut, enligt regeringens frågor och svar.",
        ],
        bullets: [
          "Stödet går till den som har elnätsavtalet den sista dagen i månaden, för hela månadens förbrukning i uttagspunkten.",
          "Stöd ges för 90 procent av förbrukningen och för delen av snittpriset över 1,50 kr/kWh, men inte för förbrukning över 5 000 kWh i månaden.",
          "Förslaget är på remiss till den 1 december. Oktober–december betalas ut samlat under vårvintern 2027.",
        ],
      },
    ],
    faq: [
      {
        q: "Vem får elstöd 2026?",
        a: "Enligt regeringens förslag får privatpersoner och dödsbon stöd om de har ett elnätsavtal för bostaden den sista dagen i månaden och snittpriset i elområdet går över 1,50 kronor per kilowattimme. För oktober gäller det elområde 4, och för november ligger elområde 3 och 4 hittills över gränsen. Man behöver inte söka, och företag omfattas inte.",
      },
      {
        q: "Vem får elstödet om man har flyttat?",
        a: "Den som har elnätsavtalet för bostaden den sista dagen i månaden får stödet för hela månadens förbrukning där. Flyttar du från en villa den 15 november och köparen har avtalet för villan den 30 november får köparen stödet för villans förbrukning i hela november. Du får i stället stöd för din nya bostad, om du har avtalet där den 30 november.",
      },
      {
        q: "Får man elstöd om man bor i lägenhet?",
        a: "Ja, om du har ett eget elnätsavtal för lägenheten. Då gäller samma regler som för en villa. Ingår elen i hyran eller avgiften har du inget eget avtal, och då ger förslaget inget stöd till dig. Bostadsrättsföreningar får inget stöd för sin egen el, eftersom förslaget bara gäller fysiska personer och dödsbon.",
      },
      {
        q: "Får man elstöd för fritidshus?",
        a: "Ja, om det gick åt el i fritidshuset under månaden, du hade elnätsavtalet den sista dagen och snittpriset i fritidshusets elområde gick över 1,50 kronor per kilowattimme. Man får stöd för varje elnätsavtal, och taket på 5 000 kilowattimmar gäller för varje uttagspunkt för sig. Ett fritidshus i elområde 1 eller 2 ser inte ut att ge stöd för november, där snittet hittills är 0,36 kronor.",
      },
      {
        q: "Tar Kronofogden elstöd?",
        a: "Det kan ske. Enligt regeringens promemoria kan Kronofogden utmäta elstödet för skulder som har lämnats till myndigheten för indrivning. Får du ekonomiskt bistånd från kommunen räknas elstödet som inkomst, och biståndet sänks lika mycket.",
      },
    ],
  },

  "blir-det-elstod-2027-hogkostnadsskyddet-upphor-elomrade-3-november": {
    tldr: [
      "Elområde 3 ligger på 1,76 kr/kWh och elområde 4 på 2,67 efter 21 dagar. Elområde 3 hamnar under gränsen bara om resten av november kostar under 0,88 kr i snitt.",
      "Stödet täcker delen av månadssnittet över 1,50 kr, för 90 procent av förbrukningen och utan moms. Med snittet hittills blir det cirka 235 kr per 1 000 kWh i elområde 3.",
      "Försäkringskassan betalar oktober–december samlat under vårvintern 2027. För januari och februari 2027 finns inget skydd, fast Bixia räknar med 1,50–1,80 kr/kWh i söder i vinter.",
    ],
    sections: [
      {
        h2: "Blir det elstöd 2027?",
        body: [
          "Inte som läget är nu. I budgetpropositionen för 2027 skriver regeringen att högkostnadsskyddet för höga el- och gaspriser, som har gällt från november 2025 till och med december 2026, upphör vid årsskiftet. Anslaget för energistöd minskas därför med en miljard kronor från 2027. På regeringens sida med frågor och svar om skyddet, publicerad den 9 november, är beskedet detsamma: ”Ett högkostnadsskydd är beslutat för 2026. För 2027 saknas ett sådant beslut.”",
          "Budgeten för 2027 är en övergångsbudget. Den lades fram den 12 november av övergångsregeringen, eftersom ingen ny regering har tillträtt efter valet. Förslagen utgår från den budget riksdagen beslutade för 2026, och enligt propositionen har ”uppenbart tillfälliga satsningar från tidigare budgetår som upphör vid utgången av 2026” inte förlängts.",
          "”Vi har ingen befogenhet att förlänga elstödet. Det blir upp till en ny regering att avgöra”, sa finansminister Elisabeth Svantesson (M) till TT när budgeten presenterades. När vi skrev om elstödet för oktober den 30 oktober var budgeten ännu inte presenterad, men principerna för en övergångsbudget pekade redan dit. Nu är det bekräftat: skyddet tar slut vid nyår, om inte en ny regering och riksdagen beslutar om något nytt.",
        ],
      },
      {
        h2: "Blir det elstöd för november? Elområde 3 ligger hittills över gränsen",
        body: [
          "Det ser ut så, både i elområde 3 och 4. Efter 21 dagar är snittpriset 1,76 kronor per kilowattimme i elområde 3 och 2,67 kronor i elområde 4, enligt Nord Pools dygnspriser för 1–21 november. I elområde 1 och 2 är snittet 0,37 kronor, långt under gränsen på 1,50 kronor.",
          "Det är snittet för hela kalendermånaden som avgör. För att elområde 3 ska hamna under 1,50 kronor måste de nio sista dagarna i november kosta under 0,88 kronor i snitt. Hittills i månaden har ett enda dygn varit så billigt: den 15 november, med 0,67 kronor. I elområde 4 skulle resten av månaden behöva kosta minus 1,23 kronor per kilowattimme i snitt, alltså kraftigt negativa priser nio dygn i sträck.",
          "Om snittet står sig blir det första gången som elområde 3 passerar gränsen. Elområde 3 har inte legat över 1,50 kronor någon månad sedan skyddet började gälla i november 2025, och högst i år var februari med 1,10 kronor. I elområde 4 passerades gränsen i oktober, då snittet blev 1,57 kronor och stödet 7 öre per kilowattimme.",
          "Bixia förklarar vinterns höga priser i södra Sverige med vattenbrist i Norge och höga gaspriser i Europa. Flera kärnkraftsreaktorer har dessutom haft förlängda driftstopp.",
        ],
      },
      {
        h2: "Hur mycket elstöd får område 3?",
        body: [
          "Stödet räknas på den del av månadssnittet som ligger över 1,50 kronor per kilowattimme och ges för 90 procent av de kilowattimmar hushållet har använt under månaden. Moms ingår inte. Alla hushåll som har avtal med ett elnätsföretag omfattas, och stödet räknas på elområdets snittpris: för oktober blev det 7 öre per kilowattimme för hushållen i elområde 4.",
          "Räkneexempel för november: slutar månaden på samma snitt som de första 21 dagarna blir stödet 26 öre per kilowattimme i elområde 3. Använder hushållet 1 000 kilowattimmar i november ges stöd för 900 av dem, vilket blir cirka 235 kronor. I elområde 4 blir det 1,17 kronor per kilowattimme och cirka 1 050 kronor per 1 000 använda kilowattimmar. Det är räkneexempel, inte prognoser. Hur mycket el du använder i november ser du på elnätsfakturan eller i nätbolagets app.",
          "Försäkringskassan betalar ut stödet för oktober, november och december samlat under vårvintern 2027. Man behöver inte söka. Har du tidigare anmält kontouppgifter till Försäkringskassan behöver du inte göra något, annars kan du anmäla dem när Försäkringskassan meddelar att det går. Pengarna kommer ändå, men det tar längre tid.",
        ],
      },
      {
        h2: "Kommer det ett nytt elstöd?",
        body: [
          "Det avgör nästa regering och riksdagen, och någon ny regering finns inte ännu. Den 17 november gav talman Andreas Norlén Ulf Kristersson (M) och övriga partiledare en veckas anstånd, eftersom det pågår ”intensiva förhandlingar på den rödgröna sidan”. Tisdagen den 24 november samråder talmannen med partiföreträdarna som ett led i arbetet med att ta fram ett förslag till ny statsminister.",
          "Inför valet öppnade alla partier som svarade på Elbruks enkät för någon form av statlig åtgärd vid höga elpriser. Socialdemokraterna ville ha ett högkostnadsskydd finansierat med flaskhalsintäkter, Vänsterpartiet ett skydd med pristak på 75 öre per kilowattimme och Sverigedemokraterna stöd kombinerat med lägre energiskatt på sikt. Moderaterna ville kunna använda både stöd och skattesänkningar, och Centerpartiet och Liberalerna var öppna för båda. Kristdemokraterna ville främst använda stöd i extraordinära situationer, och Miljöpartiet ville utreda en elskatt som följer elpriset nedåt.",
          "Sänkt elskatt och högkostnadsskydd är vad Sverigedemokraterna föreslog den 20 november. Enligt partiets ekonomisk-politiska talesperson Henrik Vinge ska ett förlängt högkostnadsskydd betalas med flaskhalsintäkter, vilket kräver att EU-kommissionen godkänner ett undantag. Lyckas det vill SD använda de pengar som i dag finns i statens budget för ändamålet till att sänka elskatten, i ett första steg med två miljarder kronor. Det skulle enligt Vinge kunna ge en genomsnittlig villa 500–1 000 kronor lägre elräkning nästa år. Vänsterpartiets energipolitiska talesperson Birger Lahti avfärdar förslaget: ”Huvudorsaken är den dysfunktionella elprissättningen och inget annat.”",
          "Det är förslag och positioner, inte beslut. Ett nytt stöd för 2027 kräver pengar i statens budget, och dem beslutar riksdagen om. Utbetalningen tar också tid: stödet för oktober–december 2026 betalas ut först under vårvintern 2027.",
        ],
      },
      {
        h2: "Elstöd i vinter: december kan ge stöd – januari och februari 2027 inte",
        body: [
          "Skyddet gäller till och med december. Blir snittpriset i december högre än 1,50 kronor per kilowattimme i något elområde betalas stöd för december också, samlat med oktober och november.",
          "Elhandlaren Bixia räknar i sin vinterprognos från den 17 november med att elen kostar 1,50 kronor per kilowattimme i snitt i elområde 3 under december–februari, 1,80 kronor i elområde 4 och 0,70 kronor i elområde 1 och 2. Det är 67 respektive 85 procent mer än förra vintern i elområde 3 och 4. Elområde 3 ligger alltså precis på gränsen i prognosen och elområde 4 över den. Samtidigt säger Bixias elmarknadsanalytiker Johan Sigvardsson att ”osäkerheten är ovanligt stor och priserna kan svänga kraftigt åt båda håll”.",
          "Kärnkraften är ett orosmoment. Enligt Bixia är planen att 90–95 procent av kärnkraften ska vara i drift från början av december, men marknaden oroar sig för ytterligare förseningar. För januari och februari 2027 finns inget högkostnadsskydd, oavsett vad elen kostar.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Räkna inte med något elstöd för 2027 när du gör din budget. Det finns inget beslut, och även om en ny regering skulle vilja införa ett stöd kommer pengarna i efterhand.",
          "Stödet för november ändrar inte vad elen kostar timme för timme. Det räknas på elområdets månadssnitt och på hur många kilowattimmar du använder, så flyttar du förbrukning till billigare timmar påverkas stödet inte. Använder du mindre minskar stödet med cirka 23 öre per kilowattimme i elområde 3, medan du sparar hela priset: 1,76 kronor i snitt hittills i november, plus energiskatt, elnätets rörliga avgift och moms.",
          "För den som räknar på solceller eller batteri gäller samma sak som förut: kalkylen ska bära sig på elpriset och det gröna avdraget, inte på tillfälliga stöd. Skattereduktionen för installation av grön teknik finns med i budgeten för 2027, där regeringen räknar med att den minskar statens inkomster med cirka 3,8 miljarder kronor.",
        ],
        bullets: [
          "Högkostnadsskyddet gäller till och med december 2026. För 2027 finns inget beslut, och anslaget minskas med en miljard kronor.",
          "Stöd ges för den del av månadssnittet som ligger över 1,50 kr/kWh, för 90 procent av förbrukningen och utan moms.",
          "Elområde 3 ligger på 1,76 kr/kWh och elområde 4 på 2,67 efter 21 dagar i november. Oktober–december betalas ut under vårvintern 2027.",
        ],
      },
    ],
    faq: [
      {
        q: "Blir det något elstöd 2027?",
        a: "Inget är beslutat. Högkostnadsskyddet gäller till och med december 2026, och övergångsbudgeten för 2027 förlänger det inte. Finansminister Elisabeth Svantesson (M) säger att det blir upp till en ny regering att avgöra. Sverigedemokraterna föreslog den 20 november ett förlängt skydd finansierat med flaskhalsintäkter, men det är ett förslag, inte ett beslut.",
      },
      {
        q: "Hur mycket elstöd får område 3 för november?",
        a: "Om november slutar på samma snitt som de första 21 dagarna, 1,76 kronor per kilowattimme, blir stödet 26 öre per kilowattimme för 90 procent av förbrukningen. Det är cirka 235 kronor per 1 000 använda kilowattimmar. Hamnar snittet under 1,50 kronor blir det inget stöd, men då måste resten av månaden kosta under 0,88 kronor i snitt.",
      },
      {
        q: "Får man elstöd i Stockholm?",
        a: "Stockholm ligger i elområde 3, där snittpriset hittills i november är 1,76 kronor per kilowattimme. Står sig snittet över 1,50 kronor får hushållen stöd för november, för första gången i år. Försäkringskassan betalar ut det automatiskt under vårvintern 2027, tillsammans med eventuellt stöd för december.",
      },
      {
        q: "Får man elstöd 2027 om elpriset går över 1,50 kronor?",
        a: "Nej, inte med dagens beslut. Högkostnadsskyddet gäller bara månaderna till och med december 2026. För januari och februari 2027 finns inget skydd, även om Bixia räknar med 1,50 kronor i elområde 3 och 1,80 i elområde 4 i snitt under december–februari.",
      },
      {
        q: "Blir det elstöd för december?",
        a: "Det beror på decemberpriset. Blir snittpriset i december högre än 1,50 kronor per kilowattimme i ett elområde betalas stöd för december, samlat med oktober och november under vårvintern 2027. Bixias prognos för december–februari ligger på 1,50 kronor i elområde 3 och 1,80 i elområde 4, men enligt Bixia är osäkerheten ovanligt stor.",
      },
    ],
  },

  "far-man-tillbaka-pengar-pa-elen-svenska-kraftnat-flaskhalsinkomster": {
    tldr: [
      "Elen kostade 2,76 kr/kWh i elområde 4 och 1,80 i elområde 3 den 1–18 november, mot 0,32 i norr. Det är prisskillnaderna som fyller på Svenska kraftnäts kassa.",
      "Förebilden: Ei godkände hösten 2022 att upp till 55,6 miljarder kronor av kassan fick användas till stöd – 50 öre per kWh i elområde 3 och 79 öre i elområde 4.",
      "Regeringsuppdraget om flaskhalspengarna redovisas senast 14 januari och elområdesutredningen 29 januari 2027. Högkostnadsskyddet för hösten betalas ut under vårvintern.",
    ],
    sections: [
      {
        h2: "Får man tillbaka pengar på elen?",
        body: [
          "Inte ännu. Svenska kraftnäts generaldirektör Maja Lundbäck skrev på DN Debatt den 13 november att myndigheten ”kommer att utmana regelverket med sikte på att återföra delar av flaskhalsinkomsterna – som i år väntas uppgå till minst 30 miljarder – till de hårdast drabbade hushållen och företagen”. Svenska kraftnät publicerade texten på sin webbplats den 16 november.",
          "Hur det ska gå till är inte bestämt. ”Hur detta ska gå till i detalj och i vilken omfattning får vi återkomma till i samband med en återrapportering till Regeringskansliet”, skriver Maja Lundbäck. Huvudspåret är enligt henne ”en öppning i regelverket som enligt vår bedömning kan medge att under särskilda omständigheter göra ’återbetalning’ till de elanvändare som drabbas hårt av höga elpriser”. Det finns alltså inget belopp per hushåll och inget datum, bara beskedet att myndigheten undersöker möjligheten att återföra pengar i närtid.",
          "Förslaget går längre än det Svenska kraftnät gör i dag. När vi skrev om flaskhalspengarna den 9 oktober gick de till stamnätet och till att sänka avgiften för det, och hushållen fick inga pengar direkt från Svenska kraftnät. Under normala förhållanden anser myndigheten fortfarande att investeringar i stamnätet är ett klokt sätt att använda pengarna. Men när prisskillnaderna ger ett inflöde som inte kan användas till nätåtgärder ”bör överskottet betalas tillbaka till elsystemanvändarna”, skriver Maja Lundbäck.",
        ],
      },
      {
        h2: "Varför har Svenska kraftnät så mycket pengar i år?",
        body: [
          "Flaskhalsinkomster uppstår när stamnätet inte räcker till för att föra över all el som efterfrågas mellan två elområden. Elen blir då dyrare där det saknas el, och prisskillnaden gånger flödet mellan områdena går till Svenska kraftnät. Pengarna får inte öka myndighetens vinst och ska enligt EU:s regler i första hand användas till att hålla uppe och öka överföringskapaciteten.",
          "I höst är skillnaderna ovanligt stora. Den 1–18 november kostade elen i snitt 2,76 kronor per kilowattimme i elområde 4 och 1,80 kronor i elområde 3, men 0,32 kronor i elområde 1 och 2, enligt Nord Pools dygnspriser. Svenska kraftnät bedömer att elpriserna i oktober–december ger minst 5 miljarder kronor mer i flaskhalsinkomster än ett normalt år, 30 miljarder eller mer för helåret och ett extra tillskott av samma storlek under första kvartalet 2027.",
          "”Vi har alltså en situation nu där prisskillnaderna stundtals är så stora att vi ser det som ett marknadsmisslyckande”, skriver Maja Lundbäck. Som orsaker till höstens höga priser i söder nämner hon höga europeiska gaspriser, låga vattenmagasin i södra Norge, avbrott i stamnätet för investeringar och underhåll och flera kärnkraftsreaktorer ur drift, samtidigt som norra Sverige har ett överskott av el.",
          "Kassan var stor redan före hösten. I slutet av 2025 fanns 85,3 miljarder kronor i oanvända flaskhalsintäkter, enligt Energimarknadsinspektionen, Ei. Under 2025 kom 29,9 miljarder in, och Svenska kraftnät använde 5,1 miljarder till åtgärder för överföringskapaciteten och 4,6 miljarder till sänkta avgifter.",
        ],
      },
      {
        h2: "Så blev flaskhalsintäkter elstöd 2022",
        body: [
          "Det har hänt förut. I oktober 2022 ansökte Svenska kraftnät hos Ei om att få använda cirka 55,6 miljarder kronor av flaskhalsintäkterna till en utbetalning till elkunderna. Förslaget innebar 50 öre per kilowattimme i elområde 3 och 79 öre i elområde 4, räknat på förbrukningen oktober 2021–september 2022. Svenska kraftnät föreslog att en annan myndighet skulle sköta själva utbetalningen.",
          "Ei godkände att upp till 55,6 miljarder kronor inklusive administration fick gå till elstöd, i ett beslut den 16 november 2022 och i senare beslut. Av 2022 års flaskhalsintäkter gick enligt Ei:s uppskattning 17,0 miljarder kronor till elstöd för hushållen i elområde 3 och 4. Under 2023 använde Svenska kraftnät knappt 26,8 miljarder till elstöd och förbrukningsreduktion, enligt myndighetens uppgifter till Ei.",
          "Skillnaden mot i dag är rättsläget. Före hösten 2022 saknades enligt Svenska kraftnät tydligt lagstöd i EU:s elmarknadsförordning för att betala stöd med flaskhalsintäkter. Det som öppnade för det var en EU-förordning om krisintervention, antagen den 6 oktober 2022, som lät medlemsländerna använda överskott av flaskhalsintäkter till stöd för elkunderna. Den här gången bygger Svenska kraftnät på sin egen bedömning av att regelverket har en öppning.",
        ],
      },
      {
        h2: "Vad säger Ebba Busch och regeringen om flaskhalsintäkterna?",
        body: [
          "Den 1 september, före valet, gav regeringen Svenska kraftnät i uppdrag att beräkna hur stora överskott av flaskhalsinkomster som väntas de kommande fem åren och att föreslå nya användningsområden, så att pengarna snabbare kan komma elkunderna och kraftsystemet till nytta. ”Svenskarnas elpengar ska komma svenska hushåll och företag till nytta”, sa energi- och näringsminister Ebba Busch (KD). Finansminister Elisabeth Svantesson (M) kallade flaskhalsintäkterna ”i grunden svenska folkets pengar”. Uppdraget ska redovisas senast den 14 januari 2027.",
          "Frågan drivs också i EU. I förhandlingarna om det europeiska nätpaketet ville regeringen ge Sverige större frihet att använda pengarna. Enligt regeringen begränsade den allmänna riktlinje som EU:s energiministrar antog den 26 juni förslaget om att flaskhalsinkomster ska gå till EU-gemensamma projekt, så att inkomster från elområdesgränser inom ett land och pengar som redan samlats in undantas helt.",
          "Vem som fattar besluten framöver är inte klart. Den 17 november gav talman Andreas Norlén Ulf Kristersson (M) och övriga partiledare en veckas anstånd, eftersom det pågår ”intensiva förhandlingar på den rödgröna sidan”. Talmannen planerar en ny talmansrunda den 24 eller 25 november.",
          "Inför valet svarade Socialdemokraterna i Elbruks enkät att de vill ha ett högkostnadsskydd finansierat av flaskhalsintäkterna. Kristdemokraterna svarade att de vill ha större nationellt inflytande över hur flaskhalsintäkter får användas. Det är partiernas positioner, inte beslut.",
        ],
      },
      {
        h2: "Blir det nya elområden 2027?",
        body: [
          "Svenska kraftnät analyserar på regeringens uppdrag förutsättningarna för att ändra elområdesindelningen, och uppdraget ska redovisas senast den 29 januari 2027. Myndigheten konstaterar redan nu att dagens indelning ”inte längre fullt ut speglar de faktiska begränsningarna i elsystemet och att förändringar därför kommer att behövas”.",
          "Men det går inte fort. ”En förändring av elområden är ett stort ingrepp i elmarknaden som tar flera år att genomföra”, skriver Maja Lundbäck. Underlaget blir alltså klart i januari 2027, men själva förändringen tar flera år. Det är skälet till att Svenska kraftnät vill återföra pengar till elkunderna redan nu, i stället för att vänta på nya elområden.",
          "Ska man ta bort elområden? Något sådant beslut finns inte. I maj skrev regeringen och Sverigedemokraterna att Svenska kraftnät ska ta fram underlag snabbare ”för att kunna möjliggöra färre elområden i Sverige, om regeringen så beslutar”. Färre elområden skulle enligt dem kunna ge enklare elhandel, minskade flaskhalsinkomster och högre likviditet på elmarknaden.",
          "Vilka partier vill ta bort elområden? I Elbruks enkät inför valet svarade Centerpartiet och Sverigedemokraterna att de på sikt vill avskaffa elområdena, och Socialdemokraterna och Liberalerna att de på sikt vill ha samma elpris i hela landet. Moderaterna och Kristdemokraterna svarade färre elområden. Vänsterpartiet anser inte att områdena bör slopas helt, och Miljöpartiet vill behålla dagens indelning.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Räkna inte med att få tillbaka pengar för elen från Svenska kraftnät när du gör din budget. Förslaget saknar belopp och datum, och det bygger på myndighetens egen tolkning av regelverket.",
          "Det som är beslutat är regeringens högkostnadsskydd, som är skilt från Svenska kraftnäts förslag. Det aviserades i budgetpropositionen för 2026 och gäller när spotpriset i ett elområde i snitt blir högre än 1,50 kronor per kilowattimme under en kalendermånad. Den del av priset som ligger över gränsen ersätts för 90 procent av de kilowattimmar hushållet har använt, utan moms. Försäkringskassan betalar ut pengarna samlat för oktober, november och december under vårvintern 2027, och den som tidigare har anmält kontouppgifter behöver inte göra något. För 2027 finns inget beslut om högkostnadsskydd.",
          "För oktober blev stödet 7 öre per kilowattimme i elområde 4. I november ligger båda södra områdena hittills över gränsen. När vi skrev om elstödet den 6 november var snittet efter sex dagar 2,98 kronor i elområde 4 och 1,70 i elområde 3. Efter 18 dagar är det 2,76 respektive 1,80 kronor. Det är snittet för hela månaden som avgör.",
          "Räkneexempel: om november skulle landa på samma snitt som de första 18 dagarna blir stödet cirka 1 130 kronor per 1 000 kilowattimmar som hushållet använder i november i elområde 4 och cirka 270 kronor i elområde 3. Det är ett räkneexempel, inte en prognos. Stödet räknas per använd kilowattimme och täcker bara en del av priset över 1,50 kronor, så det lönar sig fortfarande att använda mindre el.",
        ],
        bullets: [
          "Svenska kraftnät vill återföra delar av minst 30 miljarder kronor i flaskhalsinkomster till hårt drabbade elkunder. Hur och hur mycket redovisas senare.",
          "Högkostnadsskyddet ersätter den del av månadssnittet som överstiger 1,50 kronor per kWh, för 90 procent av förbrukningen. Utbetalning under vårvintern 2027.",
          "Regeringsuppdraget om flaskhalsinkomsterna redovisas senast 14 januari 2027 och elområdesutredningen senast 29 januari 2027.",
        ],
      },
    ],
    faq: [
      {
        q: "När får vi tillbaka pengar på elen?",
        a: "Högkostnadsskyddet för oktober, november och december 2026 betalas ut samlat av Försäkringskassan under vårvintern 2027, för de månader då snittpriset i ett elområde har varit högre än 1,50 kronor per kilowattimme. Svenska kraftnäts förslag om att återföra flaskhalsinkomster har inget datum. Myndigheten ska återkomma om hur och i vilken omfattning.",
      },
      {
        q: "Pengar tillbaka på elräkningen – behöver man söka?",
        a: "Nej. Högkostnadsskyddet betalas ut automatiskt av Försäkringskassan. Har du tidigare anmält kontouppgifter till Försäkringskassan behöver du inte göra något. Annars kan du anmäla dem när Försäkringskassan meddelar att det går – pengarna kommer ändå, men det tar längre tid. För Svenska kraftnäts förslag finns ingenting att söka, eftersom inget är beslutat.",
      },
      {
        q: "Betalar Svenska kraftnät ut elstöd?",
        a: "Inte i dag. Högkostnadsskyddet betalas ut av Försäkringskassan. Men elstödet 2022–2023 finansierades med Svenska kraftnäts flaskhalsintäkter, sedan Ei hade godkänt att upp till 55,6 miljarder kronor fick användas. Nu vill Svenska kraftnät återföra delar av årets flaskhalsinkomster till hårt drabbade elkunder, men hur är inte klart.",
      },
      {
        q: "Vad har Ebba Busch sagt om flaskhalsintäkter?",
        a: "När regeringen den 1 september gav Svenska kraftnät i uppdrag att föreslå nya användningsområden för överskottet sa energi- och näringsminister Ebba Busch (KD): ”Svenskarnas elpengar ska komma svenska hushåll och företag till nytta.” Uppdraget ska redovisas senast den 14 januari 2027.",
      },
      {
        q: "Vilka partier vill ta bort elområden?",
        a: "Enligt Elbruks enkät inför valet vill Centerpartiet och Sverigedemokraterna på sikt avskaffa elområdena, medan Socialdemokraterna och Liberalerna på sikt vill ha samma elpris i hela landet. Moderaterna och Kristdemokraterna svarade färre elområden, Vänsterpartiet anser inte att de bör slopas helt och Miljöpartiet vill behålla dagens indelning. Det är positioner, inte beslut.",
      },
    ],
  },

  "forsmark-3-stopp-kortslutning-fyra-av-sex-reaktorer": {
    tldr: [
      "Bara Forsmark 2 och Oskarshamn 3 producerar el. Ringhals 4 och Forsmark 3 planeras åter 20 november, Ringhals 3 den 27:e och Forsmark 1 på full effekt efter 3 december.",
      "Årets dyraste dygn hittills blev 10 november, med 4,44 kr/kWh i elområde 4 och 3,03 i elområde 3. Söndagen 15 november, första dygnet som prissattes efter stoppet, blev månadens billigaste: 1,10 respektive 0,67.",
      "November ligger hittills på 2,86 kr/kWh i elområde 4 och 1,78 i elområde 3, över gränsen för elstöd. Något elstöd efter nyår finns inte i övergångsbudgeten.",
    ],
    sections: [
      {
        h2: "Varför står Forsmark 3 still?",
        body: [
          "Forsmark 3 stoppades vid midnatt natten till lördagen den 14 november. Felet upptäcktes på fredagen, när ett skydd löste ut i elmatningen till ett av reservsystemen för kylning, enligt Martin Danielsson, kommunikatör i beredskap på Forsmark, till UNT. ”Vi har felsökt och lokaliserat felet till en kabel som behöver bytas ut. Skyddet löste ut när kabeln felfungerade”, säger han.",
          "Enligt Forsmark måste samtliga säkerhetssystem fungera för att reaktorn ska kunna vara i drift. Därför står hela Forsmark 3 still medan kabeln byts. Vattenfall skriver att reaktorn har ställts av för att åtgärda ett kablage. I nyhetsrapporteringen beskrivs felet som en kortslutning i kablaget.",
          "Under stoppet passar Forsmark på att kontrollera drivdonsmotorer. Det arbetet var planerat till ett kortare stopp den 11–15 december, och det stoppet kan nu ställas in, enligt Vattenfall.",
        ],
      },
      {
        h2: "När startar Forsmark 3 igen?",
        body: [
          "Vattenfall räknar med att arbetet pågår till den 20 november, då Forsmark 3 ”åter går upp mot full produktion”. I meddelandet till elbörsen Nord Pool anges reaktorn som otillgänglig till och med den 20 november, men Forsmark skriver samtidigt att slutdatumet är osäkert och att meddelandet uppdateras när mer information finns.",
          "Forsmark 3 är den största av Forsmarks tre reaktorer, med 1 172 megawatt. Det är ungefär en fjärdedel av den kärnkraft som nu saknas. Håller planen för återstarten har reaktorn stått still i en vecka.",
        ],
      },
      {
        h2: "Hur många reaktorer står stilla – och när startar Forsmark igen?",
        body: [
          "Fyra av Sveriges sex reaktorer står stilla: Forsmark 1, Forsmark 3, Ringhals 3 och Ringhals 4. Tillsammans är det 4 485 megawatt, enligt reaktorägarnas meddelanden till Nord Pool. Bara Forsmark 2 och Oskarshamn 3 producerar el. Oskarshamn 3 är i drift enligt OKG, som driver reaktorn.",
          "När vi skrev om reaktorerna den 24 oktober stod tre reaktorer still, och Ringhals 3 skulle vara tillbaka den 18 november. Den 30 oktober flyttades återstarten till den 27 november, med motiveringen att de planerade åtgärderna tar längre tid än väntat. Ringhals 3 har då stått still sedan den 4 maj.",
          "Forsmark 1 har haft revision sedan den 6 september och kopplas in igen den 17 november, men bara med den ena av två turbiner: 549 av 1 098 megawatt. Arbetet med den andra turbinen pågår till och med den 3 december, enligt det senaste meddelandet till Nord Pool den 10 november. Svenska kraftnät angav den 9 november i stället den 12 december för den andra generatorn.",
          "Forsmark 2 har dessutom ett planerat stopp från den 27 november till den 2 december. Håller alla planer går de sex reaktorerna samtidigt först i början av december. Så här ser status ut för kärnkraften i Sverige den 15 november:",
        ],
        bullets: [
          "Forsmark 1 (1 098 MW): revision sedan 6 september. Halv effekt från 17 november, full effekt efter 3 december.",
          "Forsmark 2 (1 121 MW): i drift. Planerat stopp 27 november–2 december.",
          "Forsmark 3 (1 172 MW): ur drift sedan 14 november på grund av kabelfelet. Planerad åter 20 november, datumet är osäkert.",
          "Ringhals 3 (1 081 MW): ur drift sedan 4 maj. Planerad åter 27 november.",
          "Ringhals 4 (1 134 MW): ur drift sedan 2 september. Planerad åter 20 november.",
          "Oskarshamn 3: i drift enligt OKG.",
        ],
      },
      {
        h2: "Vad betyder stoppet för elpriset?",
        body: [
          "Elmarknadsanalytikern Christian Holtz säger till TT att stoppet ”får stora konsekvenser för elpriset i södra Sverige framför allt”. Enligt honom blir effekten dubbel: det produceras mindre el i södra Sverige, och det blir svårare att föra över el norrifrån.",
          "Svenska kraftnät pekade redan den 9 november på låga europeiska gaslager, ett osäkert omvärldsläge, ansträngda vattenmagasin i södra Norge och den begränsade kärnkraftsproduktionen som orsaker till den höga prisnivån.",
          "Än så länge har priset ändå sjunkit. Elpriset för ett dygn sätts på elbörsen dagen före, så lördagens priser var redan satta när Forsmark meddelade stoppet till elbörsen på fredagskvällen. Årets dyraste dygn hittills var tisdagen den 10 november, med 4,44 kronor per kilowattimme i elområde 4 och 3,03 kronor i elområde 3, enligt Nord Pool. Sedan sjönk priset. Söndagen den 15 november, det första dygnet som prissattes efter stoppet, blev novembers billigaste hittills: 1,10 kronor i elområde 4 och 0,67 kronor i elområde 3, enligt Nord Pools preliminära priser.",
          "Över hela november har elen hittills kostat 2,86 kronor per kilowattimme i elområde 4 och 1,78 kronor i elområde 3. I norr har snittet legat på 29 öre i både elområde 1 och 2. Alla priser är spotpriser utan moms, energiskatt, nätavgift och elhandlarens påslag.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Elstödet för november avgörs av hela månadens snittpris. Högkostnadsskyddet ersätter den del av snittpriset som ligger över 1,50 kronor per kilowattimme, för 90 procent av den el hushållet har använt. Räkneillustration: landar november på 2,86 kronor i elområde 4 blir stödet cirka 1 230 kronor per 1 000 kilowattimmar som hushållet använder i november. I elområde 3 skulle 1,78 kronor ge cirka 250 kronor. Stödet för oktober, november och december betalas ut samlat under vårvintern 2027.",
          "Efter nyår finns i dag inget beslutat elstöd. Övergångsbudgeten som lämnades till riksdagen den 12 november innehåller ingen förlängning. ”Vi har ingen befogenhet att förlänga elstödet. Det blir upp till en ny regering att avgöra”, säger finansminister Elisabeth Svantesson (M) enligt Aktuell Hållbarhet. Budgetramarna ska beslutas den 9 december.",
          "Med rörligt elpris eller kvartspris betalar du det pris som gäller när du använder elen. Skillnaden inom ett dygn kan vara stor: den 10 november kostade en kvart i elområde 4 mellan 2,35 och 6,54 kronor. Priserna för nästa dygn syns dagen före, och det lönar sig att flytta disk, tvätt och elbilsladdning till de billigaste kvartarna.",
          "Räkna inte med att reaktorerna är tillbaka exakt på utsatt dag. Ringhals 3:s återstart har flyttats flera gånger sedan i somras, och för Forsmark 3 kallas slutdatumet osäkert.",
        ],
      },
    ],
    faq: [
      {
        q: "Varför står Forsmark 3 still?",
        a: "Ett skydd löste ut den 13 november i elmatningen till ett av reaktorns reservsystem för kylning. Felet har spårats till en kabel som måste bytas. Eftersom alla säkerhetssystem måste fungera för att reaktorn ska få vara i drift står den still sedan midnatt natten till den 14 november.",
      },
      {
        q: "När startar Forsmark 3 igen?",
        a: "Enligt Vattenfall den 20 november, då reaktorn åter går upp mot full produktion. I meddelandet till Nord Pool skriver Forsmark att slutdatumet är osäkert.",
      },
      {
        q: "Hur många reaktorer står stilla?",
        a: "Fyra av sex den 15 november: Forsmark 1, Forsmark 3, Ringhals 3 och Ringhals 4, sammanlagt 4 485 megawatt. Forsmark 2 och Oskarshamn 3 är i drift.",
      },
      {
        q: "När startar Forsmark igen?",
        a: "Forsmark 1 kopplas in med halv effekt den 17 november och väntas ge full effekt efter den 3 december. Forsmark 3 planeras åter den 20 november. Forsmark 2 har ett planerat stopp mellan den 27 november och den 2 december.",
      },
      {
        q: "Blir elpriset dyrare när Forsmark 3 står still?",
        a: "Elmarknadsanalytikern Christian Holtz säger till TT att stoppet får stora konsekvenser för elpriset, framför allt i södra Sverige. Det första dygnet som prissattes efter stoppet, söndagen den 15 november, blev ändå novembers billigaste hittills i elområde 3 och 4.",
      },
    ],
  },
  "behover-man-soka-elstod-forsakringskassan-utbetalning-2027": {
    tldr: [
      "Elkunderna i elområde 4 delar på 30 miljoner kronor för oktober, enligt finansminister Elisabeth Svantesson. En villa med direktverkande el får ”runt hundra kronor”, sa Ebba Busch.",
      "Stödet är 90 procent av förbrukningen gånger den del av månadssnittet som ligger över 1,50 kronor. I oktober var det 6,67 öre, alltså cirka 6 öre per använd kilowattimme.",
      "De sex första dagarna i november kostade elen 2,98 kronor i elområde 4 och 1,70 i elområde 3. Terminerna pekar på över gränsen i båda för hela månaden.",
    ],
    sections: [
      {
        h2: "Behöver man söka elstöd?",
        body: [
          "Nej, elstödet kommer automatiskt. Försäkringskassan betalar ut det och elkunderna behöver inte söka, enligt regeringen. Beskedet kom den 3 november, när energi- och näringsminister Ebba Busch (KD) och finansminister Elisabeth Svantesson (M) presenterade hur högkostnadsskyddet ska utformas.",
          "Pengarna dröjer. Regeringen vill göra en samlad utbetalning för oktober, november och december 2026, och den sker under vårvintern 2027. Enligt TT är skälet att den administrativa kostnaden inte ska bli orimlig i förhållande till pengarna som betalas ut.",
          "När vi skrev om oktobers utfall den 30 oktober var det inte bestämt hur stödet skulle utformas eller betalas ut. Samma dag skrev regeringen att den behöver besluta om en stödförordning för att införa elstödet. På pressträffen sa Ebba Busch enligt TT: ”Vi aktiverar högkostnadsskyddet. Beslutad politik ligger fast, trots att vi har en övergångsregering.”",
        ],
      },
      {
        h2: "Hur mycket elstöd får man tillbaka?",
        body: [
          "För oktober blir det små belopp. Spotpriset i elområde 4 landade på 1,57 kronor per kilowattimme i snitt, och stödet gäller bara den del som ligger över gränsen 1,50 kronor. I regeringens exempel får en villa som använder 10 000 kilowattimmar per år 48 kronor för oktober.",
          "En villa med direktverkande el som använder 20 000 kilowattimmar per år får 96 kronor. En större lägenhet med 5 000 kilowattimmar får 24 kronor och en mindre lägenhet med 2 500 kilowattimmar 12 kronor. Exemplen bygger på att oktober står för 8 procent av årsförbrukningen.",
          "Uppgiften om ”runt hundra kronor” gäller alltså en villa med direktverkande el. ”En familj som bor i villa med direktverkande el, med en räkning på ett par tusenlappar per månad, kommer att få runt hundra kronor”, sa Ebba Busch enligt TT.",
          "Totalt delar elkunderna i elområde 4 på 30 miljoner kronor för oktober. ”Det är vad oktober kommer att kosta”, sa Elisabeth Svantesson enligt TT.",
        ],
      },
      {
        h2: "Elstöd per kWh – hur räknas det?",
        body: [
          "Stödet räknas på månadens genomsnittliga spotpris i elområdet. Den del som överstiger 1,50 kronor per kilowattimme ersätts, för 90 procent av de kilowattimmar hushållet har använt under månaden.",
          "I oktober låg månadsmedelpriset i elområde 4 6,67 öre över gränsen, och det är den stödnivå regeringen räknar med i sina exempel. Med 90 procent av förbrukningen blir det cirka 6 öre per använd kilowattimme. En villa som använder 800 kilowattimmar i oktober, alltså 8 procent av 10 000, får 48 kronor. Exemplen räknar inte med nätavgift, skatter eller moms.",
        ],
      },
      {
        h2: "Blir det elstöd för november – och i elområde 3?",
        body: [
          "Det avgörs av snittpriset för hela november. Hittills ligger både elområde 4 och elområde 3 över gränsen. De sex första dagarna kostade elen 2,98 kronor per kilowattimme i snitt i elområde 4 och 1,70 kronor i elområde 3, enligt Nord Pool. I norr låg snittet på 0,14 kronor i elområde 2 och 0,19 kronor i elområde 1.",
          "Marknaden räknar med att det håller i sig. Den 5 november motsvarade terminerna på börsen Euronext 2,26 kronor per kilowattimme för november i elområde 4 och 1,69 kronor i elområde 3, omräknat med Riksbankens eurokurs samma dag, 10,98 kronor. Områdeskontrakten för november hade inga avslut den dagen, så kursen bygger inte på affärer. För december låg nivån på 1,68 kronor i elområde 4 och 1,31 kronor i elområde 3.",
          "Elområde 3 nådde inte gränsen i oktober, då snittet blev 0,82 kronor. Christian Holtz, analytiker på Polite Energy, tror enligt TT att även elområde 3 kommer att omfattas av stödet framöver. Han bedömer att stödet för november och december ser ut att bli betydligt högre än de 30 miljonerna för oktober.",
          "Räkneillustration: landar november på 2,26 kronor i elområde 4, som terminen pekar på, blir stödet cirka 680 kronor per 1 000 kilowattimmar som hushållet använder i november. I elområde 3 skulle 1,69 kronor ge cirka 170 kronor per 1 000 kilowattimmar. Terminer är marknadens förväntningar, inte ett facit, och de ändras varje handelsdag.",
        ],
      },
      {
        h2: "Finns högkostnadsskyddet kvar efter nyår?",
        body: [
          "Enligt regeringen gäller högkostnadsskyddet under 2026. I den budget för 2027 som övergångsregeringen är på väg att lägga fram kommer inget nytt stödsystem, enligt TT. Finansminister Elisabeth Svantesson sa enligt Montel den 3 november att det är osäkert om högkostnadsskyddet finns kvar efter årsskiftet.",
          "Regeringsfrågan är fortfarande öppen. Den 3 november röstade riksdagen nej till talmannens förslag att göra Elisabeth Thand Ringqvist (C) till statsminister. Talmannen gav samma dag Ulf Kristersson (M) i uppdrag att sondera förutsättningarna för att bilda en regering, och han ska rapportera senast den 10 november.",
          "Hur en övergångsbudget fungerar och vad den betyder för tillfälliga stöd beskrev vi i artikeln om oktobers utfall den 30 oktober.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Räkna inte med stödet som en lättnad i vinter. För en villa som använder 10 000 kilowattimmar per år blir elkostnaden för oktober 1 253 kronor i regeringens exempel, före nätavgift, skatter och moms. Stödet på 48 kronor motsvarar knappt 4 procent av det, och pengarna kommer först under vårvintern 2027.",
          "November kan ge mer om priserna håller i sig, men räkningen kommer först. Med ett rörligt elavtal betalar du novembers el på nästa faktura, medan stödet för samma månad kommer i vår.",
          "Det du själv kan påverka är när du använder el. Den 6 november kostade en kvart i elområde 4 mellan 2,20 och 4,59 kronor per kilowattimme. Med ett avtal som följer spotpriset lönar det sig att flytta tvätt, disk och elbilsladdning till de billigare timmarna.",
        ],
        bullets: [
          "Ansökan: behövs inte. Försäkringskassan betalar ut automatiskt.",
          "Utbetalning: samlad för oktober–december 2026, under vårvintern 2027.",
          "Beräkning: 90 procent av förbrukade kWh gånger den del av månadssnittet som överstiger 1,50 kr/kWh.",
          "Oktober, elområde 4: 6,67 öre över gränsen. Villa med 10 000 kWh per år: 48 kr. Villa med direktverkande el, 20 000 kWh: 96 kr.",
          "November 1–6: elområde 4 2,98 kr/kWh och elområde 3 1,70 kr/kWh. Terminer 5 november: 2,26 respektive 1,69 kr/kWh.",
        ],
      },
    ],
    faq: [
      {
        q: "Behöver man söka elstöd?",
        a: "Nej. Försäkringskassan betalar ut elstödet automatiskt, utan ansökan, enligt regeringens besked den 3 november. Utbetalningen görs samlat för oktober, november och december 2026.",
      },
      {
        q: "Hur mycket elstöd får man för en villa?",
        a: "För oktober i elområde 4 får en villa som använder 10 000 kilowattimmar per år 48 kronor, och en villa med direktverkande el som använder 20 000 kilowattimmar 96 kronor, enligt regeringens exempel. November och december kan ge mer om priserna ligger kvar över gränsen.",
      },
      {
        q: "När betalas elstödet ut för privatpersoner?",
        a: "Under vårvintern 2027. Regeringen betalar ut stödet för oktober, november och december 2026 i en enda utbetalning, för att den administrativa kostnaden inte ska bli orimlig i förhållande till beloppen.",
      },
      {
        q: "Får man elstöd i elområde 3?",
        a: "Inte för oktober, då snittpriset i elområde 3 blev 0,82 kronor per kilowattimme. För november avgörs det av månadssnittet. De sex första dagarna låg elområde 3 på 1,70 kronor, och terminen för november motsvarade 1,69 kronor den 5 november.",
      },
      {
        q: "Hur räknas elstödet per kWh?",
        a: "Du får ersättning för den del av månadens genomsnittliga spotpris som ligger över 1,50 kronor per kilowattimme, för 90 procent av de kilowattimmar du använt. I oktober var det 6,67 öre över gränsen i elområde 4, alltså cirka 6 öre per använd kilowattimme.",
      },
    ],
  },
  "elstod-oktober-2026-elomrade-4-hogkostnadsskydd": {
    tldr: [
      "Avgörandet kom sista veckan: dygnspriserna 28–31 oktober låg mellan 2,44 och 3,32 kr/kWh, och enskilda kvartar kostade 5,88 kr. Marginalen mot gränsen blev 7 öre.",
      "Hur stödet räknas och betalas ut är inte bestämt. Enligt Ebba Busch kan övergångsregeringen besluta om en stödförordning för utformning och utbetalning.",
      "Skyddet gäller året ut, och terminerna pekar på över 1,50 kronor i elområde 4 även i november och december. I en övergångsbudget förlängs inte tillfälliga satsningar som upphör vid årsskiftet.",
    ],
    sections: [
      {
        h2: "Blir det elstöd för oktober 2026?",
        body: [
          "Gränsen för högkostnadsskyddet är passerad i elområde 4, men hur mycket det ger och när det betalas ut är ännu inte bestämt. Spotpriset i södra Sverige landade på 1,57 kronor per kilowattimme i snitt för oktober, enligt Nord Pools månadssnitt. Regeringens högkostnadsskydd gäller när det genomsnittliga spotpriset under en kalendermånad överstiger 1,50 kronor per kilowattimme inom ett elområde.",
          "Det är första gången i år som något elområde når dit. Dyrast före oktober var september, med 1,20 kronor, och januari och februari, med 1,13 kronor vardera i elområde 4.",
          "Det avgjordes den sista veckan. Efter den 27 oktober låg elområde 4 på 1,38 kronor i snitt. Sedan kostade elen 2,44 kronor den 28 oktober, 3,32 kronor den 29 oktober, 2,79 kronor den 30 oktober och 2,72 kronor den 31 oktober i dygnssnitt. Den 29 oktober kostade enskilda kvartar 5,88 kronor. Enligt TT drev skenande gaspriser upp elpriset på kontinenten, särskilt i Tyskland, samtidigt som vinden avtog efter helgens blåsväder. Det tidigare dygnsrekordet i år i elområde 4 var strax över 3 kronor, den 14 september.",
          "Bedömningarna gick isär in i det sista. Den 28 oktober räknade energiekonomen Claes Hemberg med 1,39 kronor för oktober och skrev att elstödet skulle missas med 11 öre. Då var bara det första av de fyra dyra dygnen känt.",
        ],
      },
      {
        h2: "Elstöd i elområde 4: hur ska det betalas ut?",
        body: [
          "Det är inte bestämt. Regeringens frågor och svar säger när skyddet gäller, men inte hur stor ersättningen blir eller hur den betalas ut. Energi- och näringsminister Ebba Busch (KD) sa den 22 oktober, enligt TT: ”Övergångsregeringen kan fatta beslut om en stödförordning som reglerar detaljer för utformning och utbetalning.”",
          "Om ersättningen motsvarar den del av spotpriset som ligger över gränsen blir det små belopp: 7 öre per kilowattimme, alltså 70 kronor per 1 000 kilowattimmar, exklusive moms. Det är en räkneillustration, inte ett besked om hur stödet blir.",
          "Gränsen räknas per elområde. I oktober passerades den bara i elområde 4, alltså södra Götaland. Elområde 3 landade på 0,82 kronor, elområde 2 på 0,37 kronor och elområde 1 på 0,30 kronor.",
        ],
      },
      {
        h2: "Får man elstöd varje månad?",
        body: [
          "Nej, bara de månader då snittpriset i ditt elområde överstiger 1,50 kronor per kilowattimme. Skyddet gäller under hela 2026, så även november och december kan komma i fråga.",
          "Marknaden räknar med att elområde 4 hamnar över gränsen även då. Den 29 oktober motsvarade terminerna på börsen Euronext cirka 2,03 kronor per kilowattimme för november och 1,62 kronor för december i elområde 4, omräknat med Riksbankens eurokurs samma dag, 11,00 kronor. Terminer är marknadens förväntningar, inte ett facit, och de ändras varje handelsdag.",
          "Bedömningarna går isär här också. Claes Hemberg räknade den 28 oktober med cirka 1,30 kronor i södra Sverige i november och december, alltså under gränsen.",
        ],
      },
      {
        h2: "Högkostnadsskydd el 2027 – försvinner skyddet vid årsskiftet?",
        body: [
          "Enligt regeringen gäller skyddet under hela 2026. Om riksdagen får en övergångsbudget för 2027 följer den principen att uppenbart tillfälliga satsningar som skulle upphöra vid årets utgång inte förlängs.",
          "Det spelar roll, eftersom januari ser dyr ut. Den 29 oktober motsvarade terminen för januari 2027 cirka 1,74 kronor per kilowattimme i elområde 4. Systempriset, ett gemensamt nordiskt referenspris, handlades för februari till 1,64 kronor och för mars till 1,26 kronor.",
          "En övergångsbudget gäller tills en ny regering har tillträtt och riksdagen har beslutat om den nya regeringens ändringsbudget. En ny regering kan alltså ändra budgeten senare.",
        ],
      },
      {
        h2: "Vad innebär en övergångsbudget?",
        body: [
          "En övergångsbudget är den budget en övergångsregering lämnar när ingen ny regering har tillträtt. Budgetpropositionen för 2027 ska lämnas till riksdagen senast den 12 november. Har en ny regering inte tillträtt då lämnar övergångsregeringen en övergångsbudget, enligt Finansdepartementet.",
          "Huvudprincipen är att 2026 års anslagsnivåer gäller även 2027. Undantag görs bland annat för pris- och löneomräkning, för regelstyrda system som justeras efter ändrade volymer och för beslutade lagar och avtal. Politiskt okontroversiella lagförslag tas med om det råder samsyn om dem. Principerna är avstämda med samtliga riksdagspartier och utgår från dem som användes vid övergångsbudgeten för 2019.",
          "Om det blir en ny regering före den 12 november avgörs bland annat den 3 november. Då prövar riksdagen klockan 13.00 talmannens förslag att Elisabeth Thand Ringqvist (C) blir statsminister för en regering med Centerpartiet, Socialdemokraterna, Kristdemokraterna, Miljöpartiet och Liberalerna.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Ett eventuellt stöd för oktober blir litet jämfört med räkningen. Spotpriset i elområde 4 var 1,57 kronor i oktober, mot 0,71 kronor i oktober 2025. Med 25 procent moms är det 1,08 kronor mer per kilowattimme än i fjol, före energiskatt, påslag och nätavgift. Per 1 000 kilowattimmar blir det cirka 1 080 kronor.",
          "Räkna inte med stödet framåt. Det gäller bara månader över gränsen, beloppen blir små nära gränsen, och skyddet gäller enligt regeringen bara 2026.",
          "Det du själv kan påverka är när du använder el. I oktober varierade dygnssnittet i elområde 4 mellan 9 öre den 25 oktober och 3,32 kronor den 29 oktober. Med ett avtal som följer spotpriset lönar det sig att flytta tvätt, elbilsladdning och uppvärmning till billigare timmar och dagar.",
        ],
        bullets: [
          "Elområde 4, oktober 2026: 1,57 kr/kWh i snitt. Gränsen för högkostnadsskyddet är 1,50 kr/kWh i månadssnitt.",
          "Elområde 3: 0,82 kr/kWh, elområde 2: 0,37 kr/kWh, elområde 1: 0,30 kr/kWh.",
          "Terminer 29 oktober, elområde 4: november 2,03, december 1,62 och januari 2027 1,74 kr/kWh.",
          "Utformning och utbetalning: inte bestämt. Enligt Ebba Busch kan övergångsregeringen besluta om en stödförordning.",
          "2027: en övergångsbudget förlänger inte tillfälliga satsningar som upphör vid årsskiftet.",
        ],
      },
    ],
    faq: [
      {
        q: "Blir det elstöd för oktober 2026?",
        a: "I elområde 4 har gränsen passerats: spotpriset blev 1,57 kronor per kilowattimme i snitt, enligt Nord Pool. Högkostnadsskyddet gäller när månadssnittet i ett elområde överstiger 1,50 kronor. Hur stor ersättningen blir och när den betalas ut är inte bestämt.",
      },
      {
        q: "Gäller elstödet i hela Sverige?",
        a: "Nej. Gränsen räknas per elområde, och i oktober passerades den bara i elområde 4. Elområde 3 landade på 0,82 kronor, elområde 2 på 0,37 kronor och elområde 1 på 0,30 kronor.",
      },
      {
        q: "Får man elstöd varje månad?",
        a: "Nej, bara de månader då snittpriset i ditt elområde överstiger 1,50 kronor per kilowattimme. Skyddet gäller till och med december 2026. Terminerna pekar på över 1,50 kronor i elområde 4 även i november och december, men det är förväntningar.",
      },
      {
        q: "Vad innebär en övergångsbudget?",
        a: "Det är den budget en övergångsregering lämnar om ingen ny regering har tillträtt när budgeten ska läggas, senast den 12 november. Huvudprincipen är att 2026 års anslag gäller även 2027, och uppenbart tillfälliga satsningar som upphör vid årsskiftet förlängs inte.",
      },
      {
        q: "Finns högkostnadsskyddet för el kvar 2027?",
        a: "Enligt regeringen gäller skyddet under hela 2026, och i en övergångsbudget förlängs inte tillfälliga satsningar som upphör vid årsskiftet. En ny regering kan ändra budgeten senare i en ändringsbudget.",
      },
    ],
  },
  "elpris-november-2026-terminer-prognos": {
    tldr: [
      "Novemberterminen för det nordiska systempriset steg från 108,75 till 131,46 euro per megawattimme mellan 19 och 26 oktober, 21 procent. Nästan 15 euro av uppgången kom på måndagen.",
      "Elområde 4 har kostat 1,38 kronor i snitt den 1–27 oktober. För att oktober ska passera 1,50 behöver resten av månaden kosta omkring 2,30 kronor, i nivå med månadens dyraste dygn.",
      "Terminerna ligger högt till och med februari och vänder nedåt först i mars. Med energiskatt och moms motsvarar novemberterminen cirka 2,83 kronor per kWh i elområde 4, före påslag och nätavgift.",
    ],
    sections: [
      {
        h2: "Vad blir elpriset i november 2026?",
        body: [
          "Ingen vet säkert, men terminsmarknaden ger en fingervisning. På börsen Euronext handlas kontrakt för el som levereras i november. Den 26 oktober stängde novemberkontraktet för det nordiska systempriset på 131,46 euro per megawattimme. Prisskillnaden mot varje elområde handlas i egna kontrakt: plus 39,15 euro för elområde 4 och minus 19,00 euro för elområde 3. Det ger 170,61 euro i elområde 4 och 112,46 euro i elområde 3.",
          "Omräknat med Riksbankens eurokurs samma dag, 11,14 kronor, motsvarar det cirka 1,90 kronor per kilowattimme i elområde 4 och 1,25 kronor i elområde 3, exklusive moms och skatter. Systempriset, ett gemensamt nordiskt referenspris, ligger på 1,46 kronor.",
          "Uppgången har gått fort. Den 19 oktober stod systemprisets novemberkontrakt på 108,75 euro, och på en vecka steg det 21 procent. Nästan 15 euro av ökningen kom på måndagen den 26 oktober. Räknat per elområde steg novemberterminen med 23 procent i elområde 4 och med 20 procent i elområde 3.",
          "Terminspriset är inget facit. Det är vad köpare och säljare i dag är beredda att betala för el i november, och det ändras varje handelsdag. Kontrakten räknas till slut av mot Nord Pools spotpriser under november. Områdeskontrakten handlas dessutom mer sällan än systempriset: den 26 oktober gjordes inga affärer i novemberkontrakten för elområde 3 och 4, så stängningskursen bygger inte på avslut den dagen.",
          "Norra Sverige ligger betydligt lägre. I elområde 1 och 2 har oktober hittills kostat 31 respektive 37 öre per kilowattimme i snitt, enligt Nord Pool. Elbolaget Bixia räknar med 68–69 öre i båda områdena för oktober–december.",
        ],
      },
      {
        h2: "Elpris november 2025: vad kostade elen förra året?",
        body: [
          "Med terminspriset blir november 2026 mer än dubbelt så dyr som november 2025 i elområde 4 och cirka 80 procent dyrare i elområde 3. Oktober har redan dragit iväg i söder: den 1–27 oktober kostade elen 1,38 kronor per kilowattimme i elområde 4 och 73 öre i elområde 3, mot 37 öre i elområde 2 och 31 öre i elområde 1.",
          "Så här mycket kostade elen i november de två senaste åren, enligt Nord Pools månadssnitt för spotpriset, exklusive moms och skatter:",
        ],
        bullets: [
          "Elområde 1 (Luleå): 25 öre per kWh i november 2024 och 37 öre i november 2025.",
          "Elområde 2 (Sundsvall): 18 öre 2024 och 34 öre 2025.",
          "Elområde 3 (Stockholm): 67 öre 2024 och 70 öre 2025.",
          "Elområde 4 (Malmö): 85 öre 2024 och 81 öre 2025.",
        ],
      },
      {
        h2: "Elpris prognos november: terminen ligger över Bixias höstprognos",
        body: [
          "Elbolaget Bixia gjorde i september en prognos för oktober–december 2026: 1,38 kronor per kilowattimme i elområde 4, 1,14 kronor i elområde 3 och 68–69 öre i elområde 1 och 2. Systempriset väntades landa på 1,25 kronor, mer än dubbelt så högt som hösten 2025, då det låg på 56 öre.",
          "Hittills går utfallet isär med prognosen. I elområde 4 ligger oktober på 1,38 kronor, samma nivå som Bixias prognos för hela kvartalet. I elområde 3 har oktober i stället kostat 73 öre, långt under prognosen, och i norr 31–37 öre. Novemberterminen för elområde 4, 1,90 kronor, ligger däremot över Bixias snitt för kvartalet.",
          "Bixia pekar också på vad som kan pressa priset: milt väder och mycket nederbörd. Enligt bolaget kan elförbrukningen i Sverige skilja upp mot 15 procent mellan en kall och en mild vinter, och en pågående super-El Niño bidrar sannolikt till mildare temperaturer än normalt fram till februari 2027. ”Vid mycket regn och snö tidigt på säsongen kommer vattenkraftsproducenterna släppa lite på kranarna redan i december eller januari för att undvika överfulla magasin och dumpade priser framåt sommaren. Då blir det pyspunka på de höga elpriserna”, säger Johan Sigvardsson, elmarknadsanalytiker på Bixia, i prognosen.",
        ],
      },
      {
        h2: "Fyllnadsgrad i vattenmagasinen 2026: sex procentenheter under det normala",
        body: [
          "Vecka 42, den 12–18 oktober, var de svenska vattenmagasinen fyllda till 74,7 procent, enligt Energiföretagens veckorapport Kraftläget. Det normala för veckan, snittet för 1960–2025, är 80,7 procent. Tillrinningen, alltså det vatten som rann till under veckan, var 91 procent av medianen för samma period.",
          "Läget skiljer sig mellan elområdena. Magasinen var fyllda till 82,0 procent i elområde 2, 70,0 procent i elområde 1 och 63,5 procent i elområde 3. Elområde 4 har mycket små magasin: där fanns 42 gigawattimmar lagrat, av landets totalt 25 062.",
          "Bixia beskrev i september ett underskott i den hydrologiska balansen i Norden på 17 terawattimmar, efter en snöfattig vinter och en vår och sommar utan extra nederbörd. ”I vanliga fall är vattenkraften vår krockkudde mot höga priser på kontinenten men i år räcker den inte till”, sa Johan Sigvardsson.",
          "Kärnkraften har också gett mindre. Under vecka 42 producerade de svenska reaktorerna 608 gigawattimmar, 16 procent mindre än samma vecka i fjol, och sedan årsskiftet 11 procent mindre. När de avställda reaktorerna väntas tillbaka gick vi igenom i artikeln den 24 oktober.",
          "Den tredje faktorn är gasen. Enligt Bixia har konflikten i Hormuzsundet pressat Europas gaslager till den lägsta nivån sedan 2013, och när prognosen gjordes hade gaspriserna på kontinenten fördubblats sedan den 1 juli. Energiekonomen Claes Hemberg ser krisen i Hormuzsundet som den främsta orsaken till årets prisuppgång, före bristen på svensk vattenkraft och kärnkraft.",
        ],
      },
      {
        h2: "Elpris december 2026 – och när sjunker elpriset?",
        body: [
          "Terminerna pekar på fortsatt höga priser hela vintern. För december låg terminen den 26 oktober på cirka 1,63 kronor per kilowattimme i elområde 4 och 1,18 kronor i elområde 3. Januari 2027 är dyrare: 1,74 kronor i elområde 4 och 1,43 kronor i elområde 3.",
          "För elområdena finns månadskontrakt bara till och med januari, men systempriset ger en bild av resten av vintern: 1,63 kronor för februari, 1,21 kronor för mars och 1,00 krona för april. Enligt terminerna vänder priset alltså nedåt först i mars.",
          "Claes Hemberg gör en liknande bedömning. Han skriver att ”januari kan bli den högsta och sista pristoppen på flera år. Den blir dyr, kanske 180 öre i södra delarna, men sedan blir det billigare”. Enligt Hemberg dämpas effekterna av Hormuzkrisen de närmaste kvartalen, men det syns på elnotan först på vårkanten.",
          "Både terminer och bedömningar kan ändras snabbt. Novemberterminen för elområde 4 motsvarade omkring 1,54 kronor den 19 oktober och 1,90 kronor en vecka senare.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Räkna med att november blir dyrare än i fjol, framför allt i söder. Med terminspriset, energiskatten på 36,0 öre och 25 procent moms kostar en kilowattimme cirka 2,83 kronor i elområde 4 och 2,02 kronor i elområde 3, före elhandlarens påslag och elnätsavgiften. I november 2025 var motsvarande pris 1,56 respektive 1,42 kronor, då med en energiskatt på 43,9 öre.",
          "Blir utfallet som terminen kostar det alltså cirka 1 270 kronor mer per 1 000 kilowattimmar i elområde 4 och cirka 600 kronor mer i elområde 3 än i november 2025. För helåret räknar Claes Hemberg med att ett vanligt villahushåll betalar 4 700–6 400 kronor mer för el och elnät 2026 än 2025.",
          "Högkostnadsskyddet kan bli aktuellt i elområde 4. Enligt regeringen gäller det om det genomsnittliga spotpriset under en kalendermånad överstiger 1,50 kronor per kilowattimme i ett elområde. Oktober når dit bara om de fyra sista dagarna kostar omkring 2,30 kronor i snitt. Novemberterminen, 1,90 kronor, ligger däremot över gränsen. Av regeringens frågor och svar framgår inte hur stor ersättningen blir eller när den skulle betalas ut. Det som är känt gick vi igenom den 12 oktober.",
          "Det du själv kan påverka är när du använder el. Spotpriset svänger kraftigt: i oktober har dygnssnittet i elområde 4 legat mellan 9 öre den 25 oktober och 2,31 kronor den 19 oktober. Med ett avtal som följer spotpriset lönar det sig att flytta förbrukning från dyra till billiga timmar och dagar.",
        ],
        bullets: [
          "Terminspris november 2026 (26 oktober): cirka 1,90 kr/kWh i elområde 4 och 1,25 kr/kWh i elområde 3, exklusive moms och skatt.",
          "Elpris november 2025: 81 öre i elområde 4, 70 öre i elområde 3, 34 öre i elområde 2 och 37 öre i elområde 1.",
          "Oktober 2026 (1–27 oktober): 1,38 kr/kWh i elområde 4. Gränsen för högkostnadsskyddet är 1,50 kr/kWh i månadssnitt.",
          "December 2026 enligt terminerna: cirka 1,63 kr/kWh i elområde 4 och 1,18 kr/kWh i elområde 3.",
          "Vattenmagasinen: 74,7 procent fyllda vecka 42, mot normalt 80,7 procent.",
        ],
      },
    ],
    faq: [
      {
        q: "Vad blir elpriset i november 2026?",
        a: "Det avgörs av spotpriset under november, men terminerna ger en fingervisning. Den 26 oktober motsvarade de cirka 1,90 kronor per kilowattimme i elområde 4 och 1,25 kronor i elområde 3, exklusive moms och skatter. Med energiskatt och moms blir det cirka 2,83 respektive 2,02 kronor, före påslag och nätavgift.",
      },
      {
        q: "Vad var elpriset i november 2025?",
        a: "Enligt Nord Pools månadssnitt kostade elen i november 2025 i snitt 37 öre per kilowattimme i elområde 1, 34 öre i elområde 2, 70 öre i elområde 3 och 81 öre i elområde 4, exklusive moms och skatter.",
      },
      {
        q: "När sjunker elpriset?",
        a: "Enligt terminerna den 26 oktober ligger priset högt till och med februari 2027 och sjunker i mars och april, då systempriset handlas till 1,21 respektive 1,00 krona per kilowattimme. Energiekonomen Claes Hemberg bedömer att januari kan bli den sista pristoppen på flera år. Det är förväntningar, inga löften.",
      },
      {
        q: "Vad är ett terminspris på el?",
        a: "Ett terminspris är priset på ett kontrakt för el som levereras under en viss period framåt i tiden, till exempel november. Nordiska elterminer handlas på Euronext i euro per megawattimme och räknas av mot Nord Pools systempris. Skillnaden mot ett enskilt elområde handlas i separata kontrakt, så kallade EPAD.",
      },
      {
        q: "Hur fulla är vattenmagasinen 2026?",
        a: "Vecka 42 (12–18 oktober) var de svenska vattenmagasinen fyllda till 74,7 procent, enligt Energiföretagen. Det normala för veckan, snittet för 1960–2025, är 80,7 procent. Fyllnadsgraden var 63,5 procent i elområde 3 och 82,0 procent i elområde 2.",
      },
    ],
  },
  "nar-startar-ringhals-4-igen-karnkraft-ur-drift-november-2026": {
    tldr: [
      "Ringhals 3 har stått still sedan 4 maj och skulle enligt planen ha varit tillbaka i juli. Sedan juni har återstarten skjutits upp fem gånger, senast den 23 oktober.",
      "Forsmark 1 kopplas in den 17 november men ger bara 520 av 1 098 megawatt till och med 12 december, eftersom arbetet på en av turbinerna fortsätter.",
      "Enligt Vattenfall kan återstarterna bidra till att stabilisera priserna, om inga nya förseningar kommer. Vattenbristen i Norge och gasmarknaden kan dra åt andra hållet.",
    ],
    sections: [
      {
        h2: "Vilka kärnkraftverk står stilla just nu?",
        body: [
          "Sverige har sex kärnkraftsreaktorer: tre i Forsmark, två i Ringhals och en i Oskarshamn. Den 24 oktober producerar hälften av dem ingen el. Ringhals 3, Ringhals 4 och Forsmark 1 står på 0 megawatt enligt Vattenfalls driftdata, medan Forsmark 2 och Forsmark 3 går. Oskarshamn 3 är också i drift enligt OKG, som driver reaktorn.",
          "De tre avställda reaktorerna har tillsammans en installerad effekt på 3 313 megawatt: 1 081 megawatt i Ringhals 3, 1 134 i Ringhals 4 och 1 098 i Forsmark 1. Det framgår av bolagens meddelanden till elbörsen Nord Pool, där alla tre är registrerade i elområde 3.",
        ],
      },
      {
        h2: "När startar Ringhals 3 och 4 igen?",
        body: [
          "Den 20 oktober meddelade Vattenfall nya datum för båda reaktorerna. Ringhals 4 tidigareläggs tio dagar och beräknas vara tillbaka på nätet den 20 november. Ringhals 3 gick åt andra hållet. Enligt meddelandena till Nord Pool flyttades återstarten samma dag från 31 oktober till 7 november, och den 23 oktober en gång till, till 18 november. I meddelandena till Nord Pool anges Ringhals 3 och 4 som otillgängliga till och med 18 respektive 20 november.",
          "För Ringhals 3 är det den femte förseningen sedan juni. Reaktorn stängdes för årlig revision den 4 maj, och enligt planen från mars skulle revisionen vara klar den 23 juli. I juni flyttades återstarten först till 10 augusti och sedan till 30 augusti, i juli till 31 oktober och i oktober alltså två gånger till. Startar reaktorn den 18 november har den stått still i sex och en halv månad. ”Det har varit en lång underhållsperiod med flera tillkommande arbeten som lett till oförutsedda förlängningar”, säger Ringhals produktionschef Sven-Anders Andersson i Vattenfalls besked.",
          "Ringhals 4:s årliga revision började den 2 september och skulle enligt den ursprungliga planen vara klar den 15 oktober. I september sköts återstarten upp till 30 november på grund av oförutsett underhåll. Att den nu har tidigarelagts till 20 november beror enligt meddelandet till Nord Pool på att arbetet ligger före tidplan.",
        ],
      },
      {
        h2: "Varför står Ringhals still?",
        body: [
          "Enligt Sveriges Radio P4 Halland är det svart gummi som har åldrats i förtid som har hållit båda reaktorerna stängda i flera månader. Fynden gjordes först i Ringhals 3, och sedan fick även Ringhals 4 stängas för gummisanering – för att inte riskera anläggningen eller säkerheten, förklarar produktionschefen Sven-Anders Andersson. Han säger till P4 Halland att han ser fram emot att båda reaktorerna levererar el igen i november.",
          "Ringhals 4 har dessutom haft problem med en av sina två huvudgeneratorer. Runt lunchtid den 23 maj kom ett larm om att fukthalten i generatorn steg, och efter en inspektion togs den ur drift. En kylledning med vatten i en av generatorns 60 statorhärvor hade börjat läcka, och eftersom läckan inte gick att laga byts hela härvan ut. Arbetet görs sedan mitten av augusti av generatorns tillverkare Arabelle Solutions och beräknas vara klart i början av november.",
          "Att det inte tar längre tid beror på att Ringhals hade extra statorhärvor i lager. ”Hade vi både behövt beställa en ny statorhärva och hitta en entreprenör att installera den så hade arbetet kunnat ta sex till tolv månader längre”, säger Martin Holmberg, underhållsansvarig för huvudgeneratorerna på Ringhals 4, i Vattenfalls nyhet om reparationen. Den läckande härvan ska skickas till ett laboratorium för att ta reda på varför den började läcka.",
        ],
      },
      {
        h2: "Forsmark 1 återstart: 17 november – men på knappt halv effekt",
        body: [
          "Forsmark 1 stängdes för årlig revision den 6 september. Att revisionen skulle pågå till den 17 november är känt sedan december 2025, då den förlängdes på grund av ändrad omfattning. Nytt sedan den 15 oktober är att underhållet av en av reaktorns turbiner fortsätter även efter att reaktorn har kopplats till nätet.",
          "Därför är bara 520 av Forsmark 1:s 1 098 megawatt tillgängliga från den 17 november till och med den 12 december, enligt meddelandet till Nord Pool. Därefter finns inget nytt avbrott anmält för i år.",
        ],
      },
      {
        h2: "Kärnkraft och elpris: vad betyder återstarterna?",
        body: [
          "Kärnkraften är en av fyra faktorer som Vattenfall lyfter inför vinterns elpriser, tillsammans med vädret, vattenkraften och världsläget. ”Vi har haft ovanligt mycket kärnkraft ur drift i Sverige under hösten. Men situationen bör förbättras när reaktorerna kommer tillbaka i drift”, säger Vanja Dillén Savcic, rådgivare och senior portföljförvaltare på Vattenfall. Sker återstarterna utan nya förseningar kan de enligt Vattenfall bidra till att stabilisera elpriserna inför vintern.",
          "De andra faktorerna drar åt olika håll. Den hydrologiska balansen i Norden – tillgången på vatten och snö för vattenkraften – ligger enligt Vattenfall omkring 13–14 terawattimmar under det normala i slutet av oktober, främst efter ett torrt år i Norge. Konflikterna i Mellanöstern skapar osäkerhet kring leveranserna av flytande naturgas till Europa, vilket kan driva upp gaspriset och därmed elpriset även här. Samtidigt pekar de långsiktiga väderprognoserna just nu mot en mildare, blötare och blåsigare inledning på vintern, vilket skulle kunna hålla nere priserna.",
          "Hittills i oktober har skillnaderna mellan elområdena varit stora. Enligt Nord Pool är spotpriset för den 1–24 oktober i snitt 1,49 kronor per kilowattimme i elområde 4 och 81 öre i elområde 3, mot 41 öre i elområde 2 och 34 öre i elområde 1. Priset svänger också snabbt från dag till dag: i elområde 4 kostade den 23 oktober 1,65 kronor i dygnssnitt och den 24 oktober 28 öre.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Räkna inte med att elpriset faller den 20 november. Återstarterna ökar tillgången på el i elområde 3, men priset avgörs också av väder, vattenläge och gasmarknad – och Ringhals 3 har redan försenats fem gånger sedan juni. Nya datum publiceras som meddelanden hos Nord Pool, så där kan du själv följa om planerna håller.",
          "Vattenfall pekar på två sätt att hantera osäkerheten: ett fast elpris över vintern för den som oroar sig för höga priser, eller att med kvartspris flytta förbrukning till de billigare timmarna. Det viktigaste man själv kan göra är enligt Vanja Dillén Savcic ”att se över sin totala elförbrukning”. Varje kilowattimme som du sparar in eller producerar själv behöver du inte köpa, oavsett när reaktorerna startar.",
        ],
        bullets: [
          "Ur drift den 24 oktober: Ringhals 3 (1 081 MW), Ringhals 4 (1 134 MW) och Forsmark 1 (1 098 MW) – tre av Sveriges sex reaktorer.",
          "Planerad återstart: Forsmark 1 den 17 november (520 MW till och med 12 december), Ringhals 3 den 18 november och Ringhals 4 den 20 november.",
          "Ringhals 3:s återstart har skjutits upp fem gånger sedan juni – från 23 juli till 18 november.",
          "Spotpris 1–24 oktober: 1,49 kr/kWh i elområde 4 och 81 öre i elområde 3.",
        ],
      },
    ],
    faq: [
      {
        q: "När startar Ringhals 4 igen?",
        a: "Enligt Vattenfall beräknas Ringhals 4 vara tillbaka på nätet den 20 november 2026, tio dagar tidigare än det förra beskedet. Reaktorns årliga revision började den 2 september och skulle ursprungligen ha varit klar den 15 oktober, men förlängdes på grund av oförutsett underhåll. Parallellt byts en läckande statorhärva i en av reaktorns två generatorer, ett arbete som beräknas vara klart i början av november.",
      },
      {
        q: "När startar Ringhals 3 igen?",
        a: "Vattenfall räknar med att Ringhals 3 startar den 18 november 2026. Reaktorn har stått still sedan den årliga revisionen började den 4 maj, och enligt planen skulle den ha varit tillbaka den 23 juli. Återstarten har skjutits upp fem gånger sedan juni, senast den 23 oktober, eftersom planerade åtgärder tar längre tid än väntat.",
      },
      {
        q: "Vilka kärnkraftverk står stilla, och hur många reaktorer är i drift i Sverige?",
        a: "Den 24 oktober är tre av Sveriges sex reaktorer i drift: Forsmark 2, Forsmark 3 och Oskarshamn 3. Ringhals 3, Ringhals 4 och Forsmark 1 står stilla för revision och reparationer, med en sammanlagd installerad effekt på 3 313 megawatt. Håller planerna är alla sex igång igen efter den 20 november, men Forsmark 1 går på knappt halv effekt till och med den 12 december.",
      },
      {
        q: "Varför står Ringhals still?",
        a: "Enligt Sveriges Radio P4 Halland har svart gummi som åldrats i förtid hållit båda reaktorerna stängda i flera månader. Fynden gjordes först i Ringhals 3, och sedan fick även Ringhals 4 stängas för gummisanering. Ringhals 4 har dessutom haft en läcka i en av sina två huvudgeneratorer sedan i maj. Vattenfall beskriver förseningarna som en lång underhållsperiod med flera tillkommande arbeten.",
      },
      {
        q: "När startar kärnkraften igen – och sänker det elpriset?",
        a: "Enligt de senaste beskeden kommer Forsmark 1 tillbaka den 17 november, Ringhals 3 den 18 november och Ringhals 4 den 20 november. Vattenfall bedömer att återstarterna kan bidra till att stabilisera elpriserna inför vintern om de sker utan nya förseningar, men vattenbristen i Norge, gasmarknaden och vädret påverkar också. Hur mycket elpriset påverkas går inte att säga i förväg.",
      },
    ],
  },
  "solcellsforetag-konkurs-garanti-forskott-2026": {
    tldr: [
      "Rätten att reklamera mot företaget upphör vid konkursen. Garantier från tillverkaren av paneler, växelriktare eller batteri gäller däremot som vanligt.",
      "Har du inte betalat för det som återstår får du hålla inne lika mycket som det kostar att låta någon annan göra klart. Ett förskott blir oftast en oprioriterad fordran.",
      "Betalade du med kreditkort eller faktura via ett faktureringsbolag kan du rikta samma krav mot kreditgivaren. Det kallas invändningsrätt enligt konsumentkreditlagen.",
    ],
    sections: [
      {
        h2: "Varför går så många solcellsföretag i konkurs 2026?",
        body: [
          "Den 28 september beslutade Stockholms tingsrätt om konkurs i solcellsföretaget Raymond Solar AB. Ett 80-tal projekt var igång, och alla kommer inte att kunna slutföras. ”Vissa kommer att behöva avbrytas”, säger konkursförvaltaren Lars Lundberg på 7wise advokatbyrå till Elinstallatören. Bland kunderna fanns privatpersoner, bostadsrättsföreningar och fastighetsägare. Kreditupplysningsföretaget Creditsafe räknar bolaget till septembers större konkurser.",
          "I början av oktober rapporterade Elinstallatören att Solortus AB i Västervik hade gått i konkurs. Företaget hade tagit emot förskott från 27 kunder och beställt varor från sin leverantör, men varorna skickades aldrig eftersom leverantören inte fick betalt, berättar konkursförvaltaren Dan Bengtsson. I våras gick solcellsföretaget Sesol i konkurs, och Konsumentverket har sedan dess besvarat en rad frågor från dess kunder.",
          "Hur många solcellsföretag som har gått i konkurs skiljer sig mellan sammanställningarna. Realtid rapporterade i augusti att 196 svenska solcellsinstallatörer gick i konkurs 2025, en ökning med 33 procent. Sajten Laddtorsk, som för en lista över konkurserna, anger i dag 186 företag för 2025, 147 för 2024 och drygt hundra under årets nio första månader.",
          "En förklaring är prisfallet. Enligt Realtid har priset på solpaneler fallit med omkring 90 procent sedan 2010. Kinesiska paneler säljs i Europa under de europeiska tillverkarnas produktionskostnad, säger Johan Lindahl, generalsekreterare i branschorganisationen ESMC, enligt tidningen. Samma prisfall som gör solel billigare för kunderna gör det nästan omöjligt att tjäna pengar på att bygga anläggningarna, skriver Realtid.",
        ],
      },
      {
        h2: "Vad händer med garantin om företaget går i konkurs?",
        body: [
          "När företaget går i konkurs försvinner din rätt att reklamera, alltså att klaga på fel enligt konsumentlagstiftningen. Du kan inte längre kräva att företaget åtgärdar fel kostnadsfritt, skriver Konsumentverket.",
          "Garantier som någon annan har lämnat gäller däremot som vanligt. Det kan vara tillverkarens garanti på solpanelerna, på växelriktaren eller på batteriet. Läs garantivillkoren för att se hur länge garantin gäller och vad som krävs, och vänd dig direkt till tillverkaren. I många fall kan du också reklamera en felaktig vara direkt till leverantören eller tillverkaren och ställa samma krav som på företaget: att felet lagas, att varan byts ut, prisavdrag eller att köpet hävs.",
          "Hur är det då med garantin på installationen av solceller? En installationsgaranti lämnas av installatören själv och försvinner därför i regel med företaget. Fel i själva monteringen får du alltså oftast bekosta själv efter en konkurs, om inte någon som tar över verksamheten åtar sig ansvaret. Har installatören orsakat en skada, till exempel en vattenskada, kan du däremot anmäla den till företagets ansvarsförsäkring. Försäkringen ersätter aldrig kostnaden för att rätta till ett felaktigt utfört arbete.",
        ],
      },
      {
        h2: "Får jag tillbaka förskottet om solcellsföretaget går i konkurs?",
        body: [
          "Oftast inte. Har du betalat direkt till företaget, till exempel med Swish, banköverföring eller kontant, blir pengarna en del av konkursboet. Ditt krav blir en oprioriterad fordran, och eftersom vissa skulder betalas först är chansen att få tillbaka pengarna liten, enligt Konsumentverket. Kraven skickar du till konkursförvaltaren tillsammans med kvitton och annan dokumentation.",
          "Har du betalat med kreditkort eller med faktura via ett faktureringsbolag skyddas du av konsumentkreditlagen. Då kan du ställa samma krav på kreditgivaren eller banken som du annars hade ställt på konkursboet. Det kallas invändningsrätt, och den gäller även vid konkurs. Kontakta kreditgivaren och säg att du vill använda invändningsrätten. Säger kreditgivaren nej kan du anmäla tvisten till Allmänna reklamationsnämnden (ARN). Det kostar 150 kronor.",
          "Har du betalat för material som redan levererats till dig får du i regel behålla det. Material som enligt avtalet är ditt men som fortfarande finns hos företaget kan du ibland få ut med så kallad separationsrätt, om du kan visa att det är ditt och peka ut det bland de andra varorna.",
          "En förskottsbetalning vid konkurs är alltså en risk som kunden själv bär. Fallet Solortus, där 27 kunder hade betalat förskott för varor som aldrig skickades, visar hur det kan gå.",
        ],
      },
      {
        h2: "Hur mycket får du hålla inne om installationen inte är klar?",
        body: [
          "Har du ännu inte betalat för arbetet får du hålla inne så mycket som motsvarar det som inte är klart eller som är felaktigt. Beloppet ska motsvara vad det kostar att låta ett annat företag göra färdigt anläggningen, och den summan kan du använda till just det. Det är samma regler som när du vill hålla inne betalning till hantverkare som går i konkurs, enligt Konsumentverket.",
          "Konkursboet har rätt att ta betalt för det arbete som företaget faktiskt har utfört på ett fackmässigt sätt. Får du en faktura för arbete eller material som inte levererats ska du skriftligt, till exempel med mejl, meddela konkursboet att du håller inne betalningen, hur mycket och varför.",
          "Har arbetet inte påbörjats kan du kontakta konkursboet och argumentera för att få häva avtalet, eftersom arbetet troligen inte kommer att utföras i tid. Konkursförvaltaren hittar du genom tingsrätten i den stad där företaget hade sitt huvudkontor.",
        ],
      },
      {
        h2: "Vad gäller om företaget rekonstrueras eller tas över?",
        body: [
          "Är företaget i rekonstruktion i stället för konkurs beror din rätt att reklamera och använda garantier på vad rekonstruktören har beslutat. Ofta får företaget inte betala ut några pengar under en rekonstruktion, så ekonomiska krav får vänta. Fråga företaget vad som gäller.",
          "Köps verksamheten upp kan den nya ägaren ibland ta över skulder och krav, men inte alltid. Erbjuder ett nytt bolag att ta över ditt avtal krävs att avtalsvillkoren tillåter det. Annars bör du ha rätt att frånträda avtalet, och det meddelar du skriftligt till det nya bolaget och konkursboet.",
          "Leasar du anläggningen eller batteriet gäller inte konsumentlagstiftningen, utan då är det leasingavtalet som styr. Slutar en övervakningsapp att fungera efter konkursen kan du ha krav mot appens leverantör, om den är någon annan än installatören.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Konkursen påverkar inte hur mycket el anläggningen producerar, men den flyttar risken till dig: fel som inte täcks av tillverkarens garanti får du i regel betala själv, och pengar du betalat i förskott kan vara förlorade. Så minskar du risken:",
        ],
        bullets: [
          "Betala i takt med leveransen. Ett förskott blir en oprioriterad fordran om företaget går i konkurs, så betala helst inte för material och arbete innan det är levererat.",
          "Välj betalsätt med invändningsrätt. Kreditkort eller faktura via ett faktureringsbolag ger dig rätt att rikta samma krav mot kreditgivaren.",
          "Spara dokumentationen. Avtal, fakturor, kvitton, serienummer och tillverkarnas garantibevis behövs både för garantianspråk och för krav mot ett konkursbo.",
          "Kontrollera vem som lämnar garantin. Tillverkarnas garantier på paneler, växelriktare och batteri gäller även om installatören försvinner, men installatörens egen garanti gör det i regel inte.",
          "Är du redan drabbad? Kontakta konkursförvaltaren. Kommunens konsumentvägledning kan hjälpa dig, och tvister med en kreditgivare kan prövas av ARN.",
        ],
      },
    ],
    faq: [
      {
        q: "Vad händer med garantin om företaget går i konkurs?",
        a: "Rätten att reklamera mot företaget upphör, så det kan inte längre åtgärda fel kostnadsfritt. Garantier som tillverkaren eller leverantören har lämnat gäller som vanligt, till exempel på solpaneler, växelriktare och batteri. Följ garantivillkoren och vänd dig direkt till den som har lämnat garantin.",
      },
      {
        q: "Vad händer om solcellsföretaget går i konkurs innan installationen är klar?",
        a: "Det är inte säkert att installationen blir klar: vissa projekt kan drivas vidare av konkursboet, andra avbryts. Har du betalat för levererat material och utfört arbete behöver du inte betala mer i nuläget, och materialet får du i regel behålla. För det som återstår får du hålla inne lika mycket som det kostar att låta ett annat företag göra klart. Meddela konkursboet skriftligt.",
      },
      {
        q: "Får man tillbaka förskottsbetalning vid konkurs?",
        a: "Sällan. Ett förskott som betalats direkt till företaget blir en oprioriterad fordran i konkursboet, och vissa skulder betalas före. Har du betalat med kreditkort eller faktura via ett faktureringsbolag kan du i stället använda invändningsrätten och kräva pengarna av kreditgivaren.",
      },
      {
        q: "Vem kontaktar man när solcellsföretaget har gått i konkurs?",
        a: "Konkursförvaltaren, som du hittar genom tingsrätten där företaget hade sitt huvudkontor. Garantianspråk skickar du till tillverkaren. Kommunens konsumentvägledning kan hjälpa till, och en tvist med en kreditgivare kan prövas av ARN för 150 kronor.",
      },
    ],
  },
  "blir-det-extra-val-andersson-nedrostad-budget-elskatt-elstod": {
    tldr: [
      "Förslaget föll med 248 röster mot 99, och bara Socialdemokraterna röstade ja. Talmannen har tre försök kvar, och först om alla faller hålls extra val inom tre månader.",
      "Valmyndigheten beräknar kostnaden till strax över 630 miljoner kronor. Sedan demokratins genombrott på 1920-talet har Sverige bara haft ett extra val, år 1958.",
      "Utan nytt beslut räknas elskatten upp till omkring 36,2 öre per kWh 2027. Elområde 4 har hittills i oktober kostat 1,47 kronor i snitt, nära gränsen 1,50 för högkostnadsskyddet.",
    ],
    sections: [
      {
        h2: "Vad händer nu i valet – blir det extra val?",
        body: [
          "Torsdagen den 15 oktober prövade riksdagen talman Andreas Norléns förslag att göra Magdalena Andersson (S) till statsminister. Förslaget föll: 248 ledamöter röstade nej, 99 röstade ja och 2 var frånvarande. Ett förslag faller om minst 175 av riksdagens 349 ledamöter röstar emot. Alla ja-röster kom från Socialdemokraterna, medan Moderaterna, Sverigedemokraterna, Vänsterpartiet, Centerpartiet, Kristdemokraterna, Miljöpartiet och Liberalerna röstade nej.",
          "Dagen efter meddelade talmannen att han fortsätter med informella samtal och ger besked om nästa steg måndagen den 19 oktober, med en pressträff klockan 13.30. ”Det krävs inte att någon har ett formellt sonderingsuppdrag för att partierna ska kunna ha dialog med varandra”, sa Andreas Norlén. Till dess att en ny regering tillträder styr övergångsregeringen, med Ulf Kristersson (M) som statsminister och statsråd från Moderaterna, Kristdemokraterna och Liberalerna.",
          "Blir det extra val? Inte än, och inte automatiskt. Talmannen får lägga fram fyra förslag till statsminister, och Andersson var det första. Först om riksdagen röstar nej till alla fyra ska ett extra val hållas, inom tre månader. Det är då talmannen som bestämmer valdag i samråd med Valmyndigheten – övergångsregeringen får inte själv besluta om extra val. Hur sondering och statsministeromröstning går till förklarade vi i vår artikel den 3 oktober.",
          "Extra val är ovanliga i Sverige. Sedan demokratins genombrott i början av 1920-talet har bara ett hållits: valet till andra kammaren den 1 juni 1958, då den stora frågan var tilläggspensionen ATP. Ett extra val ändrar inte heller tidpunkten för nästa ordinarie val – de som väljs sitter bara resten av mandatperioden.",
        ],
      },
      {
        h2: "Extra val – hur går det till och vad kostar det?",
        body: [
          "Extra val eller nyval? Det är samma sak – riksdagen använder båda orden om ett riksdagsval som hålls mellan de ordinarie valen. Omval är däremot något annat: då har Valprövningsnämnden efter en överklagan beslutat att ett val ska göras om.",
          "Vad kostar ett extra val? Strax över 630 miljoner kronor för staten, enligt en grov beräkning från Valmyndigheten. ”Den allra största andelen är statsbidrag till kommuner för förtidsröstning. Sen är det stora kostnader för distribution av röster, skickande av röster åt olika håll, tryck av valmaterial, papper”, säger myndighetens kanslichef Anna Nyqvist till SVT. En del valkuvert kan finnas kvar från valet i september, men det mesta materialet måste tryckas på nytt.",
          "Själva valet går i princip till som ett vanligt val, med röstlängd, röstkort och förtidsröstning. Skillnaden är tiden. Valmyndigheten, kommunernas valnämnder och länsstyrelserna ska alltid vara beredda att genomföra ett extra val inom tre månader, och därför kortas flera steg:",
        ],
        bullets: [
          "Partier som vill registrera sin partibeteckning ska anmäla det senast en vecka efter beslutet om extra val. Inför ordinarie val gäller sista februari.",
          "Röstlängden bestäms 30 dagar före valdagen, och fram till dess kan partier anmäla att de vill delta.",
          "Ambassader och konsulat tar emot röster från 20 dagar före valdagen, mot 24 dagar inför ordinarie val.",
          "Förtidsröstningen startar 10 dagar före valdagen, mot 18 dagar normalt. Då ska alla väljare också ha fått sina röstkort.",
        ],
      },
      {
        h2: "Vad händer med budgeten? Övergångsbudget den 12 november",
        body: [
          "Budgeten för 2027 kommer oavsett hur regeringsfrågan löses. Enligt TV4 Nyheterna arbetar finansminister Elisabeth Svantesson (M) med en övergångsbudget som läggs fram den 12 november. ”Jag ser som min uppgift att lägga en budget som får Sverige att funka”, säger hon. En övergångsregering bör inte gå fram med egna nya reformer, och Svantesson har samlat riksdagens alla åtta partier för att se vad de kan enas om, till exempel anslagen till försvaret.",
          "Den 27 november är sista dag för partierna att lämna egna budgetförslag, och den 9 december röstar riksdagen om vilken budget som ska gälla nästa år. Vänsterpartiet har sagt att partiet ställer sig bakom övergångsbudgeten. ”Jag ser det som självklart att vi tillsammans sluter upp kring den övergångsbudget som regeringen är skyldig att lägga fram”, säger Ida Gabrielsson (V) till TV4. Svantesson utesluter samtidigt inte att Moderaterna och andra partier lägger egna budgetförslag för att samla en majoritet.",
          "För hushållen finns en viktig detalj. De tillfälliga åtgärder som regeringen Kristersson införde för 2026 löper ut om inget nytt beslutas – då höjs till exempel bränsleskatterna och arbetsgivaravgifterna för unga automatiskt. ”Huvudprincipen är att tillfälligt är tillfälligt”, säger Svantesson. Enligt Vänsterpartiet kan de rödgröna, om de bildar regering, i stället göra en gemensam ändringsbudget senare.",
        ],
      },
      {
        h2: "Energiskatt på el 2027: höjs elskatten?",
        body: [
          "Bara marginellt, om inget nytt beslutas. Energiskatten på el sänktes den 1 januari 2026 med nästan 20 procent, till 36,0 öre per kilowattimme. Men enligt lagen räknas skatten om varje år efter konsumentprisindex, och för 2027 gäller omräkningen om inte riksdagen beslutar något annat.",
          "Regeringen föreslog i mars att indexeringen ska slopas permanent, så att skatten ligger kvar på 36,0 öre även 2027. Förslaget skickades på remiss inför budgeten, men om det kommer med beror enligt Finansdepartementet bland annat på valutgången och det ekonomiska läget. Utan ett sådant beslut fastställer regeringen 2027 års skattesats i en förordning före utgången av november.",
          "Hur mycket handlar det om? Omräkningen bygger på förändringen i konsumentprisindex mellan juni förra året och juni i år, och enligt SCB var inflationstakten 0,7 procent i juni. Räknat på SCB:s indextal blir skatten omkring 36,2 öre per kilowattimme, alltså 0,2 öre mer. För en villa som köper 20 000 kWh el om året blir det runt 50 kronor dyrare med moms. Elpriset och nätavgiften väger betydligt tyngre på elräkningen än indexeringen.",
        ],
      },
      {
        h2: "Vad händer med elstödet och högkostnadsskyddet?",
        body: [
          "Elstödet för januari och februari 2026 är redan utbetalt. Kvar finns regeringens högkostnadsskydd, som enligt löftet ska gälla om spotpriset i ett elområde i snitt överstiger 1,50 kronor per kilowattimme under en kalendermånad 2026. Löftet gavs av regeringen Kristersson, som nu är övergångsregering, och hur ersättningen skulle räknas har fortfarande inte redovisats – något vi gick igenom den 12 oktober.",
          "Nu närmar sig elområde 4 gränsen. Enligt Nord Pools dygnspriser ligger spotpriset där på 1,47 kronor per kilowattimme i snitt den 1–18 oktober, upp från 1,36 kronor efter de tolv första dagarna. För att oktober som helhet ska passera 1,50 kronor behöver resten av månaden kosta omkring 1,54 kronor i snitt. I elområde 3 ligger snittet hittills på 78 öre.",
          "För 2027 finns inget elstöd beslutat, och högkostnadsskyddet är bara utlovat för 2026 – ska det finnas kvar krävs ett nytt beslut. Socialdemokraternas högkostnadsskydd finansierat med flaskhalsintäkter och Vänsterpartiets elpristak på 75 öre per kilowattimme är vallöften, inte beslut. Blir det extra val dröjer det längre innan en ny regering kan lägga fram egna förslag.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Regeringsfrågan är olöst, men för din energikalkyl är läget ovanligt förutsägbart. Grönt avdrag gäller som i dag tills riksdagen beslutar något annat: 15 procent för solceller och 50 procent för batteri och laddbox, vilket vid fast pris blir 14,55 respektive 48,5 procent av totalkostnaden, med tak på 50 000 kronor per person och år. En övergångsbudget innehåller enligt praxis inga nya reformer, och ett extra val skjuter i första hand upp förändringar.",
          "Det som rör sig är elpriset, och oktober är dyr i söder. Varje kilowattimme du producerar och använder själv, eller flyttar till billigare timmar med ett batteri, slipper du köpa till spotpris med energiskatt, nätavgift och moms ovanpå. Elskatten ändras med högst några tiondels öre 2027, hur budgetfrågan än slutar. Vi följer talmannens besked den 19 oktober och budgeten den 12 november och uppdaterar när läget ändras.",
        ],
        bullets: [
          "Statsministeromröstningen 15 oktober: 248 nej, 99 ja. Talmannen har tre förslag kvar innan det blir extra val.",
          "Extra val: inom tre månader efter ett fjärde nej. Kostnad enligt Valmyndigheten: strax över 630 miljoner kronor.",
          "Budgeten: övergångsbudget 12 november, egna budgetförslag senast 27 november, omröstning 9 december.",
          "Elskatten 2027: 36,0 öre per kWh om indexeringen slopas, annars omkring 36,2 öre.",
          "Elområde 4, 1–18 oktober: 1,47 kr/kWh i snitt. Gränsen för högkostnadsskyddet är 1,50 kr som månadssnitt.",
        ],
      },
    ],
    faq: [
      {
        q: "Blir det extra val?",
        a: "Det är inte bestämt. Riksdagen röstade nej till talmannens första förslag, Magdalena Andersson (S), den 15 oktober. Talmannen får lägga fram fyra förslag, så tre försök återstår. Först om alla fyra röstas ned ska ett extra val hållas inom tre månader. Talmannen ger besked om nästa steg måndagen den 19 oktober.",
      },
      {
        q: "När blir det extra val?",
        a: "Tidigast när ytterligare tre förslag till statsminister har röstats ned – och då inom tre månader. Talmannen bestämmer valdag i samråd med Valmyndigheten och avgör också hur tätt omröstningarna kommer. Övergångsregeringen får inte själv besluta om extra val. De som väljs sitter fram till nästa ordinarie val, 2030.",
      },
      {
        q: "Vad kostar ett extra val?",
        a: "Strax över 630 miljoner kronor för staten, enligt en grov beräkning från Valmyndigheten. Den största delen är statsbidrag till kommunerna för förtidsröstning. Därtill kommer distribution av röster och tryck av valmaterial – en del valkuvert finns kvar från september, men det mesta måste tryckas nytt.",
      },
      {
        q: "Vad händer om det blir extra val?",
        a: "Då hålls ett riksdagsval som går till som ett vanligt val men med kortare frister: förtidsröstningen startar till exempel 10 dagar före valdagen i stället för 18. Övergångsregeringen styr vidare tills en ny regering har tillträtt efter valet. Budgeten för 2027 ska enligt planen röstas om i riksdagen den 9 december.",
      },
      {
        q: "Höjs energiskatten på el 2027?",
        a: "Bara lite, om inget nytt beslutas. Skatten är 36,0 öre per kilowattimme 2026 och räknas enligt lagen om efter konsumentprisindex. Med inflationen mellan juni 2025 och juni 2026 blir den omkring 36,2 öre 2027, enligt vår beräkning på SCB:s siffror. Regeringen har föreslagit att indexeringen slopas så att skatten ligger kvar på 36,0 öre, men om förslaget kommer med avgörs i budgeten.",
      },
    ],
  },
  "elbrist-i-vinter-svenska-kraftnat-effektbrist-elpriser": {
    tldr: [
      "Bakom prisrisken ligger låga gaslager i Europa, låga vattenmagasin i södra Norge och Sverige och pågående kärnkraftsrevisioner. Magasinen var 75,3 procent fulla vecka 41, mot normalt 81,0.",
      "Oktober är hittills årets dyraste månad i elområde 4: 1,42 kronor per kilowattimme i snitt den 1–15 oktober, enligt Nord Pool. Inom ett dygn har priset svängt mellan 5 öre och 3 kronor.",
      "Manuell frånkoppling är myndighetens sista nödåtgärd och har aldrig använts. De mest ansträngda tiderna om elen blir knapp är runt klockan 8–11 och 17–19.",
    ],
    sections: [
      {
        h2: "Blir det elbrist i vinter? Svenska kraftnäts besked",
        body: [
          "Risken är låg, enligt Svenska kraftnät (Svk) – men elen kan bli dyr. När myndigheten summerade läget inför vintern den 12 oktober var beskedet att Sverige går in i vintern med ett robust elsystem och låg risk för effektbrist. Marginalerna är däremot mindre än tidigare, och framför allt ökar risken för höga elpriser och stora prisskillnader i landet.",
          "”Vi är redo för en vinter som präglas av stor osäkerhet i omvärlden. Vårt ansvar är att se till att det svenska elsystemet är robust och att vi har resurser och beredskap för att upprätthålla en trygg elförsörjning”, säger Svenska kraftnäts generaldirektör Maja Lundbäck. Hon jämför med krisvintern 2022/23: de åtgärder som genomförts har enligt henne stärkt elsystemet, inte minst i södra Sverige.",
          "Inför vintern upphandlar Svk en strategisk reserv, förstärker beredskapen med gasturbiner och utökar reparationsberedskapen. Myndigheten har också tillsatt en särskild stab för att samordna förberedelserna.",
        ],
      },
      {
        h2: "Effektbrist vs elbrist – vad är skillnaden?",
        body: [
          "Orden används ofta som synonymer, men Svenska kraftnät skiljer på dem. Elbrist betyder brist på elenergi sett över längre tid. Det har Sverige som helhet generellt inte: det produceras mer el än det konsumeras de flesta av årets timmar, och Sverige är en stor nettoexportör av el.",
          "Effektbrist är något annat: att det vid ett givet tillfälle inte finns tillräckligt med el för att möta efterfrågan i Sverige eller i något av de fyra elområdena. Eftersom det i varje ögonblick måste produceras lika mycket el som förbrukas kan landet ha ett stort överskott över året och ändå riskera underskott under enstaka timmar, vanligen på vintern. Ett tredje begrepp, kapacitetsbrist, betyder att nätet inte räcker till för att flytta elen dit den behövs – till exempel till en storstad eller mellan norra och södra Sverige.",
          "Risken för effektbrist är störst under elanvändningens två toppar, på morgonen och på kvällen, särskilt kalla dagar när det inte blåser.",
        ],
      },
      {
        h2: "Vad händer om elen inte räcker till? Så fungerar manuell förbrukningsfrånkoppling",
        body: [
          "Svk har flera verktyg innan det blir aktuellt att stänga av el för kunder. Ett är den strategiska reserven: resurser som myndigheten tecknar avtal om och som kan aktiveras när marknadens resurser inte räcker för att balansera systemet. Hur stor reserven ska vara avgörs av risken för effektbrist – Sveriges tillförlitlighetsnorm är en timme per år – och kostnaden betalas genom en avgift på de balansansvarigas förbrukning i elområde 3 och 4.",
          "Den absolut sista åtgärden är manuell förbrukningsfrånkoppling. Då beordrar Svk utvalda elnätsbolag att inom 15 minuter koppla bort ledningar i ett område, för att förhindra ett större avbrott. Svk bestämmer elområde, omfattning och hur länge. Nätbolagen bestämmer vilka ledningar som stängs av och tar så långt det går hänsyn till samhällsviktiga elanvändare, enligt prioriteringsmetoden Styrel. Åtgärden har funnits länge men har aldrig använts.",
          "För ett hushåll skulle en frånkoppling vara ungefär som ett vanligt, men kontrollerat, strömavbrott. Hur länge den varar går inte att säga i förväg – enligt Svk troligen ett par timmar – och drar den ut på tiden kan nätbolagen låta områden turas om att vara utan el. Stäng av elektriska apparater inför återinkopplingen, så underlättar du när elen kopplas på igen.",
          "Svk informerar allmänheten på sin webbplats och via media så snart elbörsen visar att det finns timmar under kommande dygn då produktionen inte räcker. Då ber myndigheten hushåll och företag att minska eller skjuta upp förbrukningen vid topparna, runt klockan 8–11 och 17–19.",
        ],
      },
      {
        h2: "Kommer elpriset bli högt i vinter?",
        body: [
          "Här ser Svenska kraftnät den stora risken: perioder med höga elpriser och stora prisskillnader mellan olika delar av landet, något som enligt myndigheten redan har märkts under och efter sommaren. Bakom ligger låga gaslager i Europa till följd av konflikter och krig i omvärlden, låga vattenmagasin i södra Norge och Sverige samt pågående revisioner i flera kärnkraftsreaktorer.",
          "Vädret avgör mycket. ”En kall vinter i Europa med hög gasförbrukning och lite vind kan ge fortsatt höga priser. En mildare vinter med mer vindkraftsproduktion och något mindre konsumtion skulle kunna minska prispressen betydligt”, säger Maja Lundbäck.",
          "Siffrorna bekräftar bilden. Enligt Energiföretagens veckorapport var de svenska vattenmagasinen 75,3 procent fulla i slutet av vecka 41 (5–11 oktober), mot ett medelvärde på 81,0 procent för åren 1960–2025. Tillrinningen var samtidigt 111 procent av medianvärdet, så magasinen fylldes på något under veckan.",
          "Och oktober är redan årets dyraste månad hittills i elområde 4. Enligt Nord Pool har spotpriset där legat på 1,42 kronor per kilowattimme i snitt den 1–15 oktober, mot 1,13 kronor i januari och februari, som var de dyraste hela månaderna hittills i år. I elområde 3 är oktobersnittet 78 öre. Priset svänger också kraftigt inom dygnet: den 14 oktober kostade elen i elområde 4 mellan 5 öre och 3,00 kronor per kilowattimme beroende på kvart.",
        ],
      },
      {
        h2: "Elbrist i södra Sverige – vad gör Svenska kraftnät?",
        body: [
          "Svk:s bedömning om låg risk för effektbrist gäller Sverige som helhet, och myndigheten lyfter särskilt att åtgärderna har stärkt elsystemet i södra Sverige. Det som märks i söder är i stället priset: den 1–15 oktober låg elområde 4 på 1,42 kronor per kilowattimme i snitt, mot 35 öre i elområde 1.",
          "Svk styr inte elpriserna, som sätts på en avreglerad elmarknad, men säger sig arbeta för hög överföringskapacitet inom landet och ett effektivt utnyttjande av elsystemet. Inför vintern har myndigheten beslutat att använda flaskhalsinkomster för att sänka avgifterna i transmissionsnätet, som vi skrev om den 9 oktober, och stärker möjligheterna till prissäkring. Ett regeringsuppdrag om hur flaskhalsinkomsterna ska användas redovisas i januari 2027.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "För en villaägare är vinterns risk alltså i första hand priset, inte att elen tar slut. Det du själv kan påverka handlar om när och hur mycket el du köper.",
          "Med kvartspris betalar du spotpriset kvart för kvart, och då gör det skillnad att flytta förbrukning som tvätt, disk och elbilsladdning bort från topparna. Det är samma tider som Svk ber hushållen att undvika om elen blir knapp. Med månadspris betalar du områdets volymvägda snitt för månaden, och då är det mängden som räknas. El du producerar och använder själv, eller lagrar till kvällen, behöver du inte köpa – och Svk nämner själv batterilager som ett sätt att minska risken för lokal kapacitetsbrist.",
          "Högkostnadsskyddet, som vi skrev om den 12 oktober, är fortfarande inom räckhåll men inte passerat: efter 15 dagar ligger oktober i elområde 4 på 1,42 kronor, och resten av månaden behöver kosta omkring 1,57 kronor i snitt för att regeringens gräns på 1,50 kronor ska nås. Oavsett effektläget sker enligt Svk omkring 5 miljoner strömavbrott i Sverige varje år av olika skäl, och Myndigheten för civilt försvar har råd om vad du behöver ha hemma för att klara ett avbrott.",
        ],
        bullets: [
          "Effektbrist i vinter: låg risk enligt Svenska kraftnät (12 oktober 2026). Manuell förbrukningsfrånkoppling har aldrig använts.",
          "Elpriset: stor risk för perioder med höga priser och stora prisskillnader. Elområde 4 har legat på 1,42 kr/kWh i snitt den 1–15 oktober.",
          "Vattenmagasinen: 75,3 procent fulla vecka 41, mot normalt 81,0 procent.",
          "Mest ansträngda tider om elen blir knapp: runt klockan 8–11 och 17–19.",
        ],
      },
    ],
    faq: [
      {
        q: "Har Sverige elbrist?",
        a: "Nej, inte sett över året. Enligt Svenska kraftnät produceras det mer el än det konsumeras de flesta av årets timmar, och Sverige är en stor nettoexportör av el. Det som kan uppstå är effektbrist – att elen inte räcker under enskilda timmar, vanligen kalla och vindstilla vinterdagar. Inför vintern 2026/27 bedömer Svenska kraftnät den risken som låg.",
      },
      {
        q: "Vad är skillnaden mellan effektbrist och elbrist?",
        a: "Elbrist är brist på elenergi över en längre tid. Effektbrist är när det vid ett visst tillfälle inte finns tillräckligt med el för att möta efterfrågan i landet eller i ett elområde. Sverige kan alltså ha ett stort elöverskott över året och ändå riskera effektbrist under enstaka timmar. Kapacitetsbrist betyder i sin tur att nätet inte räcker till för att flytta elen dit den behövs.",
      },
      {
        q: "Vad händer vid manuell förbrukningsfrånkoppling?",
        a: "Svenska kraftnät beordrar utvalda elnätsbolag att inom 15 minuter koppla bort ledningar i ett område för att förhindra ett större avbrott. För hushållen blir det som ett kontrollerat strömavbrott, troligen i ett par timmar, och vid längre frånkoppling kan områden turas om. Nätbolagen tar så långt det går hänsyn till samhällsviktiga elanvändare. Åtgärden har aldrig använts.",
      },
      {
        q: "Kommer elpriset bli högt i vinter?",
        a: "Svenska kraftnät bedömer att det är stor risk för perioder med höga elpriser och stora prisskillnader mellan landets delar, på grund av låga gaslager i Europa, låga vattenmagasin i södra Norge och Sverige och pågående kärnkraftsrevisioner. Hur högt avgörs mycket av vädret: en kall och vindsnål vinter kan ge fortsatt höga priser, en mildare och blåsigare vinter kan minska prispressen betydligt.",
      },
      {
        q: "Blir det elbrist i södra Sverige?",
        a: "Svenska kraftnät bedömer risken för effektbrist som låg för Sverige som helhet och framhåller att genomförda åtgärder har stärkt elsystemet, inte minst i södra Sverige. Det som märks i söder är i stället priset: den 1–15 oktober låg elområde 4 på 1,42 kronor per kilowattimme i snitt, mot 35 öre i elområde 1.",
      },
    ],
  },

  "elstod-2026-hogkostnadsskydd-elomrade-4-oktober": {
    tldr: [
      "Ingen månad i år har nått gränsen i något område. Dyrast var januari och februari i elområde 4, med 1,13 kronor i snitt.",
      "Hur stor ersättningen blir har regeringen inte redovisat. Miljarden som var avsatt gick till det tillfälliga stödet för januari–februari, och mer pengar måste tillföras om skyddet slår till.",
      "Elstödet för januari och februari betalas ut sedan juni: 14–29 öre per kWh beroende på område, cirka 1 850 kronor för en villa i elområde 4 som förbrukat 6 400 kWh.",
    ],
    sections: [
      {
        h2: "Kommer det elstöd 2026? Två stöd som ofta blandas ihop",
        body: [
          "Ett stöd är redan utbetalt, och ett till kan bli aktuellt. Det första är det tillfälliga el- och gasstödet för januari och februari, som Försäkringskassan har betalat ut sedan juni. Det andra är regeringens högkostnadsskydd, som bara gäller om spotpriset i ett elområde i snitt överstiger 1,50 kronor per kilowattimme under en kalendermånad. Det har inte hänt någon månad hittills i år.",
          "Nu har högkostnadsskyddet blivit aktuellt. Den 8 oktober rapporterade Ekot att elpriset i elområde 4, sydligaste Sverige, i slutet av september och i början av oktober låg på den nivån. Per Tryding, vice vd på Sydsvenska handelskammaren, sa till Ekot att det behövs ett stöd: ”Det är en stor oro för att elpriset ska skena iväg.”",
        ],
      },
      {
        h2: "Elområde 4 i oktober: 1,36 kronor i snitt efter tolv dagar",
        body: [
          "Enligt Nord Pools dygnspriser ligger spotpriset i elområde 4 på 1,36 kronor per kilowattimme i snitt för den 1–12 oktober. Det är högre än något helt månadssnitt hittills i år – dyrast var januari och februari, med 1,13 kronor vardera. I elområde 3 ligger oktobersnittet hittills på 73 öre, och längre norrut på 40 öre i elområde 2 och 36 öre i elområde 1.",
          "Snittet svänger snabbt. Efter de åtta första dagarna låg elområde 4 på 1,50 kronor, precis vid gränsen. Dyrast var den 7 oktober, med 2,18 kronor i dygnssnitt. Sedan föll priset till 45 öre den 9 oktober och 54 öre den 10 oktober, innan det steg till 2,00 kronor den 12 oktober.",
          "För att oktober som helhet ska hamna över 1,50 kronor behöver de 19 återstående dagarna kosta omkring 1,59 kronor i snitt – mer än snittet hittills. Om det blir så avgörs av väder och tillgången på el under resten av månaden, och det går inte att veta i förväg. Bakgrunden till höstens höga priser i södra Sverige gick vi igenom i vår artikel den 6 oktober.",
        ],
      },
      {
        h2: "Högkostnadsskydd mot höga elpriser – så är det tänkt att fungera",
        body: [
          "Högkostnadsskyddet aviserades i budgetpropositionen för 2026. Där skrev regeringen att den avser att införa ett skydd om månadsmedelvärdet för spotpriset överstiger 1,5 kronor per kilowattimme inom ett elprisområde, och att hushåll som värms upp med gas ska få motsvarande stöd. Gränsen räknas alltså per elområde, inte för hela landet. I regeringens frågor och svar, senast uppdaterade i juli, står att skyddet ligger kvar under hela 2026.",
          "Spotpriset är elbörsens pris, utan energiskatt, moms och elhandlarens påslag. Med energiskatten på 36,0 öre och 25 procent moms motsvarar 1,50 kronor i spotpris drygt 2,30 kronor per kilowattimme – innan påslaget och elnätsavgiften.",
          "Pengarna som var avsatta är däremot redan använda. I budgeten för 2026 anvisades en miljard kronor för skyddet. Priserna i början av året var höga men nådde aldrig gränsen, och i vårens extra ändringsbudget användes miljarden i stället till det tillfälliga stödet för januari och februari. Samtidigt skrev regeringen att den avser att genomföra högkostnadsskyddet om månadssnittet överstiger 1,5 kronor i något elområde under mars–december 2026, och att ytterligare pengar då kommer att behöva tillföras. Sådana anslagsändringar beslutas av riksdagen.",
          "Här finns en lucka i källäget. Varken budgetpropositionen, ändringsbudgeten eller regeringens frågor och svar beskriver hur stor ersättningen blir, hur den ska räknas eller när den skulle betalas ut. Det går därför inte att säga vad skyddet skulle vara värt för ditt hushåll.",
        ],
      },
      {
        h2: "Elstöd 2026 utbetalning: så fungerade stödet för januari och februari",
        body: [
          "Det tillfälliga el- och gasstödet kostar totalt cirka 3,4 miljarder kronor och finansierades i en extra ändringsbudget i våras. Det baseras på hushållets faktiska elförbrukning i januari och februari 2026 och betalas till den som stod på elnätsavtalet den 28 februari 2026. Ingen ansökan behövdes.",
          "Försäkringskassan började betala ut i början av juni, och enligt myndigheten har de allra flesta fått sitt elstöd. Har du inte fått något kan pengarna ha gått till ett konto som du tidigare anmält till Swedbanks kontoregister, till exempel ett lönekonto – leta efter en insättning märkt ”elstöd” eller ”insättning”. Den som nyligen har skickat in kontouppgifter får pengarna i de utbetalningar som Försäkringskassan gör varje vecka sedan slutet av augusti. Ingen myndighet eller bank kontaktar privatpersoner om utbetalningen, så blir du kontaktad om elstödet kan det vara ett bedrägeriförsök.",
          "Stödet är 14 öre per kilowattimme i elområde 1 och 2, 26 öre i elområde 3 och 29 öre i elområde 4, för högst 10 000 kilowattimmar per bostad. Enligt regeringen motsvarar det cirka 15–25 procent av börspriset under perioden. Hushåll som värms med gas från det västsvenska naturgasnätet får 29 öre per kilowattimme gas, och gasstödet betalas enligt regeringen ut under hösten 2026. Regeringens räkneexempel:",
        ],
        bullets: [
          "Villa i elområde 1 eller 2 som förbrukat 7 900 kWh i januari och februari: cirka 1 100 kronor.",
          "Villa i elområde 3 med 6 400 kWh: cirka 1 660 kronor.",
          "Villa i elområde 4 med 6 400 kWh: cirka 1 850 kronor.",
          "Lägenhet med 750 kWh: cirka 105 kronor i elområde 1 och 2, 195 kronor i elområde 3 och 217 kronor i elområde 4.",
        ],
      },
      {
        h2: "Kommer det mer elstöd – och blir det elprisstöd 2027?",
        body: [
          "Om det blir mer stöd i år avgörs i första hand av elpriset. Passerar ett elområde 1,50 kronor i månadssnitt säger regeringen att den avser att genomföra högkostnadsskyddet. Hur snabbt det i så fall skulle gå, och hur mycket pengar som skulle behövas, har inte redovisats.",
          "Löftet gavs av regeringen Kristersson. Ulf Kristersson begärde entledigande den 17 september, och när den här artikeln skrevs, den 12 oktober, var regeringsfrågan inte löst – Magdalena Andersson (S) hade talmannens sonderingsuppdrag. Hur processen går till förklarar vi i vår artikel om tidslinjen för en ny regering.",
          "För 2027 finns inget elstöd beslutat, och högkostnadsskyddet är bara utlovat för 2026. Partierna har gått till val på olika linjer. Enligt Elbruks genomgång vill Socialdemokraterna ha ett högkostnadsskydd finansierat med flaskhalsintäkterna, medan Vänsterpartiet vill ha ett elpristak på 75 öre per kilowattimme som täcker 90 procent av hushållets elkostnad över taket och finansieras med en avgift på elbranschen. Det är förslag, inte beslut.",
          "Regeringen har också föreslagit att den årliga indexeringen av energiskatten på el slopas permanent. Förslaget finns i en promemoria som har skickats på remiss inför höstbudgeten 2027. Redan den 1 januari 2026 sänktes energiskatten med nästan 20 procent, till 36,0 öre per kilowattimme.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Räkna inte med högkostnadsskyddet i din elbudget. Det är ett skydd mot extrema månader, inte en rabatt: så länge månadssnittet i ditt elområde ligger under 1,50 kronor betalar du hela priset själv, och vad skyddet skulle ge om gränsen passeras är inte känt.",
          "Det du själv styr är hur mycket el du köper och när. Med kvartspris betalar du spotpriset kvart för kvart, och i oktober har enskilda kvartar i elområde 4 kostat över 3 kronor per kilowattimme – då lönar det sig att flytta förbrukning till billigare timmar. Med månadspris betalar du områdets volymvägda snitt för månaden, och då är det mängden som räknas. Varje kilowattimme du sparar in, eller producerar och använder själv, behöver du inte köpa till spotpris med energiskatt och moms ovanpå.",
          "Har du inte fått elstödet för januari och februari: kontrollera gamla konton innan du kontaktar Försäkringskassan. Vi följer frågan och uppdaterar artikeln om oktober passerar gränsen i något elområde eller om regeringen beskriver hur skyddet ska fungera.",
        ],
        bullets: [
          "Högkostnadsskyddet gäller om spotpriset i ett elområde i snitt överstiger 1,50 kr/kWh under en kalendermånad 2026. Ersättningens storlek är inte redovisad.",
          "Elområde 4, 1–12 oktober: 1,36 kr/kWh i snitt. Resten av månaden behöver kosta omkring 1,59 kr/kWh för att oktober ska passera gränsen.",
          "Elstödet för januari–februari: 14–29 öre/kWh beroende på elområde, högst 10 000 kWh per bostad, utbetalt sedan juni.",
          "2027: inget elstöd beslutat. Förslaget om att slopa indexeringen av energiskatten på el har skickats på remiss.",
        ],
      },
    ],
    faq: [
      {
        q: "Kommer det elstöd 2026?",
        a: "Det tillfälliga elstödet för januari och februari 2026 är redan utbetalt. Därutöver har regeringen lovat ett högkostnadsskydd under resten av 2026 om spotpriset i ett elområde i snitt överstiger 1,50 kronor per kilowattimme under en kalendermånad. Ingen månad har nått dit hittills i år, men elområde 4 låg på 1,36 kronor i snitt efter oktobers första tolv dagar. Hur stor ersättningen skulle bli har regeringen inte redovisat.",
      },
      {
        q: "När betalas elstödet ut 2026?",
        a: "Försäkringskassan började betala ut elstödet för januari och februari i början av juni 2026, och de allra flesta har fått det. Den som nyligen har skickat in kontouppgifter får pengarna i de utbetalningar som görs varje vecka sedan slutet av augusti. Har du inte fått något kan pengarna ha hamnat på ett konto som du tidigare anmält till Swedbanks kontoregister. Du behöver inte ansöka.",
      },
      {
        q: "Hur mycket elstöd får man 2026?",
        a: "Stödet för januari och februari är 14 öre per kilowattimme i elområde 1 och 2, 26 öre i elområde 3 och 29 öre i elområde 4, för högst 10 000 kWh per bostad. Enligt regeringens räkneexempel får en villa som förbrukat 6 400 kWh cirka 1 660 kronor i elområde 3 och 1 850 kronor i elområde 4, medan en villa i elområde 1 eller 2 med 7 900 kWh får cirka 1 100 kronor.",
      },
      {
        q: "Får elområde 4 högkostnadsskydd i oktober?",
        a: "Det avgörs när månaden är slut. Gränsen räknas per elområde: överstiger spotpriset i elområde 4 i snitt 1,50 kronor per kilowattimme för hela oktober säger regeringen att högkostnadsskyddet ska gälla där. Efter tolv dagar låg snittet på 1,36 kronor, och resten av månaden behöver kosta omkring 1,59 kronor i snitt för att gränsen ska passeras. Hur stort stödet blir och när det betalas ut är inte redovisat.",
      },
      {
        q: "Blir det elprisstöd 2027?",
        a: "Inget elstöd för 2027 är beslutat, och regeringens högkostnadsskydd är bara utlovat för 2026. Socialdemokraterna vill ha ett högkostnadsskydd finansierat med flaskhalsintäkter och Vänsterpartiet ett elpristak på 75 öre per kilowattimme, men det är förslag, inte beslut. Regeringen har föreslagit att den årliga indexeringen av energiskatten på el slopas permanent, och förslaget har skickats på remiss inför höstbudgeten 2027.",
      },
    ],
  },

  "elnatsavgift-2027-flaskhalsintakter-8-miljarder": {
    tldr: [
      "Fördelningen: energiavgiften minskar med drygt 2 miljarder och den fasta avgiften med drygt 6,3. Men avdraget på den fasta avgiften krymper med cirka 350 miljoner jämfört med i år.",
      "Vad det blir i kronor för din villa går inte att säga i förväg. Det beror enligt Svenska kraftnät på var du bor och hur region- och lokalnätsbolagen för vidare avgifterna.",
      "Två regeringsuppdrag om nya sätt att använda flaskhalsinkomsterna redovisas snart: Ei:s senast den 30 oktober och Svenska kraftnäts senast den 14 januari 2027.",
    ],
    sections: [
      {
        h2: "Sänks elnätsavgiften 2027?",
        body: [
          "Inte automatiskt. Svenska kraftnät sänker från den 1 januari 2027 avgifterna för stamnätet med drygt 8,3 miljarder kronor. Men rabatten går till de nätkunder som är direktanslutna till stamnätet – regionnätsbolag och stora elproducenter. Hushåll betalar ingen avgift direkt till Svenska kraftnät.",
          "Elen når ditt hus i tre led: transmissionsnät, regionnät och lokalnät. Svenska kraftnät driver transmissionsnätet, även kallat stamnätet, och tar betalt av regionnätsbolagen. Kostnaden förs sedan vidare till lokalnätsbolagen, som du betalar din elnätsavgift till. Hur stor del av din faktura som påverkas beror enligt Svenska kraftnät på var i landet du bor och hur region- och lokalnätsbolagen väljer att föra vidare avgifterna.",
          "”När vi minskar avgifterna hålls bland annat nätavgiften ner för elförbrukare i södra Sverige. Det är också de som främst drabbas av flaskhalsarna i stamnätet”, säger Svenska kraftnäts generaldirektör Maja Lundbäck.",
        ],
      },
      {
        h2: "Flaskhalsintäkter – vad är det?",
        body: [
          "Flaskhalsintäkter uppstår när stamnätet inte räcker till för att föra över så mycket el mellan två elområden som efterfrågas. Elen blir då dyrare i området med underskott, och prisskillnaden går till den som för över elen – i Sverige framför allt Svenska kraftnät, som kallar pengarna flaskhalsinkomster. Förenklat räknas intäkten fram som prisskillnaden gånger flödet mellan områdena. Det är alltså samma prisskillnader mellan norr och söder som vi skrev om den 6 oktober som fyller på kassan.",
          "Pengarna får inte användas för att öka Svenska kraftnäts vinst. Enligt EU:s elmarknadsförordning ska de i första hand gå till att hålla uppe och öka överföringskapaciteten, till exempel genom nya ledningar, men de får också användas för att sänka avgiften för stamnätet. Ei beslutar inför varje år hur de får användas.",
          "Summorna är stora. Vid årsskiftet 2025–2026 hade Svenska kraftnät drygt 85 miljarder kronor i flaskhalsinkomster, och de kommande tio åren väntas ytterligare 133 miljarder komma in. Pengarna går framför allt till nätinvesteringar och avgiftssänkningar. Myndigheten planerar nätinvesteringar för cirka 130 miljarder kronor 2026–2036 och räknar med att flaskhalsinkomsterna är förbrukade omkring 2035.",
        ],
      },
      {
        h2: "Därför höjs ändå den fasta avgiften för stamnätet",
        body: [
          "Svenska kraftnät har använt flaskhalsinkomster för att sänka avgiften för stamnätet sedan 2021. För 2027 sänks energiavgiften med drygt 2 miljarder kronor, motsvarande 80 procent av den energiavgift som debiterades 2025, och den fasta avgiften med drygt 6,3 miljarder.",
          "Men avdraget på den fasta avgiften krymper med cirka 350 miljoner kronor jämfört med i år. Eftersom dagens rabatterade avgift är så låg ger det enligt Svenska kraftnät en höjning på cirka 20 procent i genomsnitt för nätkunderna, med variationer beroende på var de finns och vilket abonnemang de har. Skälet är myndighetens stora investeringar: utrymmet för avgiftssänkningar bedöms minska framöver, och avgiften ska stegvis tillbaka till full kostnadstäckning.",
          "Samtidigt inför Svenska kraftnät en ny avgiftsmodell för stamnätet från 2027, med fyra delar: fast avgift, energiavgift, kundspecifik avgift och effektavgift. Modellen införs stegvis och gäller nätbolagen och de stora producenterna, inte ditt eget elnätsavtal.",
        ],
      },
      {
        h2: "Kommer elnätsavgiften höjas 2027?",
        body: [
          "Det avgör ditt nätbolag, och svaret kan bli olika i olika delar av landet. E.ON, som driver regionnät, beskriver mekanismen: bolaget sänkte den samlade tariffnivån i regionnätet 2026 tack vare förra årets återföring från Svenska kraftnät, och 2027 års återföring gör det möjligt att behålla den lägre nivån. Men eftersom återföringen är mindre än i år ökar E.ON:s kostnader för transmissionsnätet jämfört med 2026. Beskedet innebär enligt bolaget ”inte någon ny kostnadsminskning utöver den som redan är inräknad”.",
          "Stamnätet är dessutom bara en del av nätbolagens kostnader. Enligt E.ON beror nätavgifternas utveckling på den samlade kostnadsbilden, där avgifterna till transmissionsnätet ingår, men också på investeringar för att utveckla och förnya befintliga elnät och möta elektrifieringens behov. ”Region- och lokalnätsbolagen ska hålla sig inom beslutade intäktsramar. Det gör att våra avgiftsreduceringar ska nå kunder där det behövs som mest”, säger Maja Lundbäck.",
          "Här går beskrivningarna isär. Svenska kraftnät talar om minskade avgifter som kan lindra effekterna av stigande elpriser. E.ON:s besked och myndighetens egen prislista visar en mer blandad bild: rabatten är stor men mindre än i år, och den fasta avgiften för stamnätet stiger. Rabatten dämpar alltså kostnaderna, men den garanterar ingen lägre elnätsavgift för ditt hushåll.",
        ],
      },
      {
        h2: "Vad händer med flaskhalspengarna efter valet?",
        body: [
          "Hur pengarna ska användas framöver är en politisk fråga, och två utredningar är på väg. Ei har sedan januari ett regeringsuppdrag att redogöra för vad flaskhalsinkomsterna får användas till enligt dagens regler och att analysera andra samhällsekonomiskt effektiva användningsområden. Det ska redovisas senast den 30 oktober 2026.",
          "Den 1 september, före valet, gav regeringen dessutom Svenska kraftnät i uppdrag att beräkna hur stora överskott av flaskhalsinkomster som väntas de kommande fem åren och att föreslå nya användningsområden, så att pengarna snabbare kan komma elkunderna och kraftsystemet till nytta. Svenska kraftnät ska redovisa senast den 14 januari 2027.",
          "Partierna har gått till val på olika linjer. Enligt Elbruks genomgång av partiernas energipolitik vill Socialdemokraterna ha ett högkostnadsskydd mot höga elpriser finansierat med flaskhalsintäkterna, medan Kristdemokraterna vill ha större nationellt inflytande över hur flaskhalsintäkterna får användas. Det är förslag och positioner, inte beslut.",
          "Regeringsfrågan är samtidigt inte avgjord. Magdalena Andersson ska rapportera sitt sonderingsuppdrag till talmannen senast den 12 oktober, och därefter hålls en statsministeromröstning i riksdagen, enligt talman Andreas Norlén.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Räkna inte med en lägre elnätsavgift 2027 bara för att miljarderna finns. Vänta in ditt nätbolags besked om nästa års avgifter och räkna på din egen förbrukning.",
          "Det du själv styr är den rörliga delen. Enligt Vattenfall sänker minskad elanvändning inte bara elhandelskostnaden utan också energiskatten och de rörliga delarna av elnätsavgiften. Samma sak gäller solel som du använder själv: varje kilowattimme du slipper köpa slipper du också betala de rörliga nätavgifterna och energiskatten för. Ju högre den rörliga nätavgiften är, desto mer är egenanvändningen värd.",
          "Den fasta delen av nätavgiften påverkar du inte med din förbrukning. Vi följer frågan och uppdaterar när nätbolagen har lämnat besked om 2027 års avgifter och när Ei och Svenska kraftnät har redovisat sina uppdrag.",
        ],
        bullets: [
          "Drygt 8,3 miljarder kronor 2027: drygt 6,3 miljarder på stamnätets fasta avgift och drygt 2 miljarder på energiavgiften.",
          "Den fasta stamnätsavgiften höjs ändå med cirka 20 procent i snitt för nätbolagen och de stora producenterna.",
          "Ei redovisar sitt uppdrag om flaskhalsinkomsterna senast 30 oktober 2026, Svenska kraftnät sitt senast 14 januari 2027.",
        ],
      },
    ],
    faq: [
      {
        q: "Flaskhalsintäkter – vad är det?",
        a: "Pengar som uppstår när stamnätet inte räcker till för att föra över all el som efterfrågas mellan två elområden. Elen blir då dyrare i området med underskott, och prisskillnaden gånger flödet går till den som för över elen – i Sverige framför allt Svenska kraftnät. Enligt EU:s regler ska pengarna i första hand användas för att hålla uppe och öka överföringskapaciteten, och en del får användas för att sänka avgiften för stamnätet.",
      },
      {
        q: "Blir det sänkt elnätsavgift 2027?",
        a: "Inte automatiskt. Svenska kraftnät sänker avgifterna för stamnätet med drygt 8,3 miljarder kronor, men rabatten är mindre än i år och den fasta stamnätsavgiften höjs med cirka 20 procent i snitt. E.ON räknar med att bolagets kostnad för transmissionsnätet ökar jämfört med 2026. Vad det betyder för ditt hushåll avgörs av hur region- och lokalnätsbolagen sätter sina avgifter för 2027.",
      },
      {
        q: "Varför är elnätsavgiften så hög?",
        a: "Nätavgifterna speglar nätbolagens samlade kostnader. Enligt E.ON ingår avgifterna till det överliggande transmissionsnätet, men också investeringar för att utveckla och förnya befintliga elnät och möta elektrifieringens behov. Svenska kraftnät planerar själv nätinvesteringar för cirka 130 miljarder kronor 2026–2036 och har börjat trappa ned rabatten på stamnätsavgiften för att stegvis nå full kostnadstäckning.",
      },
      {
        q: "Får hushållen pengar direkt från Svenska kraftnät?",
        a: "Nej. Hushåll betalar ingen avgift direkt till Svenska kraftnät, och pengarna betalas inte ut till hushållen. Rabatten minskar vad regionnätsbolag och stora elproducenter betalar för stamnätet. Hur mycket som når din faktura beror på var du bor och hur ditt nätbolag för vidare avgifterna.",
      },
    ],
  },

  "varfor-ar-elpriset-sa-hogt-just-nu-oktober-2026": {
    tldr: [
      "Tre faktorer samverkar: de svenska vattenmagasinen var 74,7 procent fulla mot normalt 80,8, kärnkraften producerade 18 procent mindre än i fjol vecka 39 och stamnätsarbeten begränsar flödet söderut.",
      "Flera reaktorer står för årlig revision. Enligt Vattenfall väntas Ringhals 3, Forsmark 1 och Ringhals 4 vara i normal produktion igen från slutet av oktober till november.",
      "Fast eller rörligt? Elsklings vinterprognos ger fast pris en fördel på drygt 700 kronor i månaden för en villa i SE4 och drygt 200 i SE3, medan rörligt ser billigast ut i SE1 och SE2.",
    ],
    sections: [
      {
        h2: "Varför är elpriset så högt just nu?",
        body: [
          "Tre saker drar åt samma håll, och de förklarar också varför elpriset stiger nu när uppvärmningssäsongen börjar. Enligt E.ON:s elprisexpert Anna Rylander påverkar vattenläget i Norden och underhållet av svensk kärnkraft tillgången på el. Samtidigt begränsar planerade arbeten i stamnätet hur mycket el som kan föras från mellersta till södra Sverige.",
          "”När mindre el kan överföras blir södra Sverige mer känsligt för exempelvis låg vind- eller solkraftsproduktion och kärnkraftsunderhåll. Det kan också bidra till större prisskillnader inom landet”, säger Anna Rylander.",
          "Energiföretagens veckorapport visar läget i siffror. I slutet av vecka 39 (21–27 september) var de svenska vattenmagasinen 74,7 procent fulla, mot ett medelvärde på 80,8 procent för samma vecka åren 1960–2025. Kärnkraften producerade 609 gigawattimmar under veckan, 18 procent mindre än samma vecka i fjol. Vattenfall lägger till två faktorer: läget för vattenkraften är fortsatt ansträngt i södra Norge, vilket påverkar elpriset i södra Sverige, och Europas gaslager ligger kvar på låga nivåer.",
          "Allt pekar inte åt samma håll. Nederbörd i norr har enligt Vattenfall fyllt på magasinen, och ökad tillrinning har minskat underskottet i den hydrologiska balansen – det samlade vatteninnehållet i snö, mark och magasin. Enligt Energiföretagen var tillrinningen vecka 39 104 procent av medianvärdet för 1960–2025. I norr finns alltså mer vatten, men just nu begränsar arbetena i stamnätet hur mycket el som kan föras vidare till södra Sverige.",
        ],
      },
      {
        h2: "Elpriset september 2026: så mycket steg det",
        body: [
          "September blev den dyraste månaden i södra Sverige sedan december 2022, enligt E.ON. Medelspotpriset i SE4 landade på 120,20 öre per kilowattimme – 49 procent högre än i augusti och 70 procent högre än i september 2025, enligt Nord Pools månadsmedel. I SE3, där bland annat Stockholm och Göteborg ligger, blev september 87,33 öre.",
          "I norr är nivåerna lägre men uppgången i procent större: SE1 gick från 17,28 öre i september i fjol till 45,95 öre i år, och SE2 från 16,32 till 51,50 öre. Alla siffror är spotpriser. På fakturan tillkommer bland annat elhandlarens påslag, energiskatt, moms och elnätsavgift.",
        ],
        bullets: [
          "SE4 (Malmö): 120,20 öre/kWh i september – 80,47 i augusti och 70,60 i september 2025.",
          "SE3 (Stockholm): 87,33 öre/kWh – 66,66 i augusti och 52,33 i september 2025.",
          "SE2 (Sundsvall): 51,50 öre/kWh – 44,15 i augusti och 16,32 i september 2025.",
          "SE1 (Luleå): 45,95 öre/kWh – 38,77 i augusti och 17,28 i september 2025.",
        ],
      },
      {
        h2: "Elpris oktober: kommer elpriset att stiga?",
        body: [
          "I SE4 pekar marknaden uppåt. Enligt E.ON låg marknadens prissättning för oktober den 30 september på omkring 140 öre per kilowattimme – drygt 20 öre, eller omkring 18 procent, över septembers snitt. Oktobers första sex dygn ligger i linje med det: 139,7 öre i snitt i SE4, enligt Nord Pool.",
          "I resten av landet har oktober hittills varit billigare än september: 54,1 öre i SE3, 24,3 öre i SE2 och 22,8 öre i SE1. Skillnaden mellan norr och söder är periodvis extrem. Den 6 oktober är spotpriset i snitt 100,1 öre per kilowattimme i SE4 men 1,3 öre i SE1, och i SE4 varierar priset under dygnet mellan 3 och 329 öre.",
          "För hela vinterhalvåret oktober–mars räknar Elskling med att spotpriset blir närmare 60 procent högre än förra vintern i SE4, drygt 30 procent högre i SE3 och omkring 6 procent högre i SE1. När vi skrev om vinterprognoserna den 24 september pekade Tibbers prognos på 100–110 öre/kWh för oktober–december i både SE3 och SE4. Hittills ligger SE4 över det spannet och SE3 en bra bit under – en påminnelse om att två elområden med samma prognos kan gå helt olika vägar.",
          "Prognoserna är osäkra och påverkas enligt E.ON bland annat av väder, vattenläge och kärnkraftens tillgänglighet. Kärnkraften är en av få faktorer med en känd tidplan: flera reaktorer står för årlig revision, och enligt Vattenfall väntas Ringhals 3, Forsmark 1 och Ringhals 4 vara i normal produktion igen från slutet av oktober till november.",
        ],
      },
      {
        h2: "Ska man binda elpriset nu?",
        body: [
          "Det beror på var du bor. Jämförelsetjänsten Elskling har räknat på vinterhalvåret oktober 2026–mars 2027 för en villa som gör av med 20 000 kWh om året, varav 13 000 kWh under vintern. Fastpriserna är de bästa som fanns hos Elskling, och det rörliga priset bygger på terminspriser från Euronext den 30 september. Slutsatsen: fast pris ser billigast ut i SE3 och SE4, rörligt i SE1 och SE2.",
          "Men ett fast avtal är ingen gratis vinst. ”Fast elavtal ska i första hand ses som en försäkring mot obehagliga prischocker. Dessutom måste du räkna med att få betala samma elpris under det billigare sommarhalvåret när de rörliga elpriserna är lägre”, säger Krisztian Horvath, elprisanalytiker på Elskling. Ett tvåårigt avtal som tecknas nu omfattar alltså också två somrar.",
          "Det finns mellanvägar om du vill binda elpriset över vintern. E.ON:s elprisexpert nämner avtal där du tillfälligt kan låsa priset under en period, till exempel vintermånaderna. Kvartspris är enligt Vattenfall bara värt att överväga om du kan flytta elanvändningen till billigare perioder. E.ON förklarar skillnaden: med kvartspris får tidpunkten direkt genomslag på kostnaden, med rörligt månadspris är det månadens snitt som gäller och med fast pris påverkas du inte direkt av de kortsiktiga variationerna.",
        ],
        bullets: [
          "SE4: tvåårigt fast pris kan bli drygt 700 kr billigare i månaden än rörligt, drygt 4 200 kr över sex vintermånader.",
          "SE3: fast pris kan bli drygt 200 kr billigare i månaden.",
          "SE2: rörligt ser ut att bli omkring 100 kr billigare i månaden.",
          "SE1: rörligt kan bli drygt 300 kr billigare i månaden, runt 2 000 kr över vinterhalvåret.",
        ],
      },
      {
        h2: "Vad kan du göra åt elkostnaden i vinter?",
        body: [
          "Börja med det som drar mest. ”Fokusera på det som drar mest hemma. Se över inomhustemperatur, varmvatten, uppvärmning och laddning snarare än belysning och små apparater”, säger Jens Berggren, klimatcoach på Vattenfall. Minskad elanvändning sänker inte bara elhandelskostnaden utan också energiskatten och de rörliga delarna av elnätsavgiften.",
          "Har du kvartspris kan det enligt E.ON löna sig att följa priset och flytta flexibel användning, som elbilsladdning, till billigare perioder. Med rörligt månadspris är det i första hand förbrukningen du kan påverka. Och har du rörligt pris är det enligt Vattenfalls privatkundschef Jonas Stenbeck bra att ha marginal för dyrare månader.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "För dig som funderar på solceller eller batteri är hösten en påminnelse om två saker. Den första är att elområdet avgör mycket. Den 6 oktober är spotpriset i SE4 i snitt nästan 80 gånger högre än i SE1, och i en kalkyl är det ditt eget elområdes prisnivå som räknas – inte ett rikssnitt eller en enskild dyr månad.",
          "Den andra är att svängningarna är lika viktiga som snittet. Ett batteri som styrs efter spotpriset laddar när elen är billig och används när den är dyr, och den 6 oktober skiljer det mellan 3 och 329 öre per kilowattimme inom samma dygn i SE4. Men det kräver ett elavtal som följer spotpriset över dygnet, som kvartspris. Med fast pris påverkas din elhandelskostnad inte av när du använder elen.",
          "Stöden ligger fast: grönt avdrag gäller som i dag tills en tillträdd regering får igenom en ändring. Vid fast pris motsvarar det 14,55 procent av totalpriset för solceller och 48,5 procent för batteri, med ett tak på 50 000 kronor per person och år. Vi följer prisläget och uppdaterar när prognoserna ändras.",
        ],
        bullets: [
          "September 2026, SE4: 120,20 öre/kWh – högst sedan december 2022 enligt E.ON.",
          "Oktober, SE4: marknaden pekade den 30 september mot omkring 140 öre/kWh.",
          "Grönt avdrag oförändrat: 14,55 % för solceller och 48,5 % för batteri vid fast pris, tak 50 000 kr per person och år.",
        ],
      },
    ],
    faq: [
      {
        q: "Varför är elpriset så högt i område 4?",
        a: "Elområde 4 omfattar Skåne, Blekinge och södra Småland. Enligt E.ON begränsar planerade arbeten i stamnätet just nu hur mycket el som kan föras från mellersta till södra Sverige, och då blir södra Sverige mer känsligt för svag vind- och solkraftsproduktion och för kärnkraftsunderhåll. Vattenfall pekar dessutom på ett ansträngt vattenläge i södra Norge. Resultatet syns i statistiken: 120,20 öre/kWh i SE4 i september mot 45,95 öre i SE1.",
      },
      {
        q: "Kommer elpriset att stiga i vinter?",
        a: "Prognoserna pekar uppåt jämfört med förra vintern, mest i söder. Elskling räknar med att spotpriset för oktober–mars blir närmare 60 procent högre i SE4, drygt 30 procent högre i SE3 och omkring 6 procent högre i SE1. För oktober pekade marknadens prissättning enligt E.ON mot omkring 140 öre/kWh i SE4. Båda bedömningarna bygger på marknadspriser från den 30 september och kan snabbt ändras av väder, vattenläge och kärnkraftens tillgänglighet.",
      },
      {
        q: "Ska man binda elpriset över vintern?",
        a: "Enligt Elsklings prognos kan fast pris löna sig i vinter i SE3 och SE4 – mest i SE4, där ett tvåårigt avtal kan bli drygt 700 kronor billigare i månaden för en villa – medan rörligt ser billigast ut i SE1 och SE2. Ett fast avtal är en försäkring mot prischocker, men du betalar samma pris även under den billigare sommaren. Kan du flytta förbrukningen, till exempel med batteri eller styrd elbilsladdning, har du enligt Vattenfall bättre möjligheter att dra nytta av kvartspris.",
      },
      {
        q: "När sjunker elpriset?",
        a: "Det kan ingen säga säkert. En faktor med känd tidplan är kärnkraften: enligt Vattenfall väntas Ringhals 3, Forsmark 1 och Ringhals 4 vara i normal produktion igen från slutet av oktober till november. Samtidigt pekar Elsklings prognos mot högre elpriser än förra vintern i hela landet, och enligt E.ON kan väder och tillgänglig produktion snabbt förändra bilden.",
      },
    ],
  },

  "andersson-sonderar-igen-statsministeromrostning-tidslinje": {
    tldr: [
      "Ett statsministerförslag faller bara om minst 175 av 349 ledamöter röstar emot. Tidöpartiernas 173 mandat räcker alltså inte ensamma för att fälla det.",
      "Talmannen har fyra försök. Faller alla fyra blir det extra val inom tre månader, och de som väljs sitter bara resten av mandatperioden.",
      "Grönt avdrag gäller som i dag tills en tillträdd regering får igenom en ändring: vid fast pris 14,55 procent av totalkostnaden för solceller och 48,5 procent för batteri och laddbox.",
    ],
    sections: [
      {
        h2: "Regeringsbildning 2026: veckan då ingen ville sondera",
        body: [
          "Efter talmansvalet den 28 september stod regeringsbildningen still i flera dagar. Magdalena Andersson lämnade tillbaka sonderingsuppdraget samma dag och motiverade det öppet: ”När Vänsterpartiet valde att lämna föll poängen med min sondering.” Hon pekade på Ulf Kristersson som given kandidat. Kristersson pekade tillbaka på de fyra partier som ”på valnatten sa att de vunnit valet” – alltså den rödgröna sidans 176 mandat. Två ledare, samma svar: inte jag, utan du.",
          "Onsdagens överläggningar hos talmannen gav inget besked. Andreas Norlén meddelade att han skulle överväga nästa steg under informella samtal med partiföreträdarna och återkomma senare i veckan. SVT:s analys satte samtidigt fingret på talmannens yttersta verktyg: att sätta ut ett datum för en statsministeromröstning och på så sätt tvinga fram ett avgörande.",
        ],
      },
      {
        h2: "Vad är ett sonderingsuppdrag – och vad ska Andersson göra nu?",
        body: [
          "Ett sonderingsuppdrag är talmannens verktyg för att hitta en statsministerkandidat med tillräckligt stöd. Enligt riksdagens egen beskrivning pratar talmannen först med alla partiföreträdare och kan sedan ge uppdraget till en av dem. Uppdraget kan gå ut på att en statsministerkandidat får en viss tid på sig att undersöka vilka riksdagspartier som stödjer kandidaten för att bilda regering – hur länge det pågår bestämmer talmannen.",
          "I fredags kom beskedet på talmannens pressträff: uppdraget går tillbaka till Andersson. Det inleds formellt måndag den 5 oktober och ska rapporteras senast måndag den 12 oktober – då kan hon antingen slutrapportera eller begära förlängd tid. Motiveringen var torrt konstitutionell: förutsättningarna är identiska med när hon först fick uppdraget, med samma valresultat, samma mandatfördelning och samma partier som pekar på henne som statsministerkandidat. Efter sonderingen genomförs en statsministeromröstning i riksdagen.",
        ],
      },
      {
        h2: "Vem blir statsminister? Så går statsministeromröstningen till",
        body: [
          "Riksdagen röstar inte fram en statsminister – den avstår från att rösta bort talmannens förslag. Om mer än hälften av ledamöterna, det vill säga minst 175 av 349, röstar emot går förslaget inte igenom; annars är det godkänt. Kandidaten behöver alltså ingen egen majoritet, bara undvika en majoritet emot sig. Med dagens mandatfördelning räcker Tidöpartiernas 173 mandat inte ensamma för att fälla ett förslag – det krävs minst två röster till.",
          "Hur många statsministeromröstningar innan nyval? Talmannen har fyra försök. Får inget förslag tillräckligt stöd ska ett extra val hållas inom tre månader. Ett extra val ändrar inte tidpunkten för nästa ordinarie val – de som väljs sitter bara resten av mandatperioden. Enligt SVT kan den första omröstningen hållas tidigast den 14 oktober.",
        ],
      },
      {
        h2: "Centerpartiets utspel – en spricka som lagas?",
        body: [
          "Parallellt med talmannens samtal gjorde Centerpartiet något som kan visa sig viktigare än veckans formalia: partiet bjöd in Socialdemokraterna, Vänsterpartiet och Miljöpartiet till ett gemensamt möte om samhällsutmaningar och läget i Sverige. Det är den första synliga rörelsen mot att de fyra partier som tillsammans håller 176 mandat försöker hitta formerna igen efter talmansvalets öppna förtroendekris mellan S och V.",
          "Vad mötet leder till vet ingen ännu – källäget säger att inbjudan skett, inte vad den ger. Men med riksdagens räknesätt är det just de fyra partiernas förmåga att enas, eller åtminstone avstå från att rösta emot, som avgör om sonderingen blir en regering. Vi skriver det som det är: ett tecken, inte ett besked.",
        ],
      },
      {
        h2: "Tidslinjen: från sondering till statsministeromröstning och budget",
        body: [
          "För första gången sedan valet finns en konkret tidslinje att förhålla sig till. Så länge den löper gäller samma besked som tidigare i serien: grönt avdrag ligger fast, och inga nya stöd eller nedskärningar kan beslutas förrän en tillträdd regering lägger en budget som riksdagen antar.",
        ],
        bullets: [
          "Måndag 5 oktober: Anderssons sonderingsuppdrag inleds formellt.",
          "Måndag 12 oktober: senaste dag för återrapport – slutrapport eller förlängning.",
          "Tidigast 14 oktober: statsministeromröstning i riksdagen.",
          "12 november: budgetpropositionen för 2027 måste lämnas – utan ny regering blir det en avskalad övergångsbudget utan nya reformer.",
          "Fyra nedröstade förslag i rad: extra val inom tre månader.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Politiskt är läget oförändrat stabilt på kort sikt: reglerna du räknar på i dag kan i praktiken inte ändras före årsskiftet. Men hårdvarusidan rör sig oberoende av Rosenbad. Grossisten Senergia bedömde i september att priserna har slutat falla – med gradvis normalisering uppåt för paneler och större uppåtrisk för batterier. Utöver de kinesiska momsrabatter som fasas ut (för batterier helt den 1 januari 2027, som vi rapporterat) infördes den 1 september en kinesisk konsumtionsskatt på 2 procent för batterier, och motsvarande skatt träffar solpaneler den 1 april 2027.",
          "Branschrådet därifrån är rakt: vänta inte på prisfall. Vårt råd är som vanligt lugnare – räkna på ditt eget hus med dagens regler och dagens priser. Båda är ovanligt förutsägbara just nu, och det är mer än man kunnat säga om svensk energipolitik på länge. Vi bevakar sonderingen och uppdaterar när tidslinjen ger besked.",
        ],
      },
    ],
    faq: [
      {
        q: "När blir det ny regering efter valet 2026?",
        a: "Tidigast i mitten av oktober. Anderssons sonderingsuppdrag löper 5–12 oktober och en statsministeromröstning kan enligt SVT hållas tidigast den 14 oktober – men sonderingen kan förlängas, och talmannen har fyra försök innan det blir extra val. Som jämförelse dröjde det 134 dagar från valdagen 2018 innan en ny regering var på plats, den längsta regeringsbildningen i Sveriges politiska historia.",
      },
      {
        q: "Vad är ett sonderingsuppdrag?",
        a: "Ordets mening ger svaret: att sondera är att undersöka eller känna sig för. Ett sonderingsuppdrag är ett uppdrag från talmannen till en partiföreträdare att undersöka förutsättningarna för att bilda regering – till exempel vilka riksdagspartier som stödjer en statsministerkandidat. Talmannen bestämmer hur uppdraget ser ut och hur länge det pågår. Resultatet rapporteras tillbaka, och därefter lägger talmannen fram ett förslag till statsminister som riksdagen röstar om.",
      },
      {
        q: "Hur många statsministeromröstningar innan nyval?",
        a: "Fyra. Om talmannens förslag till statsminister röstas ned fyra gånger ska ett extra val hållas inom tre månader. Ett förslag röstas ned bara om minst 175 av riksdagens 349 ledamöter röstar emot. De som väljs i ett extra val sitter resten av mandatperioden – nästa ordinarie val ligger kvar.",
      },
      {
        q: "Påverkar sonderingen grönt avdrag?",
        a: "Nej. En sondering är inte regeringsmakt. Grönt avdrag – 15 procent för solceller och 50 procent för batteri och laddbox, vilket vid fast pris blir 14,55 respektive 48,5 procent av totalkostnaden – gäller tills en tillträdd regering får igenom en ändring i riksdagen. En övergångsbudget får enligt praxis inte innehålla nya reformer.",
      },
      {
        q: "Ska jag vänta med solceller eller batteri tills regeringsfrågan är löst?",
        a: "Det finns inget i källäget som talar för att väntan lönar sig: stöden är oförändrade, och branschbedömningen är att hårdvarupriserna slutat falla, med uppåtrisk för batterier när kinesiska skatter och rabattavvecklingar slår igenom. Osäkerheten gäller 2027 års politik – den som vill ha dagens villkor låser dem genom att räkna och beställa på dem.",
      },
    ],
  },

  "regeringsbildningen-last-budgeten-12-november-elstoden": {
    tldr: [
      "Grönt avdrag ligger fast tills riksdagen beslutar annat: 15 procent för solceller och 50 procent för batteri och laddbox, med tak på 50 000 kronor per person och år.",
      "Socialdemokraternas högkostnadsskydd och Vänsterpartiets elpristak på 75 öre är förslag, inte beslut. Inget av dem kan införas utan en tillträdd regering och en antagen budget.",
      "Regeringsfrågan påverkar inte vinterns elpris. Prognosen för oktober–december är 100–110 öre per kilowattimme i SE3 och SE4 och 45–55 öre i norr – dyrare än de två senaste vintrarna.",
    ],
    sections: [
      {
        h2: "Bakgrund: talmansvalet och en regeringsbildning som stod still",
        body: [
          "Den 28 september samlades den nyvalda riksdagen och valde talman. Andreas Norlén (M) omvaldes i första omgången med 200 röster mot 146 för Socialdemokraternas Johanna Haraldsson – sedan Vänsterpartiet röstat på Norlén i stället för på S-kandidaten, ett avsteg från traditionen att största partiet brukar få posten. Samma dag lämnade Magdalena Andersson tillbaka sonderingsuppdraget, och SVT:s inrikespolitiske kommentator beskrev läget som helt låst.",
          "Först i fredags, den 2 oktober, kom nästa besked: talmannen gav tillbaka uppdraget till Andersson, med återrapport senast den 12 oktober. Hur sonderingen och statsministeromröstningen går till förklarar vi i vår artikel om den nya tidslinjen. Här fokuserar vi på det som avgör dina stöd: budgeten.",
        ],
      },
      {
        h2: "När kommer budgeten? Budgetpropositionen 2027 senast 12 november",
        body: [
          "Sedan Ulf Kristersson begärde entledigande den 17 september styrs Sverige av en övergångsregering – den avgående regeringen, som sköter det löpande tills en ny har tillträtt men enligt praxis avstår från ny politik. Och här finns höstens första hårda deadline: budgetpropositionen för 2027 måste lämnas till riksdagen senast den 12 november.",
          "Finns ingen ny regering på plats då är det övergångsregeringen med finansminister Elisabeth Svantesson som lägger fram budgeten – en avskalad övergångsbudget utan partipolitisk inriktning, där nya reformer inte får ingå. Det har hänt förut: efter valet 2018 blev Magdalena Andersson första finansminister i svensk historia att lägga en övergångsbudget.",
        ],
      },
      {
        h2: "Vad händer med grönt avdrag 2027 och elpriset i vinter?",
        body: [
          "Det gröna avdraget ligger fast tills riksdagen beslutar annat: 15 procent för solceller och 50 procent för batterilager och laddpunkt. Vid fast pris räknas 97 procent av totalpriset som arbete och material, vilket ger 14,55 respektive 48,5 procent av totalkostnaden, och taket är 50 000 kronor per person och år. Frågan många ställer – hur länge kommer grönt avdrag finnas? – avgörs av den regering som tillträder: hinner den lägga budgeten kan ändringar gälla tidigast 2027, åt vilket håll det än blir. Blir det en övergångsbudget ligger dagens nivåer kvar.",
          "Detsamma gäller vallöftena. Socialdemokraternas högkostnadsskydd mot höga elpriser, finansierat med flaskhalsintäkter, och Vänsterpartiets elpristak på 75 öre per kilowattimme är förslag, inte beslut – inget av dem kan införas utan en tillträdd regering och en budget som riksdagen antar.",
          "Elpriset i vinter styrs på kort sikt av väder, vattenmagasin och kärnkraftstillgänglighet – inte av regeringsfrågan. Prognosen för oktober–december ligger kvar: 100–110 öre per kilowattimme i elhandelspris i SE3 och SE4, 45–55 öre i norr. Tibbers bedömning är att det inte handlar om en återgång till elkrisens nivåer 2022–2023, men om en dyrare vinter än de två senaste.",
        ],
      },
      {
        h2: "Vad betyder det för din kalkyl?",
        body: [
          "Läget ger ett ovanligt tydligt besked på kort sikt: reglerna du räknar på i dag är stabila, eftersom ingen i praktiken kan ändra dem före årsskiftet. Osäkerheten ligger i budgeten för 2027 – en ny majoritet kan både förstärka och banta stöden, och i vilken riktning beror på vilken regering Sverige till slut får.",
          "Den som väger solceller eller batteri gör därför klokt i att kalkylera på dagens regler i stället för på vallöften. Vinterns prognospriser gör egen produktion och lagring mer värd oavsett vem som regerar, och för batterier finns dessutom ett fast datum: Kinas momsrabatt på exporterade batterier försvinner helt den 1 januari 2027. Vi bevakar budgetprocessen och uppdaterar så fort något ändrar siffrorna.",
        ],
        bullets: [
          "Budgetpropositionen 2027: senast 12 november – utan ny regering en övergångsbudget utan nya reformer.",
          "Grönt avdrag oförändrat: 14,55 % sol / 48,5 % batteri och laddbox vid fast pris, tak 50 000 kr per person och år.",
          "Elpriset i vinter: prognos 100–110 öre/kWh i SE3/SE4, 45–55 öre i norr.",
          "Sonderingen: Andersson har uppdraget igen, med återrapport senast 12 oktober.",
        ],
      },
    ],
    faq: [
      {
        q: "Vad händer med grönt avdrag 2027?",
        a: "Det avgörs i budgeten för 2027. Hinner en ny regering tillträda och själv lägga budgeten kan den föreslå ändringar – uppåt eller nedåt – som tidigast börjar gälla 2027. Blir det i stället en övergångsbudget innehåller den enligt praxis inga nya reformer, och då ligger dagens nivåer kvar: 15 procent för solceller och 50 procent för batteri och laddbox, med tak på 50 000 kronor per person och år.",
      },
      {
        q: "När kommer budgeten för 2027?",
        a: "Budgetpropositionen ska lämnas till riksdagen senast den 12 november. Har ingen ny regering tillträtt då lägger övergångsregeringen fram den, med Elisabeth Svantesson som ansvarig finansminister – precis som Magdalena Andersson fick göra efter valet 2018.",
      },
      {
        q: "Vad är en övergångsregering?",
        a: "Den avgående regeringen som styr vidare tills en ny har tillträtt – i Sveriges fall Kristerssons regering sedan den 17 september. Den sköter löpande förvaltning men avstår enligt praxis från ny politik, och tvingas den lägga budgeten blir den avskalad, utan partipolitisk inriktning.",
      },
      {
        q: "Hur blir elpriset i vinter?",
        a: "Prognoserna pekar på 100–110 öre per kilowattimme i elhandelspris i SE3 och SE4 och 45–55 öre i SE1 och SE2 för oktober–december – högre än de två senaste vintrarna, men enligt Tibber ingen återgång till elkrisens nivåer 2022–2023. Nätavgifter och skatter tillkommer, och regeringsfrågan påverkar inte prognosen på kort sikt.",
      },
    ],
  },

  "kina-fasar-ut-exportrabatter-batteripriser-2027": {
    tldr: [
      "Kina avskaffade momsrabatten för exporterade solcellsprodukter den 1 april 2026. För batterier sänktes rabatten från 9 till 6 procent under 2026 – och den 1 januari 2027 försvinner den helt.",
      "Branschbedömningar, bland annat från grossisten Senergia, väntar sig att den långvariga prispressen därmed avtar: en gradvis normalisering uppåt för paneler och en större risk för stigande priser på batterier, där råvaror, regelkrav och logistik drar åt samma håll.",
      "Ingen kan lova en prishöjning – konkurrens, valutakurser och lager kan dämpa. Men den som redan planerar ett batteri har nu ett konkret datum att förhålla sig till: efter den 1 januari 2027 blir kinesisk batteriexport dyrare i grunden.",
    ],
    sections: [
      {
        h2: "Vad Kina har beslutat",
        body: [
          "Kinesiska exportörer av solceller och batterier har länge fått tillbaka en del av momsen på det de säljer utomlands – en exportrabatt som i praktiken subventionerat världsmarknadspriserna. Nu fasas den ut: för solcellsprodukter försvann rabatten helt den 1 april 2026, och för batteriprodukter sänktes den från 9 till 6 procent under resten av 2026, för att avskaffas helt den 1 januari 2027.",
          "Syftet, enligt de bedömningar som publicerats, är att dämpa överproduktionen och prisdumpningen på världsmarknaden och styra om mot den kinesiska hemmamarknaden. För världens solcells- och batterikunder betyder det att en av de krafter som pressat priserna nedåt i flera år stängs av.",
        ],
      },
      {
        h2: "Varför det påverkar svenska priser",
        body: [
          "Merparten av världens solpaneler och battericeller tillverkas i Kina, och svenska installationer bygger nästan alltid på kinesisk hårdvara oavsett varumärke på skalet. När exportörens rabatt försvinner höjs golvet för exportpriset – och det fortplantar sig genom grossist- och installatörsled.",
          "För paneler är bedömningen en gradvis normalisering snarare än en chockhöjning: de historiskt låga modulpriserna väntas inte bestå, men konkurrensen är fortsatt hård. För batterier bedöms uppåtrisken vara större, eftersom flera faktorer samverkar: rabattavvecklingen, råvarupriser, nya återvinningskrav och logistikkostnader. Samtidigt står sig totalkalkylen: i Senergias typfall är 7–9 års återbetalningstid för solceller med batteri fortfarande en rimlig arbetskalkyl.",
        ],
      },
      {
        h2: "Brasklapparna – det här vet vi inte",
        body: [
          "Det går att hitta rubriker som uppmanar till panikköp före årsskiftet. Det är inte vår linje. Rabattavvecklingen är verklig och datumen är fasta, men hur mycket av kostnadsökningen som når svenska slutpriser avgörs av faktorer ingen kan lova något om: konkurrensen mellan tillverkare är stenhård, valutakurser rör sig åt båda håll, och grossisternas lager är köpta till gamla priser.",
          "Det ärliga läget är alltså: mekanismen pekar uppåt för batteripriser efter den 1 januari 2027, storleken är oviss. Det är ett sakligt datum att väga in i en kalkyl – inte ett skäl att stressa fram ett beslut.",
        ],
      },
      {
        h2: "Och politiken: talman väljs i morgon",
        body: [
          "Parallellt tar regeringsbildningen sitt nästa steg: på måndagen den 28 september samlas den nya riksdagen och väljer talman. Den nya talmannen sätter tidsplanen för när Magdalena Andersson ska återrapportera sitt sonderingsuppdrag – och låsningen mellan Centerpartiet och Vänsterpartiet består, enligt talman Norlén utan \"färre röda linjer\" efter de första rundorna.",
          "För dina stöd gäller samma besked som tidigare i serien: grönt avdrag på 14,55 procent för solceller och 48,5 procent för batteri ligger fast tills en ny riksdagsmajoritet beslutar annat i en budget.",
        ],
      },
      {
        h2: "Vad betyder det för dig?",
        body: [
          "Om ett batteri redan finns i din plan är årsskiftet ett sakligt datum i kalkylen: dagens 48,5-procentiga avdrag gäller, hårdvarans kostnadsgolv höjs efter den 1 januari, och vinterns volatila elpriser gör batteriets styrning mer värd redan i år – som vi visade i förra artikeln.",
          "Om du väger ren solanläggning är läget lugnare: panelprisernas normalisering bedöms bli gradvis, och produktionskalkylen står sig. Räkna på ditt eget hus i stället för på rubriker – och vi uppdaterar här när priser eller politik ändrar något som påverkar siffrorna.",
        ],
        bullets: [
          "Batterirabatten i Kina: 6 % ut 2026, 0 % från 1 januari 2027 – fasta datum.",
          "Panelrabatten: redan borta sedan 1 april 2026, gradvis prisnormalisering väntas.",
          "Grönt avdrag: 14,55 % sol / 48,5 % batteri – oförändrat tills ny budget.",
          "Talmansval måndag 28/9 – startskottet för regeringen som styr framtida stöd.",
        ],
      },
    ],
    faq: [
      {
        q: "Blir batterier säkert dyrare 2027?",
        a: "Nej, inte säkert. Rabattavvecklingen höjer exportörernas kostnadsgolv, men hård konkurrens, valutakurser och grossisternas lager kan dämpa effekten i svenska slutpriser. Det som är säkert är mekanismen och datumen: 6 procents rabatt ut 2026, noll från den 1 januari 2027.",
      },
      {
        q: "Påverkas priset på solpaneler också?",
        a: "Ja, men mindre dramatiskt. Rabatten för solcellsprodukter försvann redan den 1 april 2026, och branschbedömningen är att den historiska prispressen avtar och priserna gradvis normaliseras – inte att de chockhöjs. Konkurrensen mellan tillverkare är fortsatt mycket hård.",
      },
      {
        q: "Hinner jag installera batteri före årsskiftet om jag beställer nu?",
        a: "Ledtider varierar med säsong, komponentval och nätbolagets handläggning, så det ärliga svaret är: det beror på. Hör av dig så ger vi en konkret tidsplan för ditt hus. Grönt avdrag på 48,5 procent gäller oförändrat och dras direkt på fakturan – det påverkas inte av årsskiftet.",
      },
    ],
  },

  "vinterns-elpriser-2026-prognos-dyrare-soder": {
    tldr: [
      "Tibbers prognos för oktober–december pekar på 100–110 öre/kWh i elhandelspris i södra Sverige (SE3/SE4) och 45–55 öre i norr. För hela vinterhalvåret räknar E.ON med att en villa med 20 000 kWh årsförbrukning får betala cirka 6 800 kronor mer i SE3 och runt 9 000 kronor i SE4 än förra vintern.",
      "Riskfaktorerna bakom: låga vattenmagasin, osäker kärnkraftstillgänglighet och nätbegränsningar – ett recept på både höga och kraftigt varierande priser. Samtidigt är regeringsbildningen låst: Magdalena Andersson har sonderingsuppdraget, men C:s och V:s röda linjer blockerar och ny talman väljs först den 28 september.",
      "Det du själv styr är topparna och lagringen: flyttad last, solel med batteri och effektvakt kapar både spotpristoppar och effektavgifter – och volatila priser gör batteriets arbitrage mer värt, inte mindre.",
    ],
    sections: [
      {
        h2: "Prognosen i siffror",
        body: [
          "Marknadsbedömningarna pekar åt samma håll. Tibbers prognos för oktober–december är elhandelspriser runt 100–110 öre per kilowattimme i elområde SE3 och SE4 – Stockholm ligger i SE3 – mot 45–55 öre i norra Sverige, och E.ON:s elprisexpert räknar med en klart dyrare vinter än i fjol.",
          "E.ON:s genomgång räknar på en villa med 20 000 kWh i årsförbrukning: i storleksordningen 6 800 kronor mer i elhandelskostnad i SE3 och runt 9 000 kronor i SE4 under oktober–mars, jämfört med förra vintern. För vissa hushåll pekar prognoserna på uppåt 1 500 kronor mer i månaden under de dyraste månaderna. Observera att detta gäller elhandelsdelen – nätavgifter och skatter tillkommer.",
        ],
      },
      {
        h2: "Därför kan det bli dyrt: vatten, kärnkraft, nät",
        body: [
          "Bakom prognosen ligger tre riskfaktorer som förstärker varandra: lägre fyllnadsgrad i vattenmagasinen, osäkerhet kring kärnkraftens tillgänglighet under vintern och begränsningar i överföringskapaciteten mellan norr och söder. Tillsammans ger de inte bara högre snittpriser utan också kraftigare svängningar – dyra kvällstimmar och billiga nätter.",
          "Volatiliteten syns redan i avtalsmarknaden: enligt Elsklings genomgång kan ett fast elpris för första gången på länge slå rörligt i södra Sverige i vinter. Men bundet pris är ett vad om väder och tillgänglighet – inte en garanti. Den som kan styra sin förbrukning, eller lagra el, tjänar i stället på svängningarna med rörligt timpris.",
        ],
      },
      {
        h2: "Och politiken? Låst – och för långsam för vintern",
        body: [
          "Regeringsbildningen har tagit ett steg: talman Andreas Norlén har gett Magdalena Andersson (S) uppdraget att sondera för en ny regering, och Ulf Kristersson har lämnat in sin avskedsansökan. Men läget är låst – Centerpartiet vill inte förhandla med Vänsterpartiet, Miljöpartiet vill samla alla fyra, och talmannen har uppmanat partierna att vara beredda att överge röda linjer. Den nya riksdagen väljer talman på måndag den 28 september, och den nya talmannen sätter tidsplanen.",
          "För din elräkning i vinter spelar utgången ingen roll på kort sikt: som vi visat tidigare i serien tar strukturella åtgärder år att påverka priset, och inga stödbeslut fattas innan en regering är på plats. Vinterns priser möter du med det som redan står på ditt tak och i din teknikbod.",
        ],
      },
      {
        h2: "Så möter du vintern – det du faktiskt kan styra",
        body: [
          "Flytta lasten: de dyraste timmarna är vardagkvällar. Ladda elbilen på natten, kör tvätt och disk utanför 17–20, och låt inte värmepump och laddning toppa samtidigt – det kapar både spotpriskostnad och eventuella effektavgifter.",
          "Lagra och styr: ett batteri gör tre jobb i vinter – höjer självförbrukningen av den solel som faktiskt produceras, laddar billigt på natten och används dyrt på kvällen (arbitraget blir mer värt ju mer priserna svänger), och håller effekttopparna nere med effektvakten. Grönt avdrag på 48,5 procent gäller oförändrat, och för äldre hus utan fjärrvärme kan Villaeffekten ge upp till 60 000 kronor för isolering eller värmepump.",
          "Och det enklaste rådet från E.ON:s expert: lägg undan en elprisbuffert för vinterns räkningar redan nu, om du kan. Vi uppdaterar serien när prognoserna eller politiken ändrar något som påverkar din kalkyl.",
          "Rättelse 3 oktober: en tidigare version angav att prognosen på 100–110 öre/kWh gällde hela vinterhalvåret och kom från E.ON. Rätt är att det är Tibbers prognos för oktober–december. E.ON:s beräkning gäller kronbeloppen för oktober–mars.",
        ],
        bullets: [
          "Prognos SE3 (Stockholm): 100–110 öre/kWh för oktober–december (Tibber), ca 6 800 kr dyrare vinter för en 20 000 kWh-villa (E.ON).",
          "Dyraste timmarna: vardagkvällar 17–20 – flytta det som går att flytta.",
          "Batteri: självförbrukning + arbitrage + effektvakt, 48,5 % avdrag oförändrat.",
          "Äldre hus: Villaeffekten ger 30 % av materialkostnaden för energieffektivisering, max 60 000 kr.",
        ],
      },
    ],
    faq: [
      {
        q: "Hur mycket dyrare blir vintern för en Stockholmsvilla?",
        a: "Stockholm ligger i elområde SE3, där Tibbers prognos för oktober–december pekar på 100–110 öre/kWh i elhandelspris. För en villa med 20 000 kWh i årsförbrukning räknar E.ON med cirka 6 800 kronor mer under oktober–mars än förra vintern – utöver det tillkommer nätavgifter och skatter, som inte följer spotpriset på samma sätt.",
      },
      {
        q: "Ska jag binda elpriset nu?",
        a: "Enligt Elsklings genomgång kan fast pris slå rörligt i södra Sverige i vinter – men ett bundet avtal är ett vad om väder, vattenmagasin och kärnkraftstillgänglighet, inte en garanti. Har du batteri eller kan styra din förbrukning tjänar du dessutom på prissvängningarna med rörligt timpris. Räkna på din egen förbrukningsprofil i stället för att följa en tumregel.",
      },
      {
        q: "Hjälper ett batteri mot vinterpriserna trots att solen knappt skiner?",
        a: "Ja, av tre skäl. Vintersolen ger mindre, men batteriet gör mer: det laddar billigt på natten och används under dyra kvällstimmar (arbitrage), det håller effekttopparna nere om ditt nätbolag har effektavgift, och det tar vara på den solel som faktiskt produceras. Ju mer priserna svänger – vilket är exakt vad prognosen pekar på – desto mer är styrningen värd.",
      },
    ],
  },

  "valresultatet-faststallt-176-173-vad-hander-nu-elen": {
    tldr: [
      "Valmyndighetens styrelse fastställde valresultatet den 19 september: Socialdemokraterna, Miljöpartiet, Vänsterpartiet och Centerpartiet samlar 176 mandat mot Tidöpartiernas 173. Valdeltagandet blev 84,9 procent – upp från 84,2 procent 2022.",
      "Nu flyttar avgörandet till riksdagen: upprop och talmansval den 28 september, och tidigast dagen därpå kan talmannen föreslå en statsminister. Att fyra partier summerar till 176 betyder inte att de bildar regering ihop – det är förhandlingsfrågan som återstår.",
      "För dina stöd och din elräkning ändrar fastställandet ingenting: grönt avdrag, Villaeffekten och effektavgiftsläget gäller som förut, och eventuella förändringar kräver en regering och en budget.",
    ],
    sections: [
      {
        h2: "Siffrorna som gäller",
        body: [
          "Den 19 september fastställde Valmyndighetens styrelse resultatet i riksdagsvalet. Alla 349 mandat är fördelade och ledamöter och ersättare utsedda: S, MP, V och C samlar 176 mandat, Tidöpartierna M, SD, KD och L 173. Totalt röstade 6 834 413 personer, ett valdeltagande på 84,9 procent – en ökning från 84,2 procent i valet 2022.",
          "När vi skrev om valnatten den 15 september var siffrorna preliminära, med utlandsröster och sena förtidsröster kvar att räkna. Nu är räkningen klar – och mandatfördelningen 176–173 stod sig hela vägen till det fastställda resultatet.",
        ],
      },
      {
        h2: "176–173 är inte en regering",
        body: [
          "Ett fastställt valresultat pekar inte ut vem som styr. Att fyra partier på den segrande sidan summerar till 176 mandat betyder inte att de bildar regering tillsammans – Socialdemokraterna gick till val som ett eget parti med beskedet att alla partier utom Sverigedemokraterna kan vara möjliga samarbetspartier, och exakt vilka som ska samarbeta, i vilken form, är förhandlingsfrågan som nu tar vid.",
          "Tidsplanen är däremot spikad: den nya riksdagen samlas för upprop och väljer talman den 28 september. Tidigast dagen därpå kan talmannen föreslå en statsministerkandidat. Grundlagen ger fyra försök – misslyckas alla blir det extraval. Med 176 mot 173 kan processen ta veckor eller mer.",
        ],
      },
      {
        h2: "Vad fastställandet betyder – och inte betyder – för din elkostnad",
        body: [
          "I sak ändrar det fastställda resultatet ingenting för dig som villaägare i dag. Grönt avdrag ligger kvar på 14,55 procent för solceller och 48,5 procent för batteri och laddbox, Villaeffekten är sökbar hos länsstyrelsen, och effektavgifternas regelverk är i det limbo vi beskrev i förra artikeln – Ei:s förslag på ny modell kommer först våren 2027.",
          "Det enda fastställandet gör är att starta klockan: nu kan talmansprocessen börja på riktigt, och först när en regering är på plats kan en budget läggas som eventuellt rör dina stöd. Ju längre regeringsbildningen drar ut på tiden, desto längre gäller dagens regler.",
        ],
        bullets: [
          "Fastställt resultat: 176–173, alla 349 mandat fördelade.",
          "Talmansval: 28 september. Statsministerförslag: tidigast 29 september.",
          "Dina stöd: oförändrade tills en ny riksdagsmajoritet beslutar annat i budget.",
          "Nästa konkreta datum att bevaka: talmansvalet – vi rapporterar när det påverkar din kalkyl.",
        ],
      },
      {
        h2: "Vad betyder det för dig?",
        body: [
          "Samma raka besked som tidigare i serien: räkna på dagens regler, för det är de enda som finns. Batterikalkylen – 48,5 procents avdrag, stödtjänster, effektvakt – påverkas inte av vem som blir statsminister. För solceller finns nu ett datum att hålla ögonen på i stället för ett diffust \"efter valet\": den 28 september börjar processen som så småningom ger en regering och en budget.",
          "Vi följer talmansrundorna ur ett enda perspektiv: vad de betyder för din elkostnad. När något beslutas som rör avdrag, stöd eller elpriser uppdaterar vi här och i kalkylatorn.",
        ],
      },
    ],
    faq: [
      {
        q: "Vem vann valet, egentligen?",
        a: "Det fastställda resultatet ger S, MP, V och C tillsammans 176 mandat mot Tidöpartiernas 173. Men att 'vinna' i praktiken betyder att kunna bilda regering, och det avgörs i riksdagen med start vid talmansvalet den 28 september.",
      },
      {
        q: "Kan resultatet ändras nu?",
        a: "Resultatet är fastställt av Valmyndighetens styrelse. Det kan överklagas till Valprövningsnämnden, men att ett fastställt riksdagsresultat rivs upp är mycket ovanligt. Mandatfördelningen 176–173 är den riksdagen samlas med den 28 september.",
      },
      {
        q: "När vet vi vilka som styr Sverige?",
        a: "Tidigast efter talmansvalet den 28 september och den statsministeromröstning som följer. Talmannen har fyra försök att få en kandidat vald; misslyckas alla blir det extraval. Med 176 mot 173 kan förhandlingarna ta veckor eller mer – dina stöd och avdrag gäller oförändrat under tiden.",
      },
    ],
  },

  "effektavgifter-2026-stoppat-krav-ny-modell-batteri": {
    tldr: [
      "Regeringen stoppade i mars kravet på att alla elnätsbolag ska införa effekttariffer – motiveringen var att avgifterna slog hårt mot vanliga hushåll och var svåra att förstå. Energimarknadsinspektionen fick i uppdrag att upphäva föreskrifterna senast den 30 juni 2026.",
      "Frågan är inte död: Ei ska senast den 12 april 2027 föreslå en ny modell som gör effektavgifterna mer enhetliga och begripliga – ett förslag som landar på nästa regerings bord, vilken det nu blir efter det rysarjämna valet.",
      "Nätbolag som redan infört effektavgifter får fortsätta med dem. Har du en sådan tariff sätter din dyraste timme avgiften – och ett hembatteri som kapar effekttoppar är det mest direkta skyddet, oavsett vad politiken landar i.",
    ],
    sections: [
      {
        h2: "Uppdatering 3 oktober: Ellevio har tagit bort sin effektavgift",
        body: [
          "Artikeln är kompletterad med en uppgift som saknades när den publicerades. Ellevio – med omkring 440 000 villa- och småföretagskunder, många av dem i Stockholmsområdet – tog bort sin effektavgift den 1 juni 2026 och återgick till en tvådelad modell: en fast avgift efter säkringsstorlek och en rörlig överföringsavgift. Ändringen gäller villa, radhus, fritidshus och företag med säkring upp till 63 ampere. Ellevio motiverade bytet med att kravet på effektavgifter tagits bort och att ett nytt regelverk ska tas fram.",
          "Bilden är alltså splittrad: nätbolag som redan infört effektavgifter får behålla dem, men det största nätbolaget i Stockholmsområdet har valt bort sin. Vilket nätbolag du har avgör vad som gäller för just dig.",
        ],
      },
      {
        h2: "Vad är en effektavgift?",
        body: [
          "En effektavgift är en del av elnätsavgiften som baseras på din högsta effekt – hur många kilowatt du tar ut som mest under en timme – i stället för bara hur många kilowattimmar du använder totalt. Tanken är att styra bort förbrukningstoppar som annars tvingar fram dyra nätinvesteringar.",
          "För en villa uppstår topparna när mycket händer samtidigt: värmepumpen arbetar, elbilen laddar och middagen lagas. En enda sådan timme kan sätta månadens avgift, även om resten av månaden är snål.",
        ],
      },
      {
        h2: "Kravet som kom, stoppades – och ska göras om",
        body: [
          "Energimarknadsinspektionen hade tidigare beslutat att alla elnätsbolag skulle införa någon form av effekttariff. Men i mars i år stoppade regeringen kravet: modellerna bedömdes vara svåra för kunderna att förstå och agera på, och energi- och näringsminister Ebba Busch pekade på att avgifterna slog hårt mot vanliga hushåll. Ei fick i uppdrag att upphäva föreskrifterna senast den 30 juni 2026.",
          "Samtidigt fick Ei ett andra uppdrag: att ta fram en ny modell för effektavgifter som ska vara transparent, proportionerlig och likartad i hela landet. Det ska redovisas senast den 12 april 2027 – och hamnar därmed på bordet hos den regering som så småningom tillträder efter det rysarjämna valet. Regeringsfrågan är i skrivande stund öppen; talman väljs först den 28 september.",
        ],
      },
      {
        h2: "Det viktiga finstilta: bolag som redan infört får fortsätta",
        body: [
          "Stoppet betyder inte att effektavgifterna försvinner. Nätbolag som redan har infört dem får behålla dem – det är tvånget som är borta, inte tillåtelsen. Bransch- och fastighetsmedier har samtidigt rapporterat om oro för hur tarifferna slår när fler bolag inför dem på eget initiativ.",
          "Din nätfaktura styrs alltså i praktiken av ditt nätbolags beslut, inte av riksdagens tidtabell. Kolla ditt nätbolags tariffblad eller fakturans rader: står det en avgift per kilowatt, ofta kopplad till månadens högsta timuttag eller ett snitt av de högsta topparna, har du en effekttariff.",
        ],
        bullets: [
          "Krav på effekttariff i alla nät: stoppat i mars 2026.",
          "Befintliga effekttariffer: får fortsätta att gälla.",
          "Ellevio: effektavgiften borttagen sedan 1 juni 2026 – fast avgift efter säkringsstorlek plus överföringsavgift.",
          "Ny modell för mer enhetliga effektavgifter: Ei:s förslag redovisas senast 12 april 2027.",
          "Vem som beslutar om din tariff i dag: ditt nätbolag.",
        ],
      },
      {
        h2: "Batteriet som effektvakt",
        body: [
          "Mot effektavgifter finns ett verktyg som fungerar oavsett hur regelverket landar: ett hembatteri med effektvakt, ofta kallat peak shaving. Batteriet konfigureras med en maxgräns för uttag från nätet, till exempel 8 kilowatt. Behöver huset en kväll 15 kilowatt levererar batteriet mellanskillnaden – och din topp mot nätet stannar på gränsen du satt.",
          "Det är samma batteri som redan gör nytta i resten av kalkylen: högre självförbrukning av solel, arbitrage mot spotpriset och intäkter från stödtjänster. Effektavgifterna lägger ett fjärde ben under investeringen – och det benet påverkas inte av regeringsbildningen.",
        ],
      },
      {
        h2: "Vad betyder det för dig?",
        body: [
          "Har du redan effekttariff: jämna ut dina toppar. Ladda elbilen på natten, låt inte värmepump och laddning toppa samtidigt, och har du batteri – aktivera effektvakten i ditt energisystem.",
          "Funderar du på batteri: räkna med effektavgifterna som en osäker post. Har du Ellevio som nätbolag finns i dag ingen effektavgift att kapa – där bär självförbrukning, spotprisstyrning och stödtjänster batterikalkylen. Blir Ei:s nya modell verklighet ska effektavgifterna bli mer enhetliga över landet; tills dess avgör ditt nätbolag. Grönt avdrag på 48,5 procent för batteri gäller oförändrat, som vi gått igenom tidigare i serien.",
          "Vi följer både Ei:s arbete med den nya modellen och regeringsbildningen, och uppdaterar här när något ändras som påverkar din kalkyl.",
        ],
      },
    ],
    faq: [
      {
        q: "Är effekttariffer avskaffade nu?",
        a: "Nej, men det beror på ditt nätbolag. Kravet på att alla nätbolag skulle införa dem stoppades i mars 2026 och föreskrifterna upphävdes. Bolag som redan infört effektavgifter får fortsätta, medan till exempel Ellevio tog bort sin effektavgift den 1 juni 2026. Energimarknadsinspektionen tar dessutom fram en ny modell som ska göra effektavgifterna mer enhetliga och begripliga, och redovisar den senast den 12 april 2027, så frågan kommer tillbaka – i vilken form avgörs av nästa regering och riksdag.",
      },
      {
        q: "Hur vet jag om jag har en effektavgift?",
        a: "Titta på ditt nätbolags tariffblad eller raderna på nätfakturan. En avgift i kronor per kilowatt, ofta baserad på månadens högsta timuttag eller ett snitt av de högsta topparna, är en effektavgift. Nätavgiften följer ditt nätområde och går inte att byta bort som elhandelsavtalet.",
      },
      {
        q: "Hur mycket sänker ett batteri effektavgiften?",
        a: "Det beror på ditt nätbolags tariff och hur höga toppar du har i dag. Mekaniken är enkel: batteriets effektvakt håller nätuttaget under en satt gräns, så avgiften beräknas på gränsen i stället för på din verkliga topp. Vill du ha en siffra för ditt eget hus hjälper vi dig räkna på det vid ett hembesök.",
      },
    ],
  },

  "efter-valet-2026-rysarjamnt-vad-hander-med-elen": {
    tldr: [
      "Preliminärt har det rödgröna blocket 176 mandat mot Tidöpartiernas 173 – men utlandsröster och sena förtidsröster räknas fortfarande, och det slutliga resultatet fastställs av Valmyndigheten först senare i veckan.",
      "Riksdagen samlas och väljer talman den 28 september; tidigast dagen därpå kan en statsministerkandidat föreslås. Tills en ny regering finns på plats gäller dagens regler: 14,55 % grönt avdrag för solceller, 48,5 % för batteri, Villaeffekten sökbar.",
      "Energiforsks analys inför valet: medelpriset på el väntas landa runt 60–70 öre/kWh fram mot 2035 oavsett valutgång – ny elproduktion hinner inte påverka priset den här mandatperioden.",
    ],
    sections: [
      {
        h2: "Rysarjämnt – och inte klart än",
        body: [
          "Valnattens räkning gav det rödgröna blocket 176 mandat mot 173 för Tidöpartierna – SVT:s rubrik löd \"rysarjämnt\". Men resultatet är preliminärt: utlandsröster och sent inkomna förtidsröster räknas fortfarande, den preliminära räkningen väntas klar under onsdagen, och med så små marginaler kan enskilda mandat flytta sig innan Valmyndigheten fastställer det slutliga resultatet.",
          "Vi skriver därför \"preliminärt\" genomgående i den här artikeln – och uppdaterar den när resultatet är fastställt. Datumet ovanför rubriken visar alltid när texten senast ändrades.",
        ],
      },
      {
        h2: "Tidsplanen: talman den 28 september, regering tidigast därefter",
        body: [
          "Den nya riksdagen samlas för upprop och väljer talman den 28 september. Först därefter – tidigast den 29 september – kan talmannen föreslå en statsministerkandidat, och talmannen Andreas Norlén har redan flaggat för att regeringsbildningen ser ut att bli komplicerad.",
          "Grundlagen ger talmannen fyra försök att få en statsminister vald; misslyckas alla fyra blir det extraval. Med 176 mot 173 och två block som båda saknar egen enkel väg till majoritet kan processen ta veckor, i värsta fall månader. Under tiden styr den sittande regeringen, och några beslut om nya stöd eller avdrag fattas inte i det läget.",
        ],
      },
      {
        h2: "Dina avdrag och stöd: oförändrade – och trögrörliga",
        body: [
          "Ingenting i valresultatet ändrar reglerna du räknar på i dag: grönt avdrag ligger kvar på 14,55 procent för solceller och 48,5 procent för batteri och laddbox med tak på 50 000 kronor per person och år, 60-öringen är fortsatt borttagen, och Villaeffekten – 30 procent av materialkostnaden, max 60 000 kronor, för energieffektivisering i äldre småhus – är sökbar hos länsstyrelsen sedan den 1 september.",
          "Ändringar kräver en regering som lägger en budgetproposition och en riksdagsmajoritet som röstar igenom den. I praktiken betyder det tidigast budgeten för 2027 – och drar regeringsbildningen ut på tiden skjuts även den tidtabellen.",
        ],
        bullets: [
          "Solceller: 14,55 % grönt avdrag – oförändrat.",
          "Batteri och laddbox: 48,5 % grönt avdrag – oförändrat.",
          "Villaeffekten: 30 % av materialkostnaden, max 60 000 kr – sökbar nu, opåverkad av valet.",
          "Eventuella ändringar: tidigast i budgeten för 2027, senare vid utdragen regeringsbildning.",
        ],
      },
      {
        h2: "Elpriset bryr sig inte om talmansrundor",
        body: [
          "Energiforsk analyserade före valet vad de olika politiska vägvalen betyder för elpriset. Slutsatsen: medelpriset väntas hamna runt 60–70 öre per kilowattimme fram mot 2035 – att jämföra med 43 öre 2024 och 64 öre 2023 – och nya kärnkraftsreaktorer byggs inte på en mandatperiod, så valutgången påverkar inte elpriset de närmaste åren.",
          "Skillnaderna ligger längre fram: en högerledd regering ökar sannolikheten för mer kärnkraft under 2030- och 2040-talen, medan en S-ledd regering enligt analysen sannolikt ger mer vindkraft, större statlig styrning av elsystemet och en osäkrare finansiering för de planerade reaktorprojekten. Vinterns elpriser avgörs dock av det system som redan finns – väder, bränslepriser och överföringskapacitet.",
        ],
      },
      {
        h2: "Vad betyder det för dig som funderar på solceller eller batteri?",
        body: [
          "Det ovissa regeringsläget är i praktiken ett argument för att räkna på dagens regler i stället för att vänta på besked som kan dröja månader. För batteri ändrar valresultatet ingenting: avdraget på 48,5 procent ligger fast och stödtjänstintäkterna styrs av elsystemets behov, inte av riksdagen.",
          "För solceller är avvägningen densamma som före valet – en möjlig framtida stödhöjning mot förlorad produktion under vinterns dyra elmånader – men med en ny osäkerhet: ingen vet när en regering som kan ändra något ens är på plats. Villaeffekten kan du däremot söka redan nu, oavsett hur talmansrundorna slutar.",
          "Vi bevakar regeringsbildningen ur ett enda perspektiv: vad den betyder för din elkostnad. När något faktiskt beslutas uppdaterar vi här och i kalkylatorn.",
        ],
      },
    ],
    faq: [
      {
        q: "Vem vann valet 2026?",
        a: "Det är inte avgjort i praktisk mening. Preliminärt har de rödgröna 176 mandat mot 173 för Tidöpartierna, men slutresultatet fastställs först när utlandsröster och sena förtidsröster räknats. Regeringsfrågan avgörs sedan i riksdagen – talman väljs den 28 september och ett statsministerförslag kan komma tidigast dagen därpå.",
      },
      {
        q: "Påverkar valresultatet grönt avdrag eller Villaeffekten nu?",
        a: "Nej. 14,55 procent för solceller, 48,5 procent för batteri och laddbox samt Villaeffektens 30 procent gäller oförändrat tills en ny riksdagsmajoritet beslutar annat i en budget – i praktiken tidigast för 2027, och senare om regeringsbildningen drar ut på tiden.",
      },
      {
        q: "Ska jag vänta med solceller eller batteri tills det finns en regering?",
        a: "För batteri finns inget i valresultatet som ändrar kalkylen – där finns inget skäl att vänta. För solceller är avvägningen densamma som före valet: en möjlig framtida stödhöjning mot förlorad produktion under vinterns dyra månader. Skillnaden nu är att ingen vet när en ny regering är på plats, så att räkna på dagens regler är det enda hederliga.",
      },
    ],
  },

  "valet-2026-solceller-elpriser-en-vecka-kvar": {
    tldr: [
      "Grönt avdrag är i dag 14,55 % för solceller och 48,5 % för batteri och laddbox. Striden i valrörelsen gäller solstödet – batteriavdraget ifrågasätts inte i de partijämförelser som publicerats.",
      "60-öringen, skattereduktionen för såld överskottsel, försvann den 1 januari 2026 och har blivit valfråga. Sedan den 1 september går det samtidigt att söka nya Villaeffekten: 30 % av materialkostnaden, max 60 000 kr, för energieffektivisering i äldre småhus.",
      "Villaägarnas prognos pekar på cirka 3 100 kr i månaden i elkostnad för en Stockholmsvilla i vinter. Ny elproduktion – kärnkraft eller förnybart – tar år att bygga oavsett valutgång.",
    ],
    sections: [
      {
        h2: "Det här gäller just nu – oavsett hur valet går",
        body: [
          "Grönt avdrag ligger 2026 på 14,55 procent av totalkostnaden för solceller och 48,5 procent för batteri och laddbox, med ett tak på 50 000 kronor per person och år. Soldelen sänktes den 1 juli 2025, och den så kallade 60-öringen – skattereduktionen på 60 öre per kilowattimme för överskottsel du säljer till nätet – försvann helt vid årsskiftet.",
          "Sedan den 1 september går det också att söka det uppdaterade bidraget för energieffektivisering i småhus, ofta kallat Villaeffekten. Det ger 30 procent av materialkostnaden, som mest 60 000 kronor per hus, för åtgärder som isolering, nya fönster och värmepump. Bidraget gäller en- och tvåfamiljshus med värdeår före 1990 som inte är anslutna till fjärrvärme, och söks hos länsstyrelsen via Boverkets e-tjänst.",
        ],
        bullets: [
          "Solceller: 14,55 % grönt avdrag på totalkostnaden.",
          "Batteri och laddbox: 48,5 % grönt avdrag – oförändrat.",
          "60-öringen för såld överskottsel: borttagen sedan 1 januari 2026.",
          "Villaeffekten: 30 % av materialkostnaden, max 60 000 kr, sökbar sedan 1 september.",
        ],
      },
      {
        h2: "Solstödet har blivit valfråga",
        body: [
          "Sänkningen av solavdraget och slopandet av 60-öringen har lyft småskalig solel in i valrörelsen. I de partijämförelser som publicerats inför valet vill flera partier stärka stödet för solceller, batterier och energieffektivisering, medan andra vill behålla dagens nivåer. Exakt vilka partier som lovar vad skiljer sig dock åt mellan sammanställningarna, och skarpa, beslutade förslag saknas – därför pekar vi hellre på jämförelserna i källistan än återger enskilda sifferlöften som fakta.",
          "Det viktiga att komma ihåg är att vallöften inte är beslut. Ändringar av grönt avdrag avgörs i en budgetproposition och gäller i praktiken tidigast från 2027. Fram till dess är det dagens nivåer som styr din kalkyl.",
        ],
      },
      {
        h2: "Kärnkraft mot förnybart – linjerna inför valdagen",
        body: [
          "Moderaterna, Kristdemokraterna, Liberalerna och Sverigedemokraterna pekar ut ny kärnkraft som huvudspår för att möta det växande elbehovet, och Socialdemokraterna accepterar numera både fortsatt drift och ny kärnkraft på befintliga kärnkraftsorter. Miljöpartiet avvisar ny kärnkraft av kostnads- och tidsskäl och vill i stället skynda på sol, vind och lagring. Centerpartiet driver teknikneutralitet och kortare tillståndsprocesser.",
          "För dig som villaägare är tidsperspektivet det centrala: ny elproduktion tar i storleksordningen fem till femton år att få på plats, oavsett kraftslag. Vinterns elpriser avgörs av det som redan är byggt – och av vad du själv gör med ditt eget tak och din egen förbrukning.",
        ],
      },
      {
        h2: "Vinterns elräkning: runt 3 100 kronor i månaden för en Stockholmsvilla",
        body: [
          "Villaägarnas genomgång av elpriserna 2026 pekar mot en dyr vinter. Marknadens prognos är att en genomsnittlig villa i Stockholm eller Göteborg betalar cirka 3 100 kronor per vintermånad för elen, en villa i Malmö runt 3 700 kronor och en villa i Luleå eller Sundsvall omkring 2 100 kronor.",
          "Elpriserna har också blivit stridsfråga i valrörelsens slutspurt: Socialdemokraterna kräver att regeringen agerar för att frikoppla de svenska elpriserna från de europeiska gaspriserna. Oavsett vilken väg nästa riksdag väljer tar strukturella åtgärder år att ge effekt – på kort sikt är egen produktion, lagring och lägre förbrukning det som flyttar din faktiska räkning.",
        ],
      },
      {
        h2: "Vad betyder det för dig som funderar på solceller eller batteri?",
        body: [
          "Batterikalkylen påverkas inte av valutgången på kort sikt. Avdraget på 48,5 procent ligger fast, valrörelsens strid handlar om solstödet, och intäkterna från stödtjänster som FCR-D sätts av elsystemets behov – inte av riksdagen.",
          "För solceller är läget mer öppet. Stärks stödet efter valet blir kalkylen bättre för den som väntat – men avdraget räknas när du betalar, så den som väntar avstår samtidigt produktion under årets dyraste elmånader och riskerar att inget ändras alls. Räkna på båda scenarierna i kalkylatorn i stället för att gissa.",
          "Vår hållning är partipolitiskt neutral: vi säljer inte en åsikt om energisystemet, vi hjälper dig räkna hem ditt eget. När spelreglerna ändras uppdaterar vi siffrorna här och i kalkylatorn.",
        ],
      },
    ],
    faq: [
      {
        q: "Påverkar valresultatet grönt avdrag för mina solceller?",
        a: "Inte automatiskt. Dagens nivåer – 14,55 procent för solceller och 48,5 procent för batteri och laddbox – gäller tills riksdagen beslutar något annat, i praktiken tidigast i budgeten för 2027. Flera partier vill stärka solstödet och andra behålla dagens nivåer, men inga skarpa förslag är beslutade.",
      },
      {
        q: "Ska jag vänta med att installera tills efter valet?",
        a: "Det beror på vad du väger tyngst. Väntar du och stödet höjs vinner du på det – men du avstår samtidigt produktion under vinterhalvårets höga elpriser, och det är inte säkert att något ändras. För batteri finns inget i valrörelsen som talar för en förändring av avdraget, så där finns inget valskäl att vänta.",
      },
      {
        q: "Vad var 60-öringen och kan den komma tillbaka?",
        a: "60-öringen var en skattereduktion på 60 öre per kilowattimme för överskottsel du sålde till nätet – ungefär 1 500–3 000 kronor om året för en typisk villaanläggning. Den togs bort den 1 januari 2026. En ny riksdagsmajoritet kan återinföra den, men det kräver ett budgetbeslut, så räkna inte med den i din kalkyl i dag.",
      },
    ],
  },
};

export function getNewsContent(slug: string): NewsContent | undefined {
  return CONTENT[slug];
}
