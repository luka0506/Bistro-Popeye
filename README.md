# Bistro Popeye — PWA

Početna verzija mobilne web-aplikacije Bistro Popeye, izrađena u Reactu i Viteu kao instalabilna PWA. Sučelje je na hrvatskom, prilagođeno mobitelima i uključuje početnu stranicu, jelovnik s filtriranjem kategorija, informacije o bistrou, kontakt/lokaciju te PWA instalaciju i osnovnu podršku za rad bez mreže.

## Lokalno pokretanje

Potreban je Node.js 20 ili noviji.

```bash
npm install
npm run dev
```

Za provjeru produkcijske verzije:

```bash
npm run build
npm run preview
```

## Objavljivanje na Cloudflare Pages

1. U Cloudflare Dashboardu otvori **Workers & Pages → Create → Pages → Connect to Git**.
2. Odaberi `luka0506/Bistro-Popeye` i granu `main`.
3. Postavi **Build command** na `npm run build` i **Build output directory** na `dist`.
4. Pokreni prvo objavljivanje. Cloudflare će dodijeliti adresu oblika `https://<ime-projekta>.pages.dev`.

Svaki novi commit na `main` nakon povezivanja automatski će pokrenuti novo objavljivanje. HTTPS je potreban za PWA instalaciju.

## Napomena za sadržaj

Adresa, telefon, radno vrijeme, jelovnik i cijene zasad su ogledni ili označeni za dopunu. Prije javne objave zamijenite ih provjerenim podacima restorana. Fotografije se trenutačno učitavaju s Unsplasha, a web-fontovi s Google Fontsa; zato izgled i fotografije ovise o internetskoj vezi.
