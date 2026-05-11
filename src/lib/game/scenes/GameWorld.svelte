<script lang="ts">
	import { gameStore } from '$lib/game/stores/game.svelte';
	import OfficeRoom from '$lib/game/rooms/OfficeRoom.svelte';
	import CorridorRoom from '$lib/game/rooms/CorridorRoom.svelte';
	import SfogatoioRoom from '$lib/game/rooms/SfogatoioRoom.svelte';
</script>

{#if gameStore.value.currentRoom === 'office'}
	<OfficeRoom />
{:else if gameStore.value.currentRoom === 'corridor'}
	<CorridorRoom />
{:else if gameStore.value.currentRoom === 'sfogatoio'}
	<SfogatoioRoom />
{/if}
