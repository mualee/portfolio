// @ts-nocheck
"use client";

import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const path = (name) => `/textures/sprites/${name}.png`;
const asColor = (textures) => {
	for (const t of [textures].flat()) t.colorSpace = THREE.SRGBColorSpace;
};

/** December and January, by the visitor's own clock. */
export const isSnowSeason = (date = new Date()) => [11, 0].includes(date.getMonth());

/** Points spread evenly in a box, always the same for a given seed. */
function cloud(count, [width, height, near, far], seed, skip) {
	const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
	const positions = [];
	while (positions.length < count * 3) {
		const x = (rnd() - 0.5) * width;
		const y = (rnd() - 0.5) * height;
		const z = near + rnd() * (far - near);
		if (!skip?.(x, z)) positions.push(x, y, z);
	}
	return new Float32Array(positions);
}

// The hue walks the colour wheel once every 20 seconds, as in the originals.
const hue = (offset, still) => (offset + (still ? 0 : Date.now() * 0.00005)) % 1;

/** After three.js "points / billboards": discs that always face the camera. */
function Billboards({ wide, still, cardX }) {
	const material = useRef(null);
	const disc = useTexture(path("disc"), asColor);
	const positions = useMemo(
		() =>
			cloud(wide ? 2400 : 1000, wide ? [20, 11, 6, -14] : [7, 11, 2, -14], 20, (x, z) =>
				// Keep the space in front of the card clear.
				wide && z > -1 && Math.abs(x - cardX) < 1.6,
			),
		[wide, cardX],
	);

	useFrame(() => material.current.color.setHSL(hue(0, still), 0.5, 0.5));

	return (
		<points frustumCulled={false} key={positions.length + cardX}>
			<bufferGeometry>
				<bufferAttribute attach="attributes-position" args={[positions, 3]} />
			</bufferGeometry>
			<pointsMaterial ref={material} size={0.75} map={disc} alphaTest={0.5} transparent />
		</points>
	);
}

// [hue, saturation, texture, size, turns], after the original's parameters.
// Sizes stay larger than the 3D offset between the eyes, or flakes split in two.
const FLAKES = [
	[1.0, 0.2, 2, 0.8, 1],
	[0.95, 0.1, 3, 0.65, 2],
	[0.9, 0.05, 1, 0.5, 3],
	[0.85, 0, 5, 0.42, 4],
	[0.8, 0, 4, 0.34, -5],
];

/** After three.js "points / sprites": five layers of turning snowflakes. */
function Snow({ wide, still, dark }) {
	const layers = useRef([]);
	const textures = useTexture(FLAKES.map(([, , n]) => path(`snowflake${n}`)), asColor);
	const clouds = useMemo(
		() => FLAKES.map((_, i) => cloud(wide ? 1500 : 900, [24, 11, 12, -12], 7 + i * 13)),
		[wide],
	);

	useFrame(() => {
		const time = still ? 0 : Date.now() * 0.00005;
		FLAKES.forEach(([h, s, , , turns], i) => {
			const layer = layers.current[i];
			layer.rotation.y = i + time * turns;
			layer.material.color.setHSL(hue(h, still), s, dark ? 0.85 : 0.4);
		});
	});

	return FLAKES.map(([, , , size], i) => (
		<points key={i} ref={(el) => void (layers.current[i] = el)} frustumCulled={false}>
			<bufferGeometry>
				<bufferAttribute attach="attributes-position" args={[clouds[i], 3]} />
			</bufferGeometry>
			{/* The textures are white on black. Added light works on a dark page;
			    on a white one the same picture is used as the opacity instead. */}
			<pointsMaterial
				key={String(dark)}
				size={size}
				map={dark ? textures[i] : null}
				alphaMap={dark ? null : textures[i]}
				blending={dark ? THREE.AdditiveBlending : THREE.NormalBlending}
				depthWrite={false}
				transparent
			/>
		</points>
	));
}

export function Particles(props) {
	return isSnowSeason() ? <Snow {...props} /> : <Billboards {...props} />;
}
