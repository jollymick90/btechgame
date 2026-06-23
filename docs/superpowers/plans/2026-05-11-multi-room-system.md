# Multi-Room System Implementation Plan

> **Modalità learning:** questo plan è un *assignment* di ~1 ora. Alcuni step sono marcati **[CLAUDE]** (scaffolding scritto da me) e altri **[MICHELE]** (codice che scrivi tu, con guida sul tradeoff ma senza la risposta). Spunta `- [ ]` man mano che completi.

**Goal:** Sostituire la singola scena `PrototypeScene` con un sistema multi-stanza (3 stanze: office ↔ corridor ↔ sfogatoio) con transizioni Pokémon-style attivate da porte con tasto E.

**Architettura:** `GameWorld` orchestratore → `RoomShell` (telaio comune con Walls/Player/camera) → 3 `*Room.svelte` con NPC/porte specifiche. Orchestrazione via `gameStore` (rune Svelte 5, stesso pattern di `dialogStore`). Spawn points nominati dentro la stanza di arrivo.

**Tech Stack:** SvelteKit + Threlte v8 + TypeScript + Svelte 5 runes (`$state`, `$props`, `$effect`).

**Nota su TDD:** il codebase non ha test per componenti esistenti (`Player`, `NPC`, ecc.). Per questo assignment di 1h saltiamo i unit test per componente e facciamo verifica manuale in browser come task finale. È una scelta pragmatica, non un'abitudine — in produzione il `gameStore` andrebbe testato.

---

## File Structure

| Path | Stato | Responsabilità |
|------|-------|---------------|
| `src/lib/game/rooms/types.ts` | nuovo | Tipi `RoomId`, `SpawnPoint`, `SpawnMap` |
| `src/lib/game/stores/game.svelte.ts` | nuovo | Stato globale: stanza attiva, spawn pendente, flag transizione |
| `src/lib/game/components/Door.svelte` | nuovo | Trigger range+E, chiama `gameStore.requestTransition` |
| `src/lib/game/components/RoomShell.svelte` | nuovo | Telaio: Walls + camera follow + Player |
| `src/lib/game/scenes/GameWorld.svelte` | nuovo | Switch della stanza attiva + FadeOverlay |
| `src/lib/game/rooms/OfficeRoom.svelte` | nuovo | NPC + porte dell'ufficio + SPAWNS |
| `src/lib/game/rooms/CorridorRoom.svelte` | nuovo | NPC + porte del corridoio + SPAWNS |
| `src/lib/game/rooms/SfogatoioRoom.svelte` | nuovo | NPC + porte dello sfogatoio + SPAWNS |
| `src/lib/ui/FadeOverlay.svelte` | nuovo | Div fullscreen con opacity reattiva |
| `src/lib/game/components/Player.svelte` | modifica | Inizializza `position` da spawn pendente |
| `src/routes/prototype/+page.svelte` | modifica | Monta `GameWorld` invece di `PrototypeScene` |

---

## Task 0 — Scaffolding [CLAUDE]

**Files:** vedi tabella sopra (creazione di tutti i file con stub).

- [ ] **Step 0.1:** Creare `src/lib/game/rooms/types.ts`

```ts
export type RoomId = 'office' | 'corridor' | 'sfogatoio';
export type SpawnPoint = { x: number; z: number };
export type SpawnMap = Record<string, SpawnPoint>;
```

- [ ] **Step 0.2:** Creare `src/lib/game/stores/game.svelte.ts` con la firma vuota

```ts
import type { RoomId } from '$lib/game/rooms/types';

type GameState = {
	currentRoom: RoomId;
	pendingSpawn: string;
	isTransitioning: boolean;
};

const FADE_MS = 300;

function createGameStore() {
	let state = $state<GameState>({
		currentRoom: 'office',
		pendingSpawn: 'start',
		isTransitioning: false
	});

	return {
		get value() {
			return state;
		},
		// TODO Step 1 — Michele
		requestTransition(toRoom: RoomId, toSpawn: string) {
			// vedi Task 1
		}
	};
}

export const gameStore = createGameStore();
export { FADE_MS };
```

- [ ] **Step 0.3:** Creare `src/lib/game/components/Door.svelte` come scheletro pre-cablato (copiato da `NPC.svelte`)

