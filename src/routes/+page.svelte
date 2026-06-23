<svelte:head><title>BacaroTech Game</title></svelte:head>

<main>
	<h1>🍷 BacaroTech Game</h1>
	<p>Un piccolo gioco web sulla community BacaroTech — progetto per imparare Three.js e lo sviluppo di videogiochi.</p>
	<a href="/prototype">→ Entra nel gioco</a>
</main>

<style>
	main {
		font-family: 'Courier New', monospace;
		max-width: 600px;
		margin: 80px auto;
		padding: 24px;
		color: #f8f4e8;
		background: #1a1a1a;
		min-height: 100vh;
	}
	h1 {
		font-size: 36px;
	}
	a {
		display: inline-block;
		margin-top: 24px;
		padding: 12px 20px;
		background: #2563eb;
		color: white;
		text-decoration: none;
		border-radius: 4px;
	}
	:global(body),
	:global(html) {
		margin: 0;
		background: #1a1a1a;
	}
</style>
