# BacaroTech Game — Roadmap

Videogioco web stile Pokémon Game Boy che racconta la storia della community tech **BacaroTech** (co-fondata nel 2023, oggi 12-13 persone).

## Stack tecnico

- **SvelteKit** (Svelte 5 con runes) + **TypeScript**
- **Threlte v8** per Three.js dichiarativo
- **Howler** per l'audio (da aggiungere in fase polish)
- **Chrome Built-in AI** (`LanguageModel` / Prompt API) con fallback contenuti pre-generati
- **Tiled** per editing mappe 2D
- **Vercel** per deploy + CI/CD attivi dal day 1
- **PWA** come traguardo finale

## Tono

Affettuoso, ironico, celebrativo. Easter egg "Sfogatoio DonQ" come stanza nascosta opzionale, con cornice donchisciottesca esplicita.

## Deadline

| Data | Obiettivo |
|---|---|
| **14 maggio 2026** | Proposta talk per DevFest Vicenza (AI built-in + Svelte + Three.js) |
| **6 giugno 2026** | Release sorpresa al gruppo BacaroTech durante il DevFest Vicenza |

---

## M0 — Narrative Bible (lean, in parallelo)

Documento da tenere nel Project Claude, non nel codice. Cinque elenchi rapidi, niente prosa.

- [ ] Momenti veri di BacaroTech in ordine cronologico (titoli)
- [ ] Persone reali → personaggi (nome reale, nickname in-game, frase che li definisce)
- [ ] Luoghi reali → location di gioco (ufficio Venezia, bar, DevFest Vicenza, DevFest Vienna)
- [ ] 3-4 archetipi DonQ-mulini con frase tossica caratteristica
- [ ] Tono complessivo (mix di affettuoso/ironico/nostalgico/celebrativo)

---

## M1 — Prototipo verticale per il talk (entro 14 maggio)

**Tesi del talk:** "Chrome Built-in AI + Svelte + Three.js — ecco cosa puoi farci."

**Demo minima:** personaggio si muove in scena 3D, incontra NPC, dialogo con risposta generata da `window.ai`.

### Setup
- [x] Repo `git@github.com:jollymick90/btechgame.git`
- [x] Aggiornamento Node a 22.13+ via nvm
- [x] `npx sv create .` (SvelteKit minimal, TS, prettier+eslint+vitest, pnpm)
- [x] `pnpm add -D @threlte/core @threlte/extras three @types/three`

### Struttura cartelle
- [x] `src/lib/game/{scenes,components,stores}`
- [x] `src/lib/ai/`
- [x] `src/lib/ui/`
- [x] `src/routes/prototype/`

### File del prototipo
- [ ] `src/lib/ai/chrome-ai.ts` — wrapper `LanguageModel` con feature detection (unsupported / downloadable / downloading / available)
- [ ] `src/lib/game/stores/dialog.svelte.ts` — store dialoghi con runes Svelte 5
- [ ] `src/lib/ui/DialogBox.svelte` — box testo stile Pokémon
- [ ] `src/lib/game/components/Player.svelte` — cubo blu con WASD via `useTask`
- [ ] `src/lib/game/components/NPC.svelte` — NPC con detection vicinanza + tasto E per dialogo AI
- [ ] `src/lib/game/scenes/PrototypeScene.svelte` — scena 3D (camera, luci, pavimento, player, 2 NPC)
- [ ] `src/routes/prototype/+page.svelte` — pagina che monta `Canvas` + `DialogBox` + HUD stato AI
- [ ] `src/routes/+page.svelte` — landing minima con link al prototipo

### Verifica locale
- [ ] `pnpm dev` su `http://localhost:5173/prototype`
- [ ] WASD muove il cubo blu
- [ ] Avvicinandosi a un NPC: cambia colore + indicatore sopra la testa
- [ ] Tasto **E** apre dialogo (AI vera su Chrome 138+ con flag, fallback altrimenti)
- [ ] Test su Chrome con `chrome://flags` → `optimization-guide-on-device-model` + `prompt-api-for-gemini-nano`

