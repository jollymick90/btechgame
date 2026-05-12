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
		async requestTransition(toRoom: RoomId, toSpawn: string) {

			// vedi Task 1 nel plan: docs/superpowers/plans/2026-05-11-multi-room-system.md
			
			
			// Check
			if (state.isTransitioning) {
				console.warn("you are transitioning");
				return;
			}
			
			if (toRoom === state.currentRoom) {
				console.warn("you are in the same room");
				return;
			}
			// 1. Far partire il fade nero (impostare `isTransitioning = true`).
			state.isTransitioning = true;
			
			// 2. Aspettare `FADE_MS` millisecondi.
			await new Promise((r) => setTimeout(r, FADE_MS));
			
			// 3. Cambiare `currentRoom` e `pendingSpawn`.
			state = {
				...state,
				currentRoom: toRoom,
				pendingSpawn: toSpawn
			}
			
			// 4. Aspettare un altro `FADE_MS` (cosicché si veda anche il fade-from-black).
			await new Promise((r) => setTimeout(r, FADE_MS));
			
			// 5. Tornare giocabile (`isTransitioning = false`).
			state.isTransitioning = false;

			void toRoom;
			void toSpawn;
		}
	};
}

export const gameStore = createGameStore();
export { FADE_MS };