```svelte
<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import { gameStore } from '$lib/game/stores/game.svelte';
	import type { RoomId } from '$lib/game/rooms/types';

	type Props = {
		position: [number, number, number];
		label: string;
		toRoom: RoomId;
		toSpawn: string;
		getPlayerPos: () => { x: number; z: number };
	};
	let { position, label, toRoom, toSpawn, getPlayerPos }: Props = $props();

	let interactionRange = $state(false);

	useTask(() => {
		const p = getPlayerPos();
		const dx = p.x - position[0];
		const dz = p.z - position[2];
		interactionRange = Math.sqrt(dx * dx + dz * dz) < 1.8;
	});

	$effect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.key.toLowerCase() !== 'e' || !interactionRange) return;
			onInteract();
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	});

	// TODO Step 2 — Michele
	function onInteract() {
		// vedi Task 2
	}
</script>

<T.Mesh {position} castShadow>
	<T.BoxGeometry args={[1.2, 0.1, 1.2]} />
	<T.MeshStandardMaterial color={interactionRange ? '#fbbf24' : '#7c3aed'} />
</T.Mesh>

{#if interactionRange}
	<T.Group position={[position[0], position[1] + 1.2, position[2]]}>
		<T.Mesh>
			<T.SphereGeometry args={[0.12, 16, 16]} />
			<T.MeshBasicMaterial color="white" />
		</T.Mesh>
	</T.Group>
{/if}
```

- [ ] **Step 0.4:** Creare `src/lib/game/components/RoomShell.svelte` (stub)

```svelte
<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import Player from '$lib/game/components/Player.svelte';
	import Walls from '$lib/game/components/Walls.svelte';
	import type { PerspectiveCamera } from 'three';
	import type { Snippet } from 'svelte';

	type Props = {
		size?: number;
		wallColor?: string;
		floorColor?: string;
		children: Snippet<[{ getPlayerPos: () => { x: number; z: number } }]>;
	};
	let { size = 30, wallColor = '#8b6f47', floorColor = '#006f47', children }: Props = $props();

	const FOLLOW_OFFSET = { x: 0, y: 12, z: 10 };
	let player = $state<Player | undefined>(undefined);
	let camera = $state<PerspectiveCamera | undefined>(undefined);
	const getPlayerPos = () => player?.getPosition() ?? { x: 0, z: 0 };

	useTask(() => {
		if (!camera || !player) return;
		const p = player.getPosition();
		camera.position.set(p.x + FOLLOW_OFFSET.x, FOLLOW_OFFSET.y, p.z + FOLLOW_OFFSET.z);
		camera.lookAt(p.x, 0, p.z);
	});
</script>

<T.PerspectiveCamera makeDefault bind:ref={camera} position={[6, 8, 10]} fov={50} />
<T.AmbientLight intensity={0.4} />
<T.DirectionalLight position={[5, 10, 5]} intensity={1} castShadow />

<Walls {size} color={wallColor} colorFoor={floorColor} />
<Player bind:this={player} />

{@render children({ getPlayerPos })}
```

- [ ] **Step 0.5:** Creare `src/lib/game/scenes/GameWorld.svelte` (stub)

```svelte
<script lang="ts">
	import { gameStore } from '$lib/game/stores/game.svelte';
	import OfficeRoom from '$lib/game/rooms/OfficeRoom.svelte';
	import CorridorRoom from '$lib/game/rooms/CorridorRoom.svelte';
	import SfogatoioRoom from '$lib/game/rooms/SfogatoioRoom.svelte';
</script>

{#if gameStore.value.currentRoom === 'office'}
	<OfficeRoom />
{:else if gameStore.value.currentRoom === 'corridor'}
	<CorridorRoom />
{:else if gameStore.value.currentRoom === 'sfogatoio'}
	<SfogatoioRoom />
{/if}
```

- [ ] **Step 0.6:** Creare `src/lib/ui/FadeOverlay.svelte` (stub vuoto, riempito in Task 5)

```svelte
<script lang="ts">
	// TODO Task 5 — Claude
</script>
```

- [ ] **Step 0.7a:** Creare `src/lib/game/rooms/OfficeRoom.svelte`

```svelte
<script lang="ts">
	import RoomShell from '$lib/game/components/RoomShell.svelte';
	import NPC from '$lib/game/components/NPC.svelte';
	import Door from '$lib/game/components/Door.svelte';
	import type { SpawnMap } from '$lib/game/rooms/types';

	export const SPAWNS: SpawnMap = {
		// TODO Task 4 — Michele
		start: { x: 0, z: 0 }
	};
</script>

<RoomShell size={30} wallColor="#8b6f47" floorColor="#3a6f3a">
	{#snippet children({ getPlayerPos })}
		<!-- TODO Task 4 — Michele: NPC + Door -->
	{/snippet}
</RoomShell>
```

