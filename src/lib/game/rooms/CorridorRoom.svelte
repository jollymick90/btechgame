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
