<script lang="ts">
	import { T } from '@threlte/core';
	import { OrbitControls } from '@threlte/extras';
	import Player from '$lib/game/components/Player.svelte';
	import NPC from '$lib/game/components/NPC.svelte';

	let player = $state<Player | undefined>(undefined);
	const getPlayerPos = () => player?.getPosition() ?? { x: 0, z: 0 };
</script>

<T.PerspectiveCamera makeDefault position={[6, 8, 10]} fov={50}>
	<OrbitControls target={[0, 0, 0]} enablePan={false} />
</T.PerspectiveCamera>

<T.AmbientLight intensity={0.4} />
<T.DirectionalLight position={[5, 10, 5]} intensity={1} castShadow />

<T.Mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
	<T.PlaneGeometry args={[40, 40]} />
	<T.MeshStandardMaterial color="#3a3a3a" />
</T.Mesh>

<Player bind:this={player} />

<NPC
	position={[5, 0.8, -3]}
	name="Giorgio"
	systemPrompt="Sei Giorgio, co-fondatore della community tech BacaroTech a Venezia. Parli italiano, sei amichevole e un po' ironico. Le risposte sono brevi: 1-2 frasi."
	{getPlayerPos}
/>

<NPC
	position={[-4, 0.8, 4]}
	name="Speaker DevFest"
	systemPrompt="Sei uno speaker tech a una conferenza italiana (DevFest Vicenza). Sei entusiasta, parli italiano, ami parlare di Svelte e Three.js. Risposte brevi: 1-2 frasi."
	{getPlayerPos}
/>
