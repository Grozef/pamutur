# par_mutuel_urbain

Client Vue 3 d'une API de paris hippiques simules. L'interface consomme un backend expose
sous `/api/pmu` et sert a construire, suivre et resoudre des paris sans argent reel.

## Fonctionnalites

- **Value bets** (`composables/useValueBets.js`) : paris a valeur pour une course, bankroll parametrable
- **Combinaisons** (`ManualCombinations.vue`, `CombinaisonModal.vue`, `useCombinations.js`)
- **Mises de Kelly** (`ManualKellyBets.vue`)
- **Paris quotidiens** (`useDailyBets.js`, `Top5Daily.vue`)
- **Courses et chevaux** (`PMURaces.vue`, `TopHorses.vue`, `usePMU.js`)
- **Suivi** (`StoreBets.vue`, `StoredBetsViewer.vue`, `BettingReport.vue`)
- **Authentification** (`LoginModal.vue`, `stores/auth.js`)

## API consommee

`src/services/pmuApi.js` appelle, sous le prefixe `/api/pmu` :
`/betting/value-bets`, `/betting/combinations`, `/betting/kelly-bets`,
`/betting/manual-bets`, `/betting/manual-bets-summary`, `/betting/manual-combinations`,
`/betting/daily-bets`, `/betting/race-results`, `/betting/fetch-results`,
`/betting/process-predictions`, `/betting/generate-report`, `/betting/clear`,
`/races/resolve-id`.

Le backend n'est pas dans ce depot.

## Stack

Vue 3 (Composition API), Pinia, Vite. Tests unitaires Vitest, tests end-to-end Cypress,
ESLint et Prettier. `proxy-server.js` sert de proxy de developpement vers l'API.

## Lancer

```sh
npm install
npm run dev
```

| Commande | Effet |
|---|---|
| `npm run build` | Bundle de production |
| `npm run test:unit` | Vitest |
| `npm run test:e2e` | Cypress sur le build de preview |
| `npm run test:e2e:dev` | Cypress en mode interactif |
| `npm run lint` | ESLint avec correction |
