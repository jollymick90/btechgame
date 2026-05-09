<script lang="ts">
	import { dialogStore } from '$lib/game/stores/dialog.svelte';

	const state = $derived(dialogStore.value);
</script>

{#if state.kind === 'open'}
	<div class="dialog-box" role="dialog" aria-live="polite">
		<div class="speaker">{state.speaker}</div>
		<div class="text">
			{#if state.loading}
				<span class="loading">…</span>
			{:else}
				{state.text}
			{/if}
		</div>
		<button class="close" onclick={() => dialogStore.close()}>
			[premi per chiudere]
		</button>
	</div>
{/if}

<style>
	.dialog-box {
		position: fixed;
		bottom: 24px;
		left: 50%;
		transform: translateX(-50%);
		width: min(720px, 92vw);
		background: #f8f4e8;
		border: 4px solid #1a1a1a;
		border-radius: 8px;
		padding: 16px 20px;
		font-family: 'Courier New', monospace;
		font-size: 18px;
		color: #1a1a1a;
		box-shadow: 0 8px 0 rgba(0, 0, 0, 0.6);
	}
	.speaker {
		font-weight: bold;
		margin-bottom: 8px;
		color: #2563eb;
	}
	.text {
		min-height: 48px;
		line-height: 1.5;
	}
	.loading {
		letter-spacing: 4px;
		animation: pulse 1s infinite;
	}
	@keyframes pulse {
		50% {
			opacity: 0.3;
		}
	}
	.close {
		margin-top: 12px;
		background: none;
		border: none;
		font-family: inherit;
		font-size: 14px;
		color: #555;
		cursor: pointer;
		text-decoration: underline;
	}
</style>
