# Three.js — Technical Overview (in the context of `starship-run`)

This document briefly explains the Three.js concepts used in the `starship-run` mini-game, mapping each abstraction to the file where it is exercised.

## What is Three.js?

Three.js is a high-level JavaScript library that wraps **WebGL** to render real-time 3D graphics in a browser. It hides the GLSL/shader plumbing behind an object-oriented API while still letting you reach down to raw vertex buffers when you need performance.

A Three.js application always revolves around three core objects:

| Object       | Purpose                                                | Used in              |
|--------------|--------------------------------------------------------|----------------------|
| `Scene`      | The root of the 3D world (a tree of objects).          | `game.ts:111`        |
| `Camera`     | Defines what is visible (here `PerspectiveCamera`).    | `game.ts:116`        |
| `WebGLRenderer` | Rasterizes the scene from the camera's POV to a `<canvas>`. | `game.ts:100` |

Every frame the loop calls `renderer.render(scene, camera)` — that's the whole rendering contract.

## The Render Loop

Three.js does **not** ship its own animation loop. The project uses `requestAnimationFrame` (`game.ts:198-290`) to schedule a `loop()` method that:

1. Advances game state (moves obstacles, ground segments, stars).
2. Updates the character's transforms.
3. Calls `this.renderer.render(this.scene, this.camera)`.
4. Re-schedules itself.

This keeps frame production aligned with the browser's vsync.

## The Scene Graph

A `Scene` is a directed tree of `Object3D`s. Children inherit the parent's transformation matrix, which is how the character's body parts are animated cheaply:

```
character (Group)
 ├── head (Group)
 │    ├── face   (Mesh — Box)
 │    └── hair   (Mesh — Box)
 ├── torso       (Mesh — Box)
 ├── leftArm  (Group) → leftLowerArm (Group)
 ├── rightArm (Group) → rightLowerArm (Group)
 ├── leftLeg  (Group) → leftLowerLeg (Group)
 └── rightLeg (Group) → rightLowerLeg (Group)
```

See `character.ts:80-127`. Rotating `leftArm.rotation.x` automatically transforms `leftLowerArm` with it — that is what produces the running animation in `character.ts:200-219`, all from simple sinusoidal angle updates.

## Geometry, Material, Mesh

A renderable object is the triplet **Geometry + Material → Mesh**:

- **Geometry** — vertex/normal/UV buffers describing shape.
- **Material** — how those vertices are shaded (color, lighting model).
- **Mesh** — binds the two and adds a transform (`position`, `rotation`, `scale`).

The codebase shows three geometry strategies:

1. **Primitives** — `BoxGeometry`, `CylinderGeometry`, `IcosahedronGeometry` for game pieces (`ui-utils.ts:62`, `asteroid.ts:18`).
2. **Per-vertex perturbation** — `asteroid.ts:21-28` reads `geom.attributes.position.array` (a `Float32Array`) and jitters each `(x, y, z)` triple to give every asteroid an irregular silhouette, then calls `computeVertexNormals()` so lighting reacts correctly to the new shape.
3. **Raw `BufferGeometry`** — `game.ts:462-475` creates 10,000 stars by uploading a single `Float32BufferAttribute` of positions; rendered as `THREE.Points` with `PointsMaterial`. This bypasses per-object overhead — one draw call for 10k points.

### Materials in use
- `MeshPhongMaterial` with `flatShading: true` for the low-poly look (`ui-utils.ts:64`, `asteroid.ts:31`).
- `PointsMaterial` for the starfield (`game.ts:463`).

Phong materials require a light source to be visible — supplied here by `HemisphereLight` (`game.ts:129`), which gives a soft sky/ground gradient illumination without per-pixel cost.

## Camera & Projection

`PerspectiveCamera(fov, aspect, near, far)` (`game.ts:116`) defines a view frustum:
- **fov: 60°** — vertical field of view.
- **aspect** — recomputed on resize (`game.ts:612-616`) by also calling `camera.updateProjectionMatrix()`, otherwise the image stretches.
- **near/far: 1 / 120000** — clipping range; objects outside are not drawn.

The camera is placed behind and above the runner (`position.set(0, 1500, -2000)`) and aimed forward into the world with `lookAt(0, 600, -5000)`.

## Atmosphere — Fog

`scene.fog = new THREE.Fog(0xFFFFFF, 1, this.fogDistance)` (`game.ts:113`) blends faraway geometry into the background color. This both hides the spawn point of new ground segments at the horizon and signals difficulty: `calculateFogDistance()` shrinks `fogDistance` as the player advances, narrowing visibility.

## Shadows

Shadows are opt-in:
- The renderer enables them: `renderer.shadowMap.enabled = true` (`game.ts:109`).
- Each mesh marks itself as caster/receiver: `castShadow = true; receiveShadow = true` (`ui-utils.ts:69-70`, `asteroid.ts:40-41`).

(In this scene the `HemisphereLight` does not actually cast shadows — only directional/spot/point lights do — so the flags are wired but have no visible effect. That is a deliberate trade-off for performance.)

## Collision Detection

Three.js has no physics engine. The project does AABB checks by hand using `mesh.position` and a manual size estimate (`asteroid.ts:52-69`, `groundsegment.ts:16-38`). Three.js exposes `Box3.setFromObject(mesh)` for the same job, but custom math is faster when bounds are known a priori.

## Resource Lifecycle

To keep memory bounded, the loop continuously:
- Pushes meshes forward in Z (`mesh.position.z += 100`).
- Filters out anything past the camera (`mesh.position.z < 0`).
- Calls `this.scene.remove(obj.mesh)` when destroying obstacles (`game.ts:602-606`).

Note: a fully correct cleanup also disposes of `geometry.dispose()` and `material.dispose()` to free GPU memory — useful to add if the game runs for very long sessions.

## Summary

Three.js gives you four primitives to think with — **scene graph, camera, geometry+material, light** — and a single `render(scene, camera)` call. Everything else (the running gait, the procedural asteroids, the depth-fading starfield, the lane-switch animation) is built by composing these primitives and updating their transforms inside a `requestAnimationFrame` loop.
