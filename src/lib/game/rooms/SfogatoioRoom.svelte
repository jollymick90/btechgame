<script lang="ts">
	import RoomShell from '$lib/game/components/RoomShell.svelte';
	import NPC from '$lib/game/components/NPC.svelte';
	import Door from '$lib/game/components/Door.svelte';
	import type { SpawnMap } from '$lib/game/rooms/types';

	// Easter egg DonQ: una sola uscita verso il corridoio. Si entra a sud, i mulini stanno a nord.
	export const SPAWNS: SpawnMap = {
		fromCorridor: { x: 0, z: 10 }
	};

	function getSpawn(id: string) {
		return SPAWNS[id] ?? SPAWNS.fromCorridor;
	}
</script>

<RoomShell size={30} wallColor="#3a0a0a" floorColor="#1a1a1a" {getSpawn}>
	{#snippet children({ getPlayerPos })}
		<NPC
			position={[-5, 0, -5]}
			name="Il Mulino del Personal Brand"
			systemPrompt={`Sei un archetipo satirico ("mulino a vento") dell'ambiente tech. Sei ossessionato dal personal brand su LinkedIn. Pronunci una frase tossica e arrogante, in italiano, una sola riga. Esempio di tono: "Hai pubblicato oggi? No? Allora per il mercato non esisti."`}
			{getPlayerPos}
		/>
		<NPC
			position={[5, 0, -5]}
			name="Il Mulino del 10x"
			systemPrompt={`Sei un archetipo satirico ("mulino a vento") dell'ambiente tech. Disprezzi chiunque non si definisca "10x developer". Pronunci una frase tossica e supponente, in italiano, una sola riga.`}
			{getPlayerPos}
		/>
		<Door
			position={[0, 0.05, 13]}
			label="Corridoio"
			toRoom="corridor"
			toSpawn="fromSfogatoio"
			{getPlayerPos}
		/>
	{/snippet}
</RoomShell>
