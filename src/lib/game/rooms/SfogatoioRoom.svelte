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
