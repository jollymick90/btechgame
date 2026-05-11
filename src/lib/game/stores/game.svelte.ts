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
			// 3 tradeoff da considerare (race, stessa stanza, ordine update)
			void toRoom;
			void toSpawn;
		}
	};
}

export const gameStore = createGameStore();
export { FADE_MS };
