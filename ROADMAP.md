# BacaroTech Game — Roadmap

Piccolo videogioco web stile Pokémon Game Boy che racconta, in chiave ironica, la storia della community tech **BacaroTech** (co-fondata nel 2023).

**Perché esiste:** è un side project per divertirsi e **imparare Three.js e lo sviluppo di videogiochi**. Nessuna scadenza esterna: si avanza quando c'è voglia, scegliendo i pezzi che insegnano di più.

## Stack tecnico

- **SvelteKit** (Svelte 5 con runes) + **TypeScript**
- **Threlte v8** per Three.js dichiarativo
- **Howler** per l'audio (da aggiungere in fase polish)
- **Chrome Built-in AI** (`LanguageModel` / Prompt API) con fallback contenuti pre-generati
- **Tiled** per editing mappe 2D
- **Vercel** per il deploy
- **PWA** come traguardo finale

## Tono

Affettuoso, ironico, celebrativo. Easter egg "Sfogatoio DonQ" come stanza nascosta opzionale, con cornice donchisciottesca esplicita.

## Obiettivi di apprendimento

Sono il vero scopo del progetto. Ogni milestone serve a portare a casa uno di questi:

- [ ] Capire la scena 3D di Three.js (camera, luci, mesh, materiali) tramite Threlte
- [ ] Game loop e movimento (`useTask`, input da tastiera, follow camera)
- [ ] State management di gioco con runes Svelte 5 (stanze, transizioni, dialoghi)
- [ ] Caricamento mappe/asset e collisioni
- [ ] Transizioni di scena senza freeze (2D ↔ 3D)
- [ ] Audio e packaging PWA

---

## Stato attuale

- **M1 — Prototipo:** ✅ file del prototipo presenti, adapter Vercel configurato.
- **M1.5 — Sistema multi-stanza:** 🟡 quasi completo, manca solo la verifica end-to-end e il commit del working tree.
- **M2 / M3 / M4:** non iniziati (eccetto la *state machine* delle scene, anticipata da M1.5 — vedi M3).

---

## M0 — Narrative Bible (lean, in parallelo)

Documento di lavoro (`narrative-bible.md`). Cinque elenchi rapidi, niente prosa.

- [ ] Momenti veri di BacaroTech in ordine cronologico (titoli)
- [ ] Persone reali → personaggi (nome reale, nickname in-game, frase che li definisce)
- [ ] Luoghi reali → location di gioco
- [ ] 3-4 archetipi DonQ-mulini con frase tossica caratteristica
- [ ] Tono complessivo (mix di affettuoso/ironico/nostalgico/celebrativo)

---

## M1 — Prototipo verticale ✅

**Demo minima:** il personaggio si muove in scena 3D, incontra un NPC, dialogo con risposta generata da `window.ai` (fallback se non disponibile).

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
- [x] `src/lib/ai/chrome-ai.ts` — wrapper `LanguageModel` con feature detection (unsupported / downloadable / downloading / available)
- [x] `src/lib/game/stores/dialog.svelte.ts` — store dialoghi con runes Svelte 5
- [x] `src/lib/ui/DialogBox.svelte` — box testo stile Pokémon
- [x] `src/lib/game/components/Player.svelte` — player con WASD via `useTask` (con `Character` 3D)
- [x] `src/lib/game/components/NPC.svelte` — NPC con detection vicinanza + tasto E per dialogo AI
- [x] `src/lib/game/scenes/PrototypeScene.svelte` — scena 3D (ora sostituita da `GameWorld` nel routing, tenuta come riferimento)
- [x] `src/routes/prototype/+page.svelte` — pagina che monta `Canvas` + `DialogBox` + HUD stato AI
- [x] `src/routes/+page.svelte` — landing minima con link al gioco

### Deploy Vercel
- [x] `pnpm add -D @sveltejs/adapter-vercel`
- [x] Aggiornare `svelte.config.js` per usare adapter Vercel
- [ ] Import repo su vercel.com → primo deploy *(da confermare)*
- [ ] Link pubblico funzionante *(da confermare)*

---

## M1.5 — Sistema multi-stanza 🟡 (quasi completo)

Sostituisce la singola `PrototypeScene` con 3 stanze navigabili (office ↔ corridor ↔ sfogatoio) con transizioni Pokémon-style attivate da porte con tasto **E**. Plan di dettaglio: `docs/superpowers/plans/2026-05-11-multi-room-system.md`.

