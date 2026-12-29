# opus-aachen.de – Privatpraxis Dr. Elke und Dr. Michael Benning

Statische Astro-Website im OPUS-Design. Kein CMS.

- Stammdaten (Telefon, Sprechzeiten, Buchungslink): `src/data/practice.ts`
- Leistungstexte: `src/data/services.ts`
- Lokal: `npm install && npm run dev`

## Cloudflare
Workers Builds mit diesem Repo verbinden: Worker-Name `opusaachen`, Root `/`, Build `npm run build`, Deploy `npx wrangler deploy`.

## Vor dem Livegang
- Ärztliche und rechtliche Prüfung der Texte (HWG), Impressum, Datenschutzerklärung
- Grift-Weblizenz für zweite Domain und zweiten Inhaber prüfen
- Nutzungsvereinbarung für Name und Logo mit der OPUS Benning GmbH
- Kennzeichnung der Anstellung im Team-Bereich und GOÄ-Abrechnung klären
- Fotos, Sprechzeiten, Buchungslink ergänzen
- `noindex` (BaseLayout), `public/robots.txt` und Entwurfshinweis entfernen