- [ ] **Step 0.7b:** Creare `src/lib/game/rooms/CorridorRoom.svelte`

```svelte
<script lang="ts">
	import RoomShell from '$lib/game/components/RoomShell.svelte';
	import NPC from '$lib/game/components/NPC.svelte';
	import Door from '$lib/game/components/Door.svelte';
	import type { SpawnMap } from '$lib/game/rooms/types';

	export const SPAWNS: SpawnMap = {
		// TODO Task 4 — Michele
		start: { x: 0, z: 0 }
	};
</script>

<RoomShell size={30} wallColor="#6b6b6b" floorColor="#4a4a4a">
	{#snippet children({ getPlayerPos })}
		<!-- TODO Task 4 — Michele: 2 Door (verso office, verso sfogatoio) -->
	{/snippet}
</RoomShell>
```

- [ ] **Step 0.7c:** Creare `src/lib/game/rooms/SfogatoioRoom.svelte`

```svelte
<script lang="ts">
	import RoomShell from '$lib/game/components/RoomShell.svelte';
	import NPC from '$lib/game/components/NPC.svelte';
	import Door from '$lib/game/components/Door.svelte';
	import type { SpawnMap } from '$lib/game/rooms/types';

	export const SPAWNS: SpawnMap = {
		// TODO Task 4 — Michele
		start: { x: 0, z: 0 }
	};
</script>

<RoomShell size={30} wallColor="#3a0a0a" floorColor="#1a1a1a">
	{#snippet children({ getPlayerPos })}
		<!-- TODO Task 4 — Michele: 1 Door (verso corridor) + NPC DonQ -->
	{/snippet}
</RoomShell>
```

- [ ] **Step 0.8:** Modificare `src/lib/game/components/Player.svelte` per leggere lo spawn (preparo solo il cablaggio, la posizione iniziale `{x:0,z:0}` resta valida per Task 4)

Aggiungere all'import:
```ts
import { gameStore } from '$lib/game/stores/game.svelte';
```

Sostituire:
```ts
let position = $state({ x: 0, z: 0 });
```
con:
```ts
function initialPosition() {
	// Lasciato semplice: ogni stanza, quando si monta, sa già che il Player riparte da qui.
	// Lo spawn nominato verrà letto in Task 4 quando le stanze esisteranno davvero.
	return { x: 0, z: 0 };
}
let position = $state(initialPosition());
```

- [ ] **Step 0.9:** Modificare `src/routes/prototype/+page.svelte` per usare `GameWorld`

Sostituire l'import:
```ts
import PrototypeScene from '$lib/game/scenes/PrototypeScene.svelte';
```
con:
```ts
import GameWorld from '$lib/game/scenes/GameWorld.svelte';
import FadeOverlay from '$lib/ui/FadeOverlay.svelte';
```

Nel template, sostituire `<PrototypeScene />` con `<GameWorld />`, e dopo `</Canvas>` aggiungere `<FadeOverlay />` prima del `<DialogBox />`.

- [ ] **Step 0.10:** Verifica scaffolding — aprire `pnpm dev`, andare su `http://localhost:5173/prototype`, controllare che la pagina si carichi (probabilmente vedrai una scena con muri e Player ma niente porte — è OK). Nessun errore in console.

- [ ] **Step 0.11:** Commit dello scaffolding

```bash
git add src/lib docs/superpowers/plans
git commit -m "feat(rooms): scaffold multi-room system

Empty files with signatures + TODO markers for assignment steps 1, 2, 4.
GameWorld replaces PrototypeScene as page-level scene component."
```

---

## Task 1 — `gameStore.requestTransition()` [MICHELE]

**Files:**
- Modify: `src/lib/game/stores/game.svelte.ts` (la funzione `requestTransition` lasciata TODO)

**Tempo stimato:** 10 minuti.

**Cosa devi fare:** scrivere il corpo di `requestTransition(toRoom, toSpawn)`. La funzione deve:
1. Far partire il fade nero (impostare `isTransitioning = true`).
2. Aspettare `FADE_MS` millisecondi.
3. Cambiare `currentRoom` e `pendingSpawn`.
4. Aspettare un altro `FADE_MS` (cosicché si veda anche il fade-from-black).
5. Tornare giocabile (`isTransitioning = false`).

