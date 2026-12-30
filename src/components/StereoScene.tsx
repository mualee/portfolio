// @ts-nocheck
"use client";

import * as THREE from "three";
import { AnaglyphEffect } from "three/examples/jsm/effects/AnaglyphEffect.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Particles } from "./Particles";
import { useStereo } from "@/store/stereo";

// Physics engine and card model are large, so the particles show first.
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
	// lands near the screen plane while particles sit in front of and behind it.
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
	const paper = dark ? PAPER.dark : PAPER.light;
	return (
		<>
			<color attach="background" args={[paper]} />
			<fogExp2 attach="fog" args={[paper, 0.035]} />
		</>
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

/** Horizontal centre of the card, in world units at the screen plane. */
function useCardX() {
	const { width, height } = useThree((s) => s.size);
	return Math.tan((FOV * Math.PI) / 360) * CAMERA_Z * (width / height) * 0.52;
}

function Contents({ wide, still, dark }) {
	// Joints and particle positions are built once from this, so step it coarsely.
	const cardX = Math.round(useCardX() * 10) / 10;
	return (
		<>
			<Suspense fallback={null}>
				<Particles wide={wide} still={still} dark={dark} cardX={cardX} />
			</Suspense>
			{wide && (
				<Suspense fallback={null}>
					<Card3d key={cardX} x={cardX} />
				</Suspense>
			)}
		</>
	);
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
			<Contents wide={wide} still={still} dark={dark} />
			<StereoRenderer />
		</Canvas>
	);
}
