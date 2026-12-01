# Regler för den här kodbasen

## Bilder: bara eget material (upphovsrätt)

Efter ett ersättningskrav från en bildbyrå (november 2026) gäller utan undantag:

- Använd **bara** egna foton, egen grafik (byggd av siffror i innehållet) eller
  egna genererade bilder utan verkliga personer. Logotyper och varumärken får
  bara synas på produkter vi själva säljer (t.ex. Zaptec Go 2, Fox ESS).
- Hämta **aldrig** bilder från nyhetsbyråer (TT, Getty m.fl.), tidningar,
  TV-skärmdumpar, bildsök, bildbanker, pressrum/mediebanker (riksdagen,
  myndigheter, energibolag) eller Wikimedia/Creative Commons. Pressbilders
  villkor gäller redaktionellt bruk, inte ett företags webbplats.
- Nyhetsbilder ligger i `public/news/` och ska ha credit som börjar med
  `Grafik: Optimera Energi` eller `Foto: Optimera Energi`. Finns ingen egen
  bild: gör en grafik av artikelns siffror i samma stil som de befintliga.
- Kör `npm run check:news` före publicering. Bygget stoppar nyhetsbilder som
  bryter mot regeln (`newsImageIssues` i `src/lib/news.ts`).

## Genererade bilder ska se verkliga ut

- Lägg alltid in små skavanker: lite mossa, löv, damm, ojämn gräsmatta, en
  kvarglömd slang. En för polerad och perfekt bild ser AI-genererad ut.
- Solpaneler: lika stora moduler i ETT sammanhängande block. Rader ovanför
  varandra ska sitta ihop utan glapp (inget vindfång mellan panelgrupper).
- Laddbox ska vara en Zaptec Go 2 med märket synligt, batteri en Fox ESS.
  En laddbox eller ett batteri utan märke ser påhittat ut.
- Nyhetsbilder: färgstarkt foto av ämnet med nyckeltalen i rutor ovanpå,
  credit "Grafik: Optimera Energi (genererad bild) · Källa: …".