- [ ] **Step 1.1: Pensa ai 3 tradeoff prima di scrivere**

Considera (non saltare questo passaggio, è il valore dell'esercizio):

- **A — Race condition doppia E**: se il player preme E due volte in fretta o sta accanto a 2 porte? Cosa fa la tua funzione se `isTransitioning` è già `true`?
- **B — Stessa stanza**: se `toRoom === state.currentRoom` (rara, ma possibile con porte che si annullano), faccio un noop o riesegui lo spawn? La tua scelta cambia la sensazione "la porta è rotta" vs "torno al checkpoint".
- **C — Ordine di update**: aggiorni `pendingSpawn` insieme a `currentRoom`, o uno prima dell'altro? Se aggiorni `currentRoom` prima e Svelte rirenderizza, la stanza nuova legge lo spawn vecchio per un frame? (Suggerimento: aggiornali insieme con `state = {...state, currentRoom, pendingSpawn}`).

- [ ] **Step 1.2: Scrivi il corpo della funzione**

Sostituisci il TODO in `src/lib/game/stores/game.svelte.ts:21` con la tua implementazione. Promemoria:
- usa `await new Promise(r => setTimeout(r, FADE_MS))` per la pausa,
- ricorda di marcare la funzione `async`,
- aggiorna `state` con immutability (`state = { ...state, isTransitioning: true }`).

Forma attesa (signature):
```ts
async requestTransition(toRoom: RoomId, toSpawn: string) {
	// 5-7 righe
}
```

- [ ] **Step 1.3: Verifica sintattica**

Run: `pnpm exec tsc --noEmit -p . 2>&1 | grep -E "(game.svelte|error)" | head -20`
Expected: nessun errore relativo a `game.svelte.ts`.

- [ ] **Step 1.4: Commit**

```bash
git add src/lib/game/stores/game.svelte.ts
git commit -m "feat(rooms): implement gameStore.requestTransition

Handles fade timing, room+spawn swap, re-entry guard."
```

---

## Task 2 — `Door.onInteract()` [MICHELE]

**Files:**
- Modify: `src/lib/game/components/Door.svelte` (la funzione `onInteract` lasciata TODO)

**Tempo stimato:** 10 minuti.

**Cosa devi fare:** scrivere il corpo di `onInteract()`. Deve chiamare `gameStore.requestTransition(toRoom, toSpawn)`, ma c'è spazio per micro-scelte di design.

- [ ] **Step 2.1: Pensa ai 3 tradeoff prima di scrivere**

- **A — Cooldown locale alla porta**: vuoi che la porta diventi insensibile per qualche ms dopo l'attivazione, per evitare che il "tasto E ancora premuto durante il fade" la riattivi quando atterri vicino alla porta-gemella? Un boolean `let busy = false` lo gestisce in 3 righe.
- **B — Mostro un messaggio**: vuoi sfruttare il `dialogStore` per dire `"Entri in {label}..."` mentre il fade parte? Aggiunge un tocco narrativo. Per ora si può saltare.
- **C — Niente in transizione**: leggi `gameStore.value.isTransitioning` e ritorna subito se è `true` (anche se Task 1 già lo gestisce — è un belt-and-suspenders).

- [ ] **Step 2.2: Scrivi il corpo della funzione**

Sostituisci il TODO in `src/lib/game/components/Door.svelte:36`. ~5 righe.

- [ ] **Step 2.3: Verifica sintattica**

Run: `pnpm exec svelte-check 2>&1 | grep -E "(Door|error)" | head -20`
Expected: nessun errore su `Door.svelte`.

- [ ] **Step 2.4: Commit**

```bash
git add src/lib/game/components/Door.svelte
git commit -m "feat(rooms): implement Door.onInteract"
```

---

## Task 3 — Player legge lo spawn [CLAUDE]

**Files:**
- Modify: `src/lib/game/components/Player.svelte` (sostituisce `initialPosition` introdotto in Task 0)

**Tempo stimato:** 10 minuti (lo scrivo io e te lo spiego, ma deve aspettare Task 4 per essere *testabile*).

- [ ] **Step 3.1:** Aggiungere prop `getSpawn` al Player

Il Player non sa quale stanza lo monta, quindi non può importare direttamente `SPAWNS`. Riceverà una *funzione di lookup* dal `RoomShell`.

Modificare la sezione props di `src/lib/game/components/Player.svelte` aggiungendo:

```ts
type Props = {
	getSpawn?: (spawnId: string) => { x: number; z: number };
};
let { getSpawn }: Props = $props();
```

E sostituire la `initialPosition()` con:

```ts
function initialPosition() {
	const spawnId = gameStore.value.pendingSpawn;
	const found = getSpawn?.(spawnId);
	return found ?? { x: 0, z: 0 };
}
```

- [ ] **Step 3.2:** Far passare `getSpawn` da RoomShell

In `src/lib/game/components/RoomShell.svelte`, aggiungere props:

```ts
type Props = {
	size?: number;
	wallColor?: string;
	floorColor?: string;
	getSpawn?: (spawnId: string) => { x: number; z: number };
	children: Snippet<[{ getPlayerPos: () => { x: number; z: number } }]>;
};
let { size = 30, wallColor = '#8b6f47', floorColor = '#006f47', getSpawn, children }: Props = $props();
```

E passarlo al Player:
```svelte
<Player bind:this={player} {getSpawn} />
```

- [ ] **Step 3.3:** Verifica build

Run: `pnpm exec svelte-check 2>&1 | tail -5`
Expected: 0 errori.

- [ ] **Step 3.4:** Commit

```bash
git add src/lib/game/components/Player.svelte src/lib/game/components/RoomShell.svelte
git commit -m "feat(rooms): Player spawns at named point in destination room"
```

---

## Task 4 — Riempire le 3 stanze [MICHELE]

**Files:**
- Modify: `src/lib/game/rooms/OfficeRoom.svelte`
- Modify: `src/lib/game/rooms/CorridorRoom.svelte`
- Modify: `src/lib/game/rooms/SfogatoioRoom.svelte`

**Tempo stimato:** 15 minuti.

**Cosa devi fare:** per ogni stanza definire `SPAWNS` (i punti dove il player può apparire) + il contenuto della stanza (NPC e Porte). Le scelte qui sono **narrative e topologiche**.

Topologia richiesta:
```
[office]  -- door A -->  [corridor]  -- door C -->  [sfogatoio]
       <-- door B --              <-- door D --
```

Quindi: 2 porte in office (no — solo door A in uscita), 2 porte in corridor (B verso office, C verso sfogatoio), 2 porte in sfogatoio (no — solo D in uscita). Aspetta:
- `office` ha 1 porta verso corridor.
- `corridor` ha 2 porte: una verso office, una verso sfogatoio.
- `sfogatoio` ha 1 porta verso corridor.

- [ ] **Step 4.1: Pensa ai 3 tradeoff prima di scrivere**

- **A — Naming spawn**: chiami lo spawn in office `fromCorridor` (dice da dove vieni) o `mainDoor` (dice dove sei)? Sceglierai una convenzione, scriverla nella mente: "lo spawn dice da dove arrivi". È un atto di **convention building**.
- **B — Posizionamento porte**: dove metti le porte? Se la stanza è 30×30 e i muri stanno a ±15, posizionare la porta a `[0, 0.05, -14]` la incolla al muro nord. Pensa visivamente: "esci dal lato nord → atterro nella prossima stanza vicino al muro sud".
- **C — Narrativa NPC**: chi vive in ogni stanza? Office = `Giorgio` (cofondatore) + un membro BacaroTech. Corridor = forse vuoto o un NPC "custode". Sfogatoio = uno o due archetipi DonQ-mulino (vedi ROADMAP M2). Hai libertà piena qui — è la tua storia.

- [ ] **Step 4.2: `OfficeRoom.svelte` — definisci SPAWNS + contenuto**

Esempio della *forma* (non copiare i nomi, scegli tu):

```svelte
<script lang="ts">
	// ...imports già lì...
	export const SPAWNS: SpawnMap = {
		start: { x: 0, z: 0 },        // primo caricamento del gioco
		fromCorridor: { x: 0, z: 12 } // quando torni dal corridoio
	};

	function getSpawn(id: string) {
		return SPAWNS[id] ?? SPAWNS.start;
	}
</script>

<RoomShell size={30} wallColor="#8b6f47" floorColor="#3a6f3a" {getSpawn}>
	{#snippet children({ getPlayerPos })}
		<NPC
			position={[5, 0.8, -3]}
			name="Giorgio"
			systemPrompt={`...il tuo prompt...`}
			{getPlayerPos}
		/>
		<Door
			position={[0, 0.05, -14]}
			label="Corridoio"
			toRoom="corridor"
			toSpawn="fromOffice"
			{getPlayerPos}
		/>
	{/snippet}
</RoomShell>
```

- [ ] **Step 4.3: `CorridorRoom.svelte` — 2 porte, NPC opzionale**

Spawn nominati: almeno `fromOffice` e `fromSfogatoio`. Due `<Door>`: una `toRoom="office"`, l'altra `toRoom="sfogatoio"`.

- [ ] **Step 4.4: `SfogatoioRoom.svelte` — 1 porta + 1+ NPC DonQ**

Spawn nominato `fromCorridor`. Una `<Door>` `toRoom="corridor"`. Almeno 1 NPC.

- [ ] **Step 4.5: Verifica build**

Run: `pnpm exec svelte-check 2>&1 | tail -10`
Expected: 0 errori.

- [ ] **Step 4.6: Commit**

```bash
git add src/lib/game/rooms
git commit -m "feat(rooms): populate office/corridor/sfogatoio with NPCs and doors"
```

---

## Task 5 — `FadeOverlay` [CLAUDE]

**Files:**
- Modify: `src/lib/ui/FadeOverlay.svelte` (stub creato in Task 0)

**Tempo stimato:** 5 minuti.

- [ ] **Step 5.1:** Scrivere il componente

```svelte
<script lang="ts">
	import { gameStore } from '$lib/game/stores/game.svelte';
</script>

<div class="fade" class:visible={gameStore.value.isTransitioning} aria-hidden="true"></div>

<style>
	.fade {
		position: fixed;
		inset: 0;
		background: black;
		opacity: 0;
		pointer-events: none;
		transition: opacity 300ms ease-in-out;
		z-index: 50;
	}
	.fade.visible {
		opacity: 1;
	}
</style>
```

- [ ] **Step 5.2:** Verifica visiva

Run: `pnpm dev` (se non già attivo). Andare su `/prototype`, attivare una porta (premere E vicino). Atteso: schermo diventa nero ~300ms, poi appare la nuova stanza, fade out, Player nello spawn nominato.

- [ ] **Step 5.3:** Commit

```bash
git add src/lib/ui/FadeOverlay.svelte
git commit -m "feat(rooms): add fullscreen fade overlay for transitions"
```

---

## Task 6 — Verifica finale end-to-end [MICHELE + CLAUDE]

**Tempo stimato:** 5 minuti.

- [ ] **Step 6.1:** Avviare dev server se non attivo

Run: `pnpm dev` (background).

- [ ] **Step 6.2:** Aprire browser su `http://localhost:5173/prototype`

Checklist visiva da spuntare a mano:
- [ ] Si carica l'ufficio (pavimento verde, muri marroni).
- [ ] WASD muove il Player.
- [ ] Avvicinandosi alla porta dell'ufficio, sopra appare la sferina bianca (range OK).
- [ ] Premendo `E`: schermo nero, appare il corridoio (pavimento grigio).
- [ ] Player è nello spawn `fromOffice` del corridoio.
- [ ] Premendo `E` sulla porta verso sfogatoio: schermo nero, appare lo sfogatoio (pavimento scuro, muri scuri).
- [ ] Si può tornare indietro per tutte le stanze.
- [ ] Gli NPC dialogano ancora premendo `E` quando si è vicini (non si è rotto nulla).

- [ ] **Step 6.3:** Cancellare il vecchio `PrototypeScene.svelte` se non serve più

```bash
git rm src/lib/game/scenes/PrototypeScene.svelte
git commit -m "chore: remove obsolete PrototypeScene"
```

(Salta questo step se vuoi tenere `PrototypeScene` come riferimento. Decisione tua.)

---

## Reminder per Michele

- Il pattern "scaffolding pieno + 3 funzioni con TODO" è la struttura di un buon pair-programming asincrono. Le 3 funzioni che scrivi tu (Step 1, 2 e i contenuti di Task 4) sono le **3 scelte di design** del sistema. Niente di quello che scrivi è boilerplate.
- Se uno step va più veloce del previsto, prenditi 2 minuti per leggere il codice scritto da me prima di passare al prossimo — il valore dell'esercizio è capire l'intero sistema, non solo le tue righe.
- Se ti blocchi più di 5 minuti su uno step, chiamami (o usa la console del browser per stampare `gameStore.value` mid-flusso).
