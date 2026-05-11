import * as THREE from 'three';
import { createBox, createGroup, sinusoid } from './utils';

export const CharacterPalette = {
	brown: 0x59332e,
	white: 0xd8d0d1,
	peach: 0xffdab9,
	blue: 0x1560bd,
	yellow: 0xffff00,
	olive: 0x556b2f,
	black: 0x000000,
	cherry: 0xe35d6a,
	grey: 0x696969,
	brownDark: 0x23190f,
	green: 0x669900,
} as const;

export interface CharacterConfig {
	skinColor?: number;
	hairColor?: number;
	shirtColor?: number;
	shortsColor?: number;
	scale?: number;
	stepFreq?: number;
}

// Internal unit total height is ~750. Default scale yields ~1.5 world units.
const DEFAULT_SCALE = 0.002;
// Lift the body so the outer group's y=0 coincides with the feet.
const FEET_OFFSET = 430;

export class Character {
	readonly group: THREE.Group;

	private bodyGroup: THREE.Group;
	private head: THREE.Group;
	private torso: THREE.Mesh;
	private leftArm: THREE.Group;
	private rightArm: THREE.Group;
	private leftLowerArm: THREE.Group;
	private rightLowerArm: THREE.Group;
	private leftLeg: THREE.Group;
	private rightLeg: THREE.Group;
	private leftLowerLeg: THREE.Group;
	private rightLowerLeg: THREE.Group;

	private stepFreq: number;
	private walkTime = 0;
	private walking = false;

	constructor(config: CharacterConfig = {}) {
		const {
			skinColor = CharacterPalette.peach,
			hairColor = CharacterPalette.brownDark,
			shirtColor = CharacterPalette.blue,
			shortsColor = CharacterPalette.olive,
			scale = DEFAULT_SCALE,
			stepFreq = 2,
		} = config;

		this.stepFreq = stepFreq;

		const face = createBox(100, 100, 60, skinColor, 0, 0, 0);
		const hair = createBox(105, 20, 65, hairColor, 0, 50, 0);
		this.head = createGroup(0, 260, -25);
		this.head.add(face);
		this.head.add(hair);

		this.torso = createBox(150, 190, 40, shirtColor, 0, 100, 0);

		this.leftLowerArm = this.createLimb(20, 120, 30, skinColor, 0, -170, 0);
		this.leftArm = this.createLimb(30, 140, 40, skinColor, -100, 190, -10);
		this.leftArm.add(this.leftLowerArm);

		this.rightLowerArm = this.createLimb(20, 120, 30, skinColor, 0, -170, 0);
		this.rightArm = this.createLimb(30, 140, 40, skinColor, 100, 190, -10);
		this.rightArm.add(this.rightLowerArm);

		this.leftLowerLeg = this.createLimb(40, 200, 40, skinColor, 0, -200, 0);
		this.leftLeg = this.createLimb(50, 170, 50, shortsColor, -50, -10, 30);
		this.leftLeg.add(this.leftLowerLeg);

		this.rightLowerLeg = this.createLimb(40, 200, 40, skinColor, 0, -200, 0);
		this.rightLeg = this.createLimb(50, 170, 50, shortsColor, 50, -10, 30);
		this.rightLeg.add(this.rightLowerLeg);

		this.bodyGroup = new THREE.Group();
		this.bodyGroup.position.y = FEET_OFFSET;
		this.bodyGroup.add(this.head);
		this.bodyGroup.add(this.torso);
		this.bodyGroup.add(this.leftArm);
		this.bodyGroup.add(this.rightArm);
		this.bodyGroup.add(this.leftLeg);
		this.bodyGroup.add(this.rightLeg);

		this.group = new THREE.Group();
		this.group.add(this.bodyGroup);
		this.group.scale.setScalar(scale);
	}

	private createLimb(
		dx: number,
		dy: number,
		dz: number,
		color: number,
		x: number,
		y: number,
		z: number,
	): THREE.Group {
		const limb = createGroup(x, y, z);
		const offset = -1 * (Math.max(dx, dz) / 2 + dy / 2);
		limb.add(createBox(dx, dy, dz, color, 0, offset, 0));
		return limb;
	}

	setWalking(walking: boolean) {
		if (this.walking === walking) return;
		this.walking = walking;
		if (!walking) {
			this.walkTime = 0;
			this.resetPose();
		}
	}

	// Default forward (rotation.y = 0) is -Z, so we offset by π to map (dx, dz) to a Y rotation.
	faceMovement(dx: number, dz: number) {
		if (dx === 0 && dz === 0) return;
		this.group.rotation.y = Math.atan2(dx, dz) + Math.PI;
	}

	update(delta: number) {
		if (!this.walking) return;
		this.walkTime += delta;
		const t = this.walkTime;
		const deg = Math.PI / 180;

		this.bodyGroup.position.y =
			FEET_OFFSET + sinusoid(2 * this.stepFreq, 0, 20, 0, t);

		this.head.rotation.x = sinusoid(2 * this.stepFreq, -10, -5, 0, t) * deg;
		this.torso.rotation.x = sinusoid(2 * this.stepFreq, -10, -5, 180, t) * deg;
		this.leftArm.rotation.x = sinusoid(this.stepFreq, -70, 50, 180, t) * deg;
		this.rightArm.rotation.x = sinusoid(this.stepFreq, -70, 50, 0, t) * deg;
		this.leftLowerArm.rotation.x = sinusoid(this.stepFreq, 70, 140, 180, t) * deg;
		this.rightLowerArm.rotation.x = sinusoid(this.stepFreq, 70, 140, 0, t) * deg;
		this.leftLeg.rotation.x = sinusoid(this.stepFreq, -20, 80, 0, t) * deg;
		this.rightLeg.rotation.x = sinusoid(this.stepFreq, -20, 80, 180, t) * deg;
		this.leftLowerLeg.rotation.x = sinusoid(this.stepFreq, -130, 5, 240, t) * deg;
		this.rightLowerLeg.rotation.x = sinusoid(this.stepFreq, -130, 5, 60, t) * deg;
	}

	private resetPose() {
		this.bodyGroup.position.y = FEET_OFFSET;
		this.head.rotation.x = 0;
		this.torso.rotation.x = 0;
		this.leftArm.rotation.x = 0;
		this.rightArm.rotation.x = 0;
		this.leftLowerArm.rotation.x = 0;
		this.rightLowerArm.rotation.x = 0;
		this.leftLeg.rotation.x = 0;
		this.rightLeg.rotation.x = 0;
		this.leftLowerLeg.rotation.x = 0;
		this.rightLowerLeg.rotation.x = 0;
	}

	dispose() {
		this.group.traverse((obj) => {
			if (obj instanceof THREE.Mesh) {
				obj.geometry.dispose();
				const mat = obj.material as THREE.Material | THREE.Material[];
				if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
				else mat.dispose();
			}
		});
	}
}
