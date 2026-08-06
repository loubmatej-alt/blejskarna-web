# Blejskárna Štatl – nový web

Moderní poptávkový web ruční automyčky v Next.js App Routeru, TypeScriptu a Tailwind CSS. Obsah, ceny, kontakty, logo a fotografie pocházejí z veřejného webu [blejskarna.cz](https://blejskarna.cz/).

## Instalace a spuštění

```bash
npm install
cp .env.example .env.local
npm run dev
```

Web poběží na `http://localhost:3000`. Produkční kontrola: `npm run lint`, `npm run typecheck` a `npm run build`.

## E-mail poptávky

V `.env.local` nastavte:

```env
INQUIRY_RECIPIENT_EMAIL=blejskarnastatl@gmail.com
EMAIL_FROM=Blejskárna <poptavky@overena-domena.cz>
RESEND_API_KEY=re_...
NEXT_PUBLIC_SITE_URL=https://blejskarna.cz
```

Odeslání zpracovává serverová route `app/api/poptavka/route.ts`. Klíč Resend není dostupný v prohlížeči. V developmentu bez klíče proběhne anonymizovaný test; v produkci se správně zobrazí technická chyba, nikoli falešný úspěch.

## Úprava obsahu

- kontakty: `content/contact.ts`
- otevírací doba: `content/opening-hours.ts`
- služby a časová okna formuláře: `content/services.ts`
- ceny a příplatky: `content/pricing.ts`
- realizace a páry před/po: `content/projects.ts`
- základní texty a adresa webu: `content/site.ts`
- FAQ: `content/faq.ts`

Fotografie jsou v `public/photos`. Při výměně zachovejte cestu uvedenou v `content/projects.ts`, nebo ji změňte v datech. `next/image` automaticky připraví responzivní moderní formáty.

### Přidání realizace před/po

Do `beforeAfterProjects` v `content/projects.ts` přidejte objekt s `beforeSrc`, `afterSrc`, `beforeAlt`, `afterAlt` a volitelným titulkem. Použijte jen skutečný pár pořízený ze stejného úhlu; komponenta podporuje myš, dotyk i klávesy.

## Nasazení na Vercel

Importujte repozitář do Vercelu, nastavte tři e-mailové proměnné a `NEXT_PUBLIC_SITE_URL`, poté spusťte standardní Next.js build. Odesílatel `EMAIL_FROM` musí patřit k doméně ověřené v Resend.

## Známé TODO

- doplnit skutečné páry fotografií před/po ze stejného úhlu;
- doplnit doložená data k realizacím (typ vozu, konkrétní práce a výsledek);
- doplnit pouze skutečné a ověřené Google recenze;
- před publikací právně zkontrolovat zásady ochrany osobních údajů a doplnit dobu uchování a úplné poučení;
- nastavit produkční Resend klíč, ověřeného odesílatele a příjemce.
