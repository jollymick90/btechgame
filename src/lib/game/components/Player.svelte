<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import type { Mesh } from 'three';

	let mesh = $state<Mesh | undefined>(undefined);
	let position = $state({ x: 0, z: 0 });
	const keys = new Set<string>();

	$effect(() => {
		const down = (e: KeyboardEvent) => keys.add(e.key.toLowerCase());
		const up = (e: KeyboardEvent) => keys.delete(e.key.toLowerCase());
		window.addEventListener('keydown', down);
		window.addEventListener('keyup', up);
		return () => {
			window.removeEventListener('keydown', down);
			window.removeEventListener('keyup', up);
		};
	});

	useTask((delta) => {
		const speed = 4 * delta;
		if (keys.has('w') || keys.has('arrowup')) position.z -= speed;
		if (keys.has('s') || keys.has('arrowdown')) position.z += speed;
		if (keys.has('a') || keys.has('arrowleft')) position.x -= speed;
		if (keys.has('d') || keys.has('arrowright')) position.x += speed;
	});

	export function getPosition() {
		return position;
	}
</script>

<T.Mesh bind:ref={mesh} position={[position.x, 0.5, position.z]} castShadow>
	<T.BoxGeometry args={[1, 1, 1]} />
	<T.MeshStandardMaterial color="#2563eb" />
</T.Mesh>
