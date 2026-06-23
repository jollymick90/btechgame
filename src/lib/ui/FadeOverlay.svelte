<script lang="ts">
	import { gameStore } from '$lib/game/stores/game.svelte';
</script>

<div class="fade" class:visible={gameStore.value.isTransitioning} aria-hidden="true"></div>

<style>
	.fade {
		position: fixed;
		inset: 0;
		background: black;
		opacity: 0;
		pointer-events: none;
		transition: opacity 300ms ease-in-out;
		z-index: 50;
	}
	.fade.visible {
		opacity: 1;
	}
</style>
