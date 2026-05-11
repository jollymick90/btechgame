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