### Deploy Vercel (CI dal day 1)
- [ ] `pnpm add -D @sveltejs/adapter-vercel`
- [ ] Aggiornare `svelte.config.js` per usare adapter Vercel
- [ ] Import repo su vercel.com → primo deploy
- [ ] Link pubblico funzionante

### Proposta talk (target 14 maggio)
- [ ] Titolo
- [ ] Abstract 150-200 parole
- [ ] 3-5 takeaway tecnici
- [ ] Link al repo pubblico + demo deployata

---

## M2 — Mondo BacaroTech 2D (~10 giorni)

L'ufficio veneziano dove tutto è iniziato. Modello: overworld Pokémon (esplorazione + incontri + ricordi), niente battaglie.

- [ ] Mappa Tiled dell'ufficio Venezia (esportata in JSON)
- [ ] Loader Tiled JSON in componente Svelte
- [ ] Sistema di collisioni leggendo livelli/oggetti dalla mappa Tiled
- [ ] Player 2D top-down montato dentro componente Svelte (canvas 2D dentro Threlte per non dover rifattorizzare al passaggio 3D)
- [ ] State management scene + dialoghi via Svelte stores
- [ ] 4-5 NPC = co-fondatori e primi membri della community
- [ ] Dialoghi che raccontano i momenti chiave 2023-2024
- [ ] Easter egg **Sfogatoio DonQ** dietro un quadro: stanza nascosta, sbloccabile, ~3 min di gameplay
  - [ ] 4 frasi tossiche pre-scritte (le tue, calibrate sul tono — più efficaci dell'AI)
  - [ ] Cartello "Il Cavaliere si batte contro i Mulini a Vento — ogni riferimento a persone reali è frutto della letteratura del XVII secolo"
  - [ ] (Opzionale) Variazioni AI via `window.ai` se disponibile

---

## M3 — Almeno una "uscita" 3D (~7-8 giorni)

Il viaggio verso un DevFest. Riusa il runner 3D del prototipo talk dandogli senso narrativo (es. "il viaggio in treno verso Vienna/Vicenza").

- [ ] **3a — State machine delle scene** (gestione transizione 2D ↔ 3D senza freeze)
- [ ] **3b — Transizione visiva con preload** (caricare asset 3D mentre sei ancora in 2D)
- [ ] Cleanup risorse 2D (`cancelAnimationFrame`, dispose Three.js)
- [ ] Loop Three.js attivo con render via Threlte
- [ ] Scena del viaggio (treno + scorrimento ambiente)
- [ ] Eventuale dialogo durante il viaggio

---

## M4 — Polish, audio, deploy PWA, finale (~5-6 giorni)

- [ ] Howler integrato per audio leggero (ambient + SFX dialoghi)
- [ ] PWA manifest + service worker
- [ ] Test PWA installabile da mobile (golden path: amici/community giocano dal telefono)
- [ ] Finale meta-narrativo: scena conclusiva che porta esattamente al **DevFest Vicenza 6 giugno** ("domani esplodiamo come gruppo")
- [ ] QA cross-browser (Chrome, Safari mobile, Firefox)
- [ ] Release definitiva su URL pubblico
- [ ] Reveal al gruppo BacaroTech durante il DevFest

---

## Decisioni architetturali

- **SvelteKit + Threlte fin dal 2D:** evita il refactor al passaggio 3D, basta swappare il componente di scena.
- **Canvas 2D dentro componente Svelte:** stati gestiti con store, non logica imperativa esterna.
- **AI a due livelli:** contenuti pre-generati come base, `window.ai` come enhancement opzionale (gira ovunque, satira curata).
- **CI/CD Vercel dal day 1:** ogni deliverable subito condivisibile, niente sorprese di build a fine progetto.
- **Tiled per le mappe:** non reinventare un map editor.

## Riferimenti utili

- Prompt API Chrome: https://developer.chrome.com/docs/ai/prompt-api
- Threlte: https://threlte.xyz
- Stato Prompt API a maggio 2026: origin trial, Chrome 138+ desktop, dietro flag `optimization-guide-on-device-model` + `prompt-api-for-gemini-nano`, verifica modello su `chrome://on-device-internals`
