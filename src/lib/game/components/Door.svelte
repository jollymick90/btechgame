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
		// vedi Task 2 nel plan: docs/superpowers/plans/2026-05-11-multi-room-system.md
		// Chiama gameStore.requestTransition(toRoom, toSpawn) con eventuale cooldown
		void label;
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
