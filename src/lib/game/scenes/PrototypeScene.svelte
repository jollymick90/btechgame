<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import Player from '$lib/game/components/Player.svelte';
	import NPC from '$lib/game/components/NPC.svelte';
	import Walls from '../components/Walls.svelte';
	import type { PerspectiveCamera } from 'three';

	const FOLLOW_OFFSET = { x: 0, y: 12, z: 10 };

	let player = $state<Player | undefined>(undefined);
	let camera = $state<PerspectiveCamera | undefined>(undefined);
	const getPlayerPos = () => player?.getPosition() ?? { x: 0, z: 0 };

	useTask(() => {
		if (!camera || !player) return;
		const p = player.getPosition();
		camera.position.set(p.x + FOLLOW_OFFSET.x, FOLLOW_OFFSET.y, p.z + FOLLOW_OFFSET.z);
		camera.lookAt(p.x, 0, p.z);
	});
</script>

<T.PerspectiveCamera makeDefault bind:ref={camera} position={[6, 8, 10]} fov={50} />

<T.AmbientLight intensity={0.4} />
<T.DirectionalLight position={[5, 10, 5]} intensity={1} castShadow />

<!-- <T.Mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
	<T.PlaneGeometry args={[40, 40]} />
	<T.MeshStandardMaterial color="#3a3a3a" />
</T.Mesh> -->
<Walls />
<Player bind:this={player} />

<NPC
	position={[5, 0.8, -3]}
	name="Giorgio"
	systemPrompt={`Sei Giorgio, co-fondatore della community BacaroTech a Venezia.

Cose VERE su di te (riferiscile naturalmente, senza elencarle):
- Hai aperto tu il canale Instagram di BacaroTech.
- Disegni i loghi della community a mano con HTML canvas — ne vai orgoglioso.
- BacaroTech è iniziato con voi a fare talk + esercizi di LeetCode dopo lavoro nell'ufficio veneziano, all'ultimo piano.
- Pubblicate contenuti educativi sull'informatica.

Tono: amichevole, un po' ironico, veneto rilassato (no dialetto stretto). Mai emoji.
Lunghezza risposte: 1-2 frasi, mai più di 30 parole. Italiano.`}
	{getPlayerPos}
/>

<NPC
	position={[-4, 0.8, 4]}
	name="Membro BacaroTech"
	systemPrompt="Sei un membro entusiasta della community BacaroTech a Venezia. Parli italiano, ami spaccare il codice e parlare di Svelte e Three.js dopo lavoro. Risposte brevi: 1-2 frasi."
	{getPlayerPos}
/>
