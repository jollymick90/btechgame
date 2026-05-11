import * as THREE from 'three';

export function sinusoid(
	frequency: number,
	minimum: number,
	maximum: number,
	phaseDegrees: number,
	time: number,
): number {
	const amplitude = 0.5 * (maximum - minimum);
	const angularFrequency = 2 * Math.PI * frequency;
	const phaseRadians = (phaseDegrees * Math.PI) / 180;
	const offset = amplitude * Math.sin(angularFrequency * time + phaseRadians);
	const average = (minimum + maximum) / 2;
	return average + offset;
}

export function createGroup(x: number, y: number, z: number): THREE.Group {
	const group = new THREE.Group();
	group.position.set(x, y, z);
	return group;
}

export function createBox(
	dx: number,
	dy: number,
	dz: number,
	color: number,
	x: number,
	y: number,
	z: number,
	flatShading = true,
): THREE.Mesh {
	const geometry = new THREE.BoxGeometry(dx, dy, dz);
	const material = new THREE.MeshPhongMaterial({ color, flatShading });
	const mesh = new THREE.Mesh(geometry, material);
	mesh.castShadow = true;
	mesh.receiveShadow = true;
	mesh.position.set(x, y, z);
	return mesh;
}
