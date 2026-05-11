<script lang="ts">
	import { Canvas } from '@threlte/core';
	import GameWorld from '$lib/game/scenes/GameWorld.svelte';
	import DialogBox from '$lib/ui/DialogBox.svelte';
	import FadeOverlay from '$lib/ui/FadeOverlay.svelte';
	import { onMount } from 'svelte';
	import { checkAIStatus, type AIStatus } from '$lib/ai/chrome-ai';

	let aiStatus = $state<AIStatus | null>(null);
	onMount(async () => {
		aiStatus = await checkAIStatus();
	});
</script>

<svelte:head>
	<title>BacaroTech — Prototipo</title>
</svelte:head>

<div class="hud">
	<div class="hint">WASD per muoverti · <b>E</b> vicino a un NPC per parlare</div>
	{#if aiStatus}
		<div class="ai-status" data-kind={aiStatus.kind}>
			AI: {aiStatus.kind}{aiStatus.kind === 'unsupported' ? ` — ${aiStatus.reason}` : ''}
		</div>
	{/if}
</div>

<div class="canvas">
	<Canvas>
		<GameWorld />
	</Canvas>
</div>

<FadeOverlay />
<DialogBox />

<style>
	:global(body),
	:global(html) {
		margin: 0;
		padding: 0;
		height: 100%;
		background: #1a1a1a;
	}
	.canvas {
		position: fixed;
		inset: 0;
	}
	.hud {
		position: fixed;
		top: 16px;
		left: 16px;
		z-index: 10;
		font-family: 'Courier New', monospace;
		color: white;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.hint {
		background: rgba(0, 0, 0, 0.6);
		padding: 8px 12px;
		border-radius: 4px;
	}
	.ai-status {
		padding: 6px 10px;
		border-radius: 4px;
		font-size: 12px;
		background: rgba(0, 0, 0, 0.6);
	}
	.ai-status[data-kind='available'] {
		color: #4ade80;
	}
	.ai-status[data-kind='unsupported'] {
		color: #f87171;
	}
	.ai-status[data-kind='downloadable'],
	.ai-status[data-kind='downloading'] {
		color: #fbbf24;
	}
</style>
