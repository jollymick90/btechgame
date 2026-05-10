<script lang="ts">
    import { T } from '@threlte/core';

    type Props = { size?: number; height?: number; thickness?: number, color?: string, colorFoor?: string };
    const { size = 40, height = 4,  thickness = 1, color = '#8b6f47', colorFoor = '#006f47' }: Props = $props();
    const half = $derived(size / 2);

</script>

<!-- NORD -->
<T.Mesh position={[0, height / 2, -half]} receiveShadow>
    <T.BoxGeometry args={[size, height, thickness]} />
    <T.MeshStandardMaterial color={color} side={2} />
</T.Mesh>

<!-- SUD -->
<T.Mesh position={[0, height / 2, half]} receiveShadow>
    <T.BoxGeometry args={[size, height, thickness]} />
    <T.MeshStandardMaterial color={color} side={2} />
</T.Mesh>

<!-- EST -->
<T.Mesh position={[half, height / 2, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow >
    <T.BoxGeometry args={[size, height, thickness]} />
    <T.MeshStandardMaterial color={color} side={2} />
</T.Mesh>

<!-- OVEST -->
<T.Mesh position={[-half, height / 2, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
    <T.BoxGeometry args={[size, height, thickness]} />
    <T.MeshStandardMaterial color={color} side={2} />
</T.Mesh>

<!-- FLOOR -->
<T.Mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow >
    <T.PlaneGeometry args={[size, size]} />
    <T.MeshStandardMaterial color={colorFoor} side={2} />
</T.Mesh>

<!-- ROOT -->
<!-- <T.Mesh position={[0, height, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow >
    <T.PlaneGeometry args={[size, size]} />
    <T.MeshStandardMaterial color={color} side={2} />
</T.Mesh> -->