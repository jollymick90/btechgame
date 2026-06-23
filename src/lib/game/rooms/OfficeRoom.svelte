<script lang="ts">
	import RoomShell from '$lib/game/components/RoomShell.svelte';
	import NPC from '$lib/game/components/NPC.svelte';
	import Door from '$lib/game/components/Door.svelte';
	import type { SpawnMap } from '$lib/game/rooms/types';

	// Convenzione: il nome dello spawn dice DA DOVE arrivi.
	export const SPAWNS: SpawnMap = {
		start: { x: 0, z: 0 }, // primo caricamento del gioco
		fromCorridor: { x: 0, z: 10 } // tornato dal corridoio: atterri a sud, lontano dalla porta nord
	};

	function getSpawn(id: string) {
		return SPAWNS[id] ?? SPAWNS.start;
	}
</script>

<RoomShell size={30} wallColor="#8b6f47" floorColor="#3a6f3a" {getSpawn}>
	{#snippet children({ getPlayerPos })}
		<NPC
			position={[5, 0, -3]}
			name="Giorgio"
			systemPrompt={`Sei Giorgio, co-fondatore di BacaroTech. Sei "il Designer": hai aperto il canale Instagram nel 2023 e disegnavi i loghi a canvas. Parli in italiano, tono affettuoso e un po' nerd, frasi brevi.`}
			{getPlayerPos}
		/>
		<Door
			position={[0, 0.05, -13]}
			label="Corridoio"
			toRoom="corridor"
			toSpawn="fromOffice"
			{getPlayerPos}
		/>
	{/snippet}
</RoomShell>
