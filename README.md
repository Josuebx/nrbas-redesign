# NRB – nrbas.no (redesign-konsept)

Astro-prosjekt med forside og to undersider for Norges Rørleggerbedrift AS.

- `/` – forside (Hjem)
- `/apenhetsloven/` – redegjørelse etter åpenhetsloven 2025, med innholdsfortegnelse
- `/intranett/` – inngang for ansatte til SharePoint-intranettet

Merkevare: IBM Plex Serif + IBM Plex Sans (via @fontsource), navy `#1A2171`, burgunder `#8C113C`.
Innhold og bilder er hentet fra dagens nettsted.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # statisk side i dist/
```

Deploy: importer repoet i Vercel (framework preset: Astro), ingen miljøvariabler trengs.

Struktur: `src/data/site.ts` (meny, kontakt, tjenester), `src/components`, `src/pages`, `src/styles/global.css`, `src/scripts/ui.js`.
