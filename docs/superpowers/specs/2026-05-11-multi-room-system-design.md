# Multi-Room System — Design Spec

**Data:** 2026-05-11
**Autore:** Michele + Claude (learning-mode assignment, ~1h)
**Stato:** Draft — in attesa di review utente

## Obiettivo

Trasformare il prototipo a singola scena (`PrototypeScene.svelte`) in un sistema multi-stanza in cui il player può varcare punti di passaggio per spostarsi tra ambienti diversi. Funziona come esercizio di game-design su:

- definizione "semplice" di una stanza (schema riusabile),
- ganci tra stanze (named portals + spawn points),
- separazione tra impalcatura comune e contenuto specifico di stanza.

## Scope (questa sessione)

- 3 stanze giocabili: `office` ↔ `corridor` ↔ `sfogatoio`.
- Transizione Pokémon-style con fade nero ~300ms (una stanza viva alla volta).
- Trigger di transizione: range + tasto `E`, stesso pattern degli `NPC`.
- Named spawn points: ogni stanza espone un dizionario `SPAWNS`; le porte puntano a `(roomId, spawnId)`.
- Player e `DialogBox` rimangono identici al prototipo.

### Fuori scope (oggi)

- Porte come gap visivi nei muri (per ora muri continui + trigger zone).
- Stanze come dati esterni (JSON / Tiled).
- Memoria di stato delle stanze (NPC che ricordano interazioni pregresse).
- Audio.
- Persistenza tra sessioni.

## Architettura

Tre strati, ognuno con una responsabilità chiara:

```
GameWorld.svelte           <-- decide quale stanza è attiva (legge gameStore)
   |
   +-- RoomShell.svelte    <-- "telaio" comune: pavimento, muri, camera, Player
         |
         +-- <RoomActive />  <-- una di: OfficeRoom | CorridorRoom | SfogatoioRoom
                                contiene SOLO ciò che la rende unica:
                                NPC specifici, oggetti, <Door> verso altre stanze
```

### Componenti

| Componente | Responsabilità | Stato | Note |
|------------|----------------|-------|------|
| `GameWorld.svelte` | Switch della stanza attiva, monta `FadeOverlay`, espone Canvas Threlte | nuovo | Sostituisce `PrototypeScene` come componente di pagina. |
| `RoomShell.svelte` | Pavimento, muri (riusa `Walls`), camera follow, Player | nuovo | Slot `<children />` per la stanza specifica. |
| `OfficeRoom.svelte` / `CorridorRoom.svelte` / `SfogatoioRoom.svelte` | NPC + porte + eventuale arredo della stanza | nuovo | Ognuna espone una `const SPAWNS` (dizionario). |
| `Door.svelte` | Trigger range+E che chiama `gameStore.requestTransition()` | nuovo | Pattern copiato da `NPC.svelte`. |
| `FadeOverlay.svelte` | Div fullscreen nero con opacity legata a `gameStore.isTransitioning` | nuovo | Transizione CSS 300ms. |
| `gameStore.svelte.ts` | Stato globale: `currentRoom`, `pendingSpawn`, `isTransitioning` + `requestTransition()` | nuovo | Pattern identico a `dialog.svelte.ts`. |
| `Player.svelte` | (modifica minima) leggere `pendingSpawn` dal `gameStore` quando si monta | esistente | Inizializza `position` dalla `SPAWNS[pendingSpawn]` della stanza di arrivo. |

### Dati: types

```ts
// src/lib/game/rooms/types.ts
export type RoomId = 'office' | 'corridor' | 'sfogatoio';
export type SpawnPoint = { x: number; z: number };
export type SpawnMap = Record<string, SpawnPoint>;
```

### Topologia mondo

```
[office]  <-mainDoor / fromCorridor->  [corridor]  <-toSfogatoio / fromSfogatoio->  [sfogatoio]
```

Ogni `<Door>` dichiara `toRoom` + `toSpawn`. Lo spawn vive nella stanza di arrivo, non nella porta.

## Flusso di transizione

```
1. Player vicino a Door(to='corridor', spawn='fromOffice') → interactionRange=true
2. Player preme E
3. Door chiama gameStore.requestTransition('corridor', 'fromOffice')
4. gameStore: isTransitioning=true (fade nero parte)
5. dopo 300ms: gameStore.currentRoom='corridor', pendingSpawn='fromOffice'
6. GameWorld smonta OfficeRoom, monta CorridorRoom
7. Player si rimonta dentro RoomShell, legge pendingSpawn dal gameStore
8. Player setta position = SPAWNS['fromOffice']
9. gameStore: isTransitioning=false (fade torna trasparente)
```

### Edge case da considerare in `requestTransition()`

- **Doppio E**: se `isTransitioning` è già true, ignorare nuova richiesta.
- **Stessa stanza**: se `toRoom === currentRoom`, decidere: noop o riesegui spawn?
- **Conflitto Door/NPC sullo stesso E**: stabilire priorità (es. NPC ha priorità se entrambi sono in range, oppure mai sovrapporre fisicamente).

## Piano implementativo (l'assignment)

| Step | Owner | Tempo | Output |
|------|-------|-------|--------|
| 0 — Scaffolding file vuoti con firme | Claude | 5' | Tutti i file `.svelte`/`.ts` creati con TODO. |
| 1 — Implementare `gameStore.requestTransition()` | **Michele** | 10' | 5-7 righe, gestire ordine stato + race condition. |
| 2 — Implementare `Door.onInteract()` | **Michele** | 10' | 5-10 righe di business logic (cooldown? conferma? feedback?). |
| 3 — `RoomShell` + `GameWorld` switch | Claude | 10' | Boilerplate, spiegato riga per riga. |
| 4 — Riempire le 3 stanze (NPC + porte + SPAWNS) | **Michele** | 15' | ~20 righe per stanza, scelte narrative. |
| 5 — `FadeOverlay` CSS | Claude | 5' | ~10 righe, mostrato come template. |

**Totale**: ~55 minuti, di cui ~35' di codice utente concentrato su scelte di design reali.

## Decisioni architetturali e tradeoff

- **Stanze come componenti `.svelte`** (non come dati JSON): più vicino al codice esistente, fa emergere il pattern prima di astrarre. Tradeoff: poco scalabile oltre ~10 stanze — accettabile per ora, da rivalutare in M2 quando arriverà Tiled.
- **Spawn nominato dentro la stanza di arrivo** (non coordinate nella porta): indirezione che rende le porte indipendenti dalla geometria della destinazione. Tradeoff: un piccolo dizionario in più da mantenere per stanza.
- **Fade nero tramite overlay CSS** (non animazione Three.js): più semplice, più leggero, e maschera il GC di geometria 3D durante lo smontaggio. Tradeoff: visivamente meno "integrato" con la scena 3D.
- **Una stanza viva alla volta** (smontaggio reale, non hidden): meno memoria, più semplice da ragionare. Tradeoff: il Player perde stato non globale (per ora non ne ha — ok).

## Riferimenti

- `ROADMAP.md` M3 — state machine delle scene (questo lavoro è propedeutico).
- `src/lib/game/stores/dialog.svelte.ts` — pattern store con rune Svelte 5 che il `gameStore` replica.
- `src/lib/game/components/NPC.svelte` — pattern range+E che `Door.svelte` copia.
