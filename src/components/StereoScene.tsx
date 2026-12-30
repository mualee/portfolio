// @ts-nocheck
"use client";

import * as THREE from "three";
import { AnaglyphEffect } from "three/examples/jsm/effects/AnaglyphEffect.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useStereo } from "@/store/stereo";

// Physics engine and card model are large, so the spheres show first.
const Card3d = lazy(() => import("./card3d"));

const CAMERA_Z = 11;
const FOV = 20;
const PAPER = { light: "#ffffff", dark: "#0d0d0d" };

function useIsDark() {
	const read = () => document.documentElement.classList.contains("dark");
	const [dark, setDark] = useState(read);
	useEffect(() => {
		const observer = new MutationObserver(() => setDark(read()));
		observer.observe(document.documentElement, { attributeFilter: ["class"] });
		return () => observer.disconnect();
	}, []);
	return dark;
}

/** Takes over r3f's render: through AnaglyphEffect when 3D is on, plain otherwise. */
function StereoRenderer() {
	const { gl, size, viewport } = useThree();
	const on = useStereo((s) => s.on);
	const effect = useRef(null);

	useEffect(() => {
		const next = new AnaglyphEffect(gl);
		effect.current = next;
		return () => {
			effect.current = null;
			next.dispose();
		};
	}, [gl]);

	useEffect(() => {
		effect.current?.setSize(size.width, size.height);
	}, [gl, size.width, size.height, viewport.dpr]);

	// Default stereo focus is 10 units; the camera sits at 11, so the card
	// lands near the screen plane while spheres sit in front of and behind it.
	useFrame(({ gl, scene, camera }) => {
		if (on && effect.current) effect.current.render(scene, camera);
		else gl.render(scene, camera);
	}, 1);
	return null;
}

function Studio({ dark }) {
	const { gl, scene } = useThree();
	useEffect(() => {
		const pmrem = new THREE.PMREMGenerator(gl);
		const env = pmrem.fromScene(new RoomEnvironment(), 0.02);
		scene.environment = env.texture;
		return () => {
			scene.environment = null;
			env.dispose();
			pmrem.dispose();
		};
	}, [gl, scene]);
	// Opaque paper: the fringes need a real colour to mix with.
	return <color attach="background" args={[dark ? PAPER.dark : PAPER.light]} />;
}

function random(seed) {
	return () => {
		seed = (seed * 16807) % 2147483647;
		return seed / 2147483647;
	};
}

/** Scatters spheres through the view, keeping them clear of the copy and the card. */
function scatter(count, aspect, wide) {
	const rnd = random(20);
	const out = [];
	for (let tries = 0; out.length < count && tries < 6000; tries++) {
		const x = rnd() * 2.3 - 1.15;
		const y = rnd() * 2.3 - 1.15;
		const z = (wide ? 4.5 : 2) - rnd() * 24;
		const half = Math.tan((FOV * Math.PI) / 360) * (CAMERA_Z - z);
		const r = 0.12 + rnd() ** 2 * 0.42;
		const rx = r / (half * aspect);
		const ry = r / half;
		const onCopy = wide ? x - rx < 0.12 && y - ry < 0.5 : y - ry < 0.12;
		const onCard = wide && Math.abs(x - 0.52) < 0.22 + rx && z > -2;
		if (onCopy || onCard) continue;
		const p = new THREE.Vector3(x * half * aspect, y * half, z);
		if (out.some((o) => o.p.distanceTo(p) < o.r + r + 0.5)) continue;
		out.push({ p, r, phase: rnd() * Math.PI * 2 });
	}
	return out;
}

function Spheres({ wide, still }) {
	const mesh = useRef(null);
	const { width, height } = useThree((s) => s.size);
	const aspect = width / height;
	const count = wide ? 90 : 40;
	const items = useMemo(() => scatter(count, aspect, wide), [count, aspect, wide]);
	const dummy = useMemo(() => new THREE.Object3D(), []);

	useFrame(({ clock }) => {
		const t = still ? 0 : clock.elapsedTime * 0.35;
		items.forEach(({ p, r, phase }, i) => {
			dummy.position.set(
				p.x + Math.cos(t + phase) * 0.12,
				p.y + Math.sin(t * 1.3 + phase) * 0.18,
				p.z,
			);
			dummy.scale.setScalar(r);
			dummy.updateMatrix();
			mesh.current.setMatrixAt(i, dummy.matrix);
		});
		mesh.current.count = items.length;
		mesh.current.instanceMatrix.needsUpdate = true;
	});

	return (
		<instancedMesh ref={mesh} args={[null, null, count]} frustumCulled={false}>
			<sphereGeometry args={[1, 40, 24]} />
			<meshStandardMaterial color="#ffffff" metalness={1} roughness={0.06} />
		</instancedMesh>
	);
}

/** Camera follows the pointer; on touch screens it sways by itself. */
function Parallax({ wide, still }) {
	useFrame(({ camera, pointer, clock }, delta) => {
		if (still) return;
		const x = wide ? pointer.x * 0.9 : Math.sin(clock.elapsedTime * 0.4) * 0.5;
		const y = wide ? pointer.y * 0.45 : 0;
		camera.position.x = THREE.MathUtils.damp(camera.position.x, x, 3, delta);
		camera.position.y = THREE.MathUtils.damp(camera.position.y, y, 3, delta);
		camera.lookAt(0, 0, 0);
	});
	return null;
}

function Card() {
	const { width, height } = useThree((s) => s.size);
	const halfWidth = Math.tan((FOV * Math.PI) / 360) * CAMERA_Z * (width / height);
	const x = halfWidth * 0.52;
	// Joints are built once from their start position, so remount when it moves.
	return <Card3d key={Math.round(x * 10)} x={x} />;
}

export default function StereoScene({ wide, active, still }) {
	const dark = useIsDark();
	// Slightly supersampled, since AnaglyphEffect's targets have no antialiasing.
	// Each frame renders twice, so weaker GPUs step the resolution down.
	const [dpr, setDpr] = useState(() =>
		THREE.MathUtils.clamp(window.devicePixelRatio, wide ? 1.25 : 1, 1.5),
	);
	return (
		<Canvas
			flat
			dpr={dpr}
			camera={{ position: [0, 0, CAMERA_Z], fov: FOV }}
			frameloop={active ? "always" : "never"}
			style={{ pointerEvents: wide ? "auto" : "none" }}
		>
			<PerformanceMonitor
				bounds={() => [45, Infinity]}
				onDecline={() => setDpr((d) => Math.max(0.85, d - 0.2))}
			/>
			<Studio dark={dark} />
			<ambientLight intensity={Math.PI * 0.6} />
			<Parallax wide={wide} still={still} />
			<Spheres wide={wide} still={still} />
			{wide && (
				<Suspense fallback={null}>
					<Card />
				</Suspense>
			)}
			<StereoRenderer />
		</Canvas>
	);
}
