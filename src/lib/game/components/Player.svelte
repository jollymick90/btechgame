<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import { useTexture } from '@threlte/extras';
	import { NearestFilter, type Texture } from 'three';

	const SHEET_COLS = 8;
	const SHEET_ROWS = 4;
	const FRAME_DURATION = 0.12; // secondi per frame del walk cycle
	const SPEED = 4;

	// row del spritesheet: 0=DOWN(front), 1=UP(back), 2=LEFT, 3=RIGHT
	const DIR = { DOWN: 0, UP: 1, LEFT: 2, RIGHT: 3 } as const;
	type Direction = (typeof DIR)[keyof typeof DIR];

	let position = $state({ x: 0, z: 0 });
	let direction = $state<Direction>(DIR.DOWN);
	let frame = $state(0);
	let texture = $state<Texture | undefined>(undefined);
	let frameTimer = 0;

	const keys = new Set<string>();

	useTexture('/player-tiny.png').then((tex) => {
		tex.minFilter = NearestFilter;
		tex.magFilter = NearestFilter;
		tex.repeat.set(1 / SHEET_COLS, 1 / SHEET_ROWS);
		tex.offset.set(0, (SHEET_ROWS - 1) / SHEET_ROWS);
		texture = tex;
	});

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
		const step = SPEED * delta;
		let moving = false;

		if (keys.has('w') || keys.has('arrowup')) {
			position.z -= step;
			direction = DIR.UP;
			moving = true;
		} else if (keys.has('s') || keys.has('arrowdown')) {
			position.z += step;
			direction = DIR.DOWN;
			moving = true;
		} else if (keys.has('a') || keys.has('arrowleft')) {
			position.x -= step;
			direction = DIR.LEFT;
			moving = true;
		} else if (keys.has('d') || keys.has('arrowright')) {
			position.x += step;
			direction = DIR.RIGHT;
			moving = true;
		}

		if (moving) {
			frameTimer += delta;
			if (frameTimer >= FRAME_DURATION) {
				frameTimer -= FRAME_DURATION;
				frame = (frame + 1) % SHEET_COLS;
			}
		} else {
			frame = 0;
			frameTimer = 0;
		}

		if (texture) {
			texture.offset.x = frame / SHEET_COLS;
			texture.offset.y = (SHEET_ROWS - 1 - direction) / SHEET_ROWS;
		}
	});

	export function getPosition() {
		return position;
	}
</script>

{#if texture}
	<T.Sprite position={[position.x, 0.75, position.z]} scale={[1, 1.5, 1]}>
		<T.SpriteMaterial map={texture} transparent alphaTest={0.1} />
	</T.Sprite>
{/if}
