<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import { onDestroy } from 'svelte';
	import { Character, CharacterPalette } from '$lib/game/character/Character';
	import { gameStore } from '$lib/game/stores/game.svelte';

	const SPEED = 4;

	type Props = {
		getSpawn?: (spawnId: string) => { x: number; z: number };
	};
	let { getSpawn }: Props = $props();

	const character = new Character({
		skinColor: CharacterPalette.peach,
		hairColor: CharacterPalette.brownDark,
		shirtColor: CharacterPalette.blue,
		shortsColor: CharacterPalette.olive,
	});

	function initialPosition() {
		const spawnId = gameStore.value.pendingSpawn;
		return getSpawn?.(spawnId) ?? { x: 0, z: 0 };
	}
	let position = $state(initialPosition());
	const keys = new Set<string>();

	$effect(() => {
		const down = (e: KeyboardEvent) => keys.add(e.key.toLowerCase());
		const up = (e: KeyboardEvent) => keys.delete(e.key.toLowerCase());
		window.addEventListener('keydown', down);
		window.addEventListener('keyup', up);
		return () => {
			window.removeEventListener('keydown', down);
			window.removeEventListener('keyup', up);
		};
	});

	useTask((delta) => {
		let dx = 0;
		let dz = 0;
		if (keys.has('w') || keys.has('arrowup')) dz -= 1;
		if (keys.has('s') || keys.has('arrowdown')) dz += 1;
		if (keys.has('a') || keys.has('arrowleft')) dx -= 1;
		if (keys.has('d') || keys.has('arrowright')) dx += 1;

		const moving = dx !== 0 || dz !== 0;
		if (moving) {
			const len = Math.hypot(dx, dz);
			const nx = dx / len;
			const nz = dz / len;
			position.x += nx * SPEED * delta;
			position.z += nz * SPEED * delta;
			character.faceMovement(nx, nz);
		}

		character.setWalking(moving);
		character.update(delta);
	});

	onDestroy(() => character.dispose());

	export function getPosition() {
		return position;
	}
</script>

<T is={character.group} position={[position.x, 0, position.z]} />
