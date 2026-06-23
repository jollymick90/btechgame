<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import Player from '$lib/game/components/Player.svelte';
	import Walls from '$lib/game/components/Walls.svelte';
	import type { PerspectiveCamera } from 'three';
	import type { Snippet } from 'svelte';

	type Props = {
		size?: number;
		wallColor?: string;
		floorColor?: string;
		getSpawn?: (spawnId: string) => { x: number; z: number };
		children: Snippet<[{ getPlayerPos: () => { x: number; z: number } }]>;
	};
	let {
		size = 30,
		wallColor = '#8b6f47',
		floorColor = '#006f47',
		getSpawn,
		children
	}: Props = $props();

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

<Walls {size} color={wallColor} colorFoor={floorColor} />
<Player bind:this={player} {getSpawn} />

{@render children({ getPlayerPos })}
