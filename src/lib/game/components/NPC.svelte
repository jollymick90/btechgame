<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import { dialogStore } from '$lib/game/stores/dialog.svelte';
	import { createNPCSession, checkAIStatus } from '$lib/ai/chrome-ai';
	import { Character, CharacterPalette } from '$lib/game/character/Character';


	type Props = {
		position: [number, number, number];
		name: string;
		systemPrompt: string;
		getPlayerPos: () => { x: number; z: number };
	};
	let { position, name, systemPrompt, getPlayerPos }: Props = $props();

	let interactionRange = $state(false);
	let busy = false;

	const character = new Character({
		skinColor: CharacterPalette.blue,
		hairColor: CharacterPalette.cherry,
		shirtColor: CharacterPalette.white,
		shortsColor: CharacterPalette.white
	});

	useTask(() => {
		const p = getPlayerPos();
		const dx = p.x - position[0];
		const dz = p.z - position[2];
		const dist = Math.sqrt(dx * dx + dz * dz);
		interactionRange = dist < 2.5;
	});

	$effect(() => {
		const onKey = async (e: KeyboardEvent) => {
			if (e.key.toLowerCase() !== 'e' || !interactionRange || busy) return;
			busy = true;
			dialogStore.setLoading(name);

			const status = await checkAIStatus();
			if (status.kind !== 'available') {
				dialogStore.setText(
					`[fallback] Ciao, sono ${name}. ` +
						`Chrome Built-in AI non è disponibile (${status.kind}).`
				);
				busy = false;
				return;
			}

			try {
				const session = await createNPCSession(systemPrompt);
				if (!session) throw new Error('session null');
				const reply = await session.prompt(
					'Saluta il giocatore con una frase breve, in italiano, in carattere.'
				);
				dialogStore.setText(reply);
				session.destroy();
			} catch (err) {
				dialogStore.setText(`[errore AI] ${String(err)}`);
			} finally {
				busy = false;
			}
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	});
</script>

<!-- <T.Mesh {position} castShadow>
	<T.BoxGeometry args={[1, 1.6, 1]} />
	<T.MeshStandardMaterial color={interactionRange ? '#f59e0b' : '#dc2626'} />
</T.Mesh> -->
<T is={character.group} position={position}/>

{#if interactionRange}
	<T.Group position={[position[0], position[1] + 1.5, position[2]]}>
		<T.Mesh>
			<T.SphereGeometry args={[0.15, 16, 16]} />
			<T.MeshBasicMaterial color="white" />
		</T.Mesh>
	</T.Group>
{/if}
