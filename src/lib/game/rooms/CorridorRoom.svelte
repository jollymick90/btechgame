<script lang="ts">
	import RoomShell from '$lib/game/components/RoomShell.svelte';
	import NPC from '$lib/game/components/NPC.svelte';
	import Door from '$lib/game/components/Door.svelte';
	import type { SpawnMap } from '$lib/game/rooms/types';

	// Crocevia: due porte. Spawn a sud se vieni dall'ufficio, a nord se vieni dallo sfogatoio.
	export const SPAWNS: SpawnMap = {
		fromOffice: { x: 0, z: 10 }, // entri dal lato ufficio (porta sud)
		fromSfogatoio: { x: 0, z: -10 } // entri dal lato sfogatoio (porta nord)
	};

	function getSpawn(id: string) {
		return SPAWNS[id] ?? SPAWNS.fromOffice;
	}
</script>

<RoomShell size={30} wallColor="#6b6b6b" floorColor="#4a4a4a" {getSpawn}>
	{#snippet children({ getPlayerPos })}
		<NPC
			position={[6, 0, 0]}
			name="Il Custode"
			systemPrompt={`Sei il custode del corridoio dell'ufficio BacaroTech. Indichi alle persone dove andare con entusiasmo. Parli in italiano, frasi brevi e gentili.`}
			{getPlayerPos}
		/>
		<Door
			position={[0, 0.05, 13]}
			label="Ufficio"
			toRoom="office"
			toSpawn="fromCorridor"
			{getPlayerPos}
		/>
		<Door
			position={[0, 0.05, -13]}
			label="Sfogatoio"
			toRoom="sfogatoio"
			toSpawn="fromCorridor"
			{getPlayerPos}
		/>
	{/snippet}
</RoomShell>