**Architettura:** `GameWorld` (switch stanza attiva) → `RoomShell` (telaio: Walls + camera follow + Player) → 3 `*Room.svelte`. Orchestrazione via `gameStore` (runes), spawn points nominati nella stanza di arrivo (convenzione: *lo spawn dice da dove arrivi*).

- [x] `types.ts` — `RoomId`, `SpawnPoint`, `SpawnMap`
- [x] `gameStore.requestTransition()` — fade timing + room/spawn swap + guard anti-doppia-E
- [x] `Door.onInteract()` — trigger range+E → `requestTransition`, con guard `isTransitioning`
- [x] `Player` legge lo spawn nominato via prop `getSpawn` passata da `RoomShell`
- [x] Le 3 stanze popolate con NPC (Giorgio, il Custode, i Mulini DonQ) e porte
- [x] `FadeOverlay.svelte` — div fullscreen con opacity reattiva a `isTransitioning`
- [ ] **Verifica end-to-end:** navigare tutte le stanze, spawn corretti, NPC ancora dialoganti, nessun errore console
- [ ] Decidere se rimuovere `PrototypeScene.svelte` (obsoleta) o tenerla come riferimento
- [ ] **Commit del working tree** (le modifiche sono ancora non committate)

---

## M2 — Mondo BacaroTech 2D

L'ufficio veneziano dove tutto è iniziato. Modello: overworld Pokémon (esplorazione + incontri + ricordi), niente battaglie.

- [ ] Mappa Tiled dell'ufficio Venezia (esportata in JSON)
- [ ] Loader Tiled JSON in componente Svelte
- [ ] Sistema di collisioni leggendo livelli/oggetti dalla mappa Tiled
- [ ] Player 2D top-down montato dentro componente Svelte (canvas 2D dentro Threlte per non dover rifattorizzare al passaggio 3D)
- [ ] State management scene + dialoghi via Svelte stores
- [ ] 4-5 NPC = co-fondatori e primi membri della community
- [ ] Dialoghi che raccontano i momenti chiave 2023-2024
- [ ] Easter egg **Sfogatoio DonQ** dietro un quadro: stanza nascosta, sbloccabile, ~3 min di gameplay
  - [ ] 4 frasi tossiche pre-scritte (calibrate sul tono — più efficaci dell'AI)
  - [ ] Cartello "Il Cavaliere si batte contro i Mulini a Vento — ogni riferimento a persone reali è frutto della letteratura del XVII secolo"
  - [ ] (Opzionale) Variazioni AI via `window.ai` se disponibile

---

## M3 — Almeno una "uscita" 3D

Una scena 3D con senso narrativo (es. "il viaggio in treno" verso una trasferta del gruppo).

- [~] **3a — State machine delle scene** (gestione transizione senza freeze) — *fondamenta già pronte da M1.5: `gameStore` + `GameWorld` + `FadeOverlay` gestiscono già transizioni stanza↔stanza senza freeze; resta da estendere il pattern al caso 2D↔3D*
- [ ] **3b — Transizione visiva con preload** (caricare asset 3D mentre sei ancora in 2D)
- [ ] Cleanup risorse 2D (`cancelAnimationFrame`, dispose Three.js)
- [ ] Loop Three.js attivo con render via Threlte
- [ ] Scena del viaggio (treno + scorrimento ambiente)
- [ ] Eventuale dialogo durante il viaggio

---

## M4 — Polish, audio, deploy PWA, finale

- [ ] Howler integrato per audio leggero (ambient + SFX dialoghi)
- [ ] PWA manifest + service worker
- [ ] Test PWA installabile da mobile (golden path: amici/community giocano dal telefono)
- [ ] Finale meta-narrativo: scena conclusiva ("domani esplodiamo come gruppo")
- [ ] QA cross-browser (Chrome, Safari mobile, Firefox)
- [ ] Release su URL pubblico
- [ ] Condivisione con il gruppo BacaroTech

---

## Decisioni architetturali

- **SvelteKit + Threlte fin dal 2D:** evita il refactor al passaggio 3D, basta swappare il componente di scena.
- **Canvas 2D dentro componente Svelte:** stati gestiti con store, non logica imperativa esterna.
- **AI a due livelli:** contenuti pre-generati come base, `window.ai` come enhancement opzionale (gira ovunque, satira curata).
- **Tiled per le mappe:** non reinventare un map editor.

## Riferimenti utili

- Prompt API Chrome: https://developer.chrome.com/docs/ai/prompt-api
- Threlte: https://threlte.xyz
- Three.js docs: https://threejs.org/docs
