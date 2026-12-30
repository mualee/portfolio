// @ts-nocheck

"use client";
import * as THREE from "three";
import { useEffect, useRef, useState } from "react";
import { extend, useThree, useFrame } from "@react-three/fiber";
import { useGLTF, useTexture } from "@react-three/drei";
import {
	BallCollider,
	CuboidCollider,
	Physics,
	RigidBody,
	useRopeJoint,
	useSphericalJoint,
} from "@react-three/rapier";
import { MeshLineGeometry, MeshLineMaterial } from "meshline";
import tagGLB from '@/assets/mualee.glb';
import clampImg from '@/assets/lailaolab-clamp-black.jpeg'

extend({ MeshLineGeometry, MeshLineMaterial });

// Preload models and textures
useGLTF.preload(tagGLB, false, false);

useTexture.preload(clampImg);

/** The draggable ID card. Must be rendered inside a <Canvas>. */
export default function Card3d({ x = 0 }) {
	return (
		<Physics interpolate gravity={[0, -40, 0]} timeStep={1 / 60}>
			<Band x={x} />
		</Physics>
	);
}

function Band({ x, maxSpeed = 50, minSpeed = 10 }) {
	const band = useRef(null);
	const fixed = useRef(null);
	const j1 = useRef(null);
	const j2 = useRef(null);
	const j3 = useRef(null);
	const card = useRef(null);

	const vec = new THREE.Vector3();
	const ang = new THREE.Vector3();
	const rot = new THREE.Vector3();
	const dir = new THREE.Vector3();

	const segmentProps = {
		type: "dynamic",
		canSleep: true,
		colliders: false,
		angularDamping: 2,
		linearDamping: 2,
	};

	// Load models and textures
	const { nodes, materials } = useGLTF(tagGLB);

	const texture = useTexture(clampImg);

	const { width, height } = useThree((state) => state.size);
	
	const groupPos = [x, 4.5, 0];
	const j1Pos = [-0.5, 0, 0];
	const j2Pos = [0, 0, 0];
	const j3Pos = [0.5, -0.5, 0];
	
	const [curve] = useState(
		() =>
			new THREE.CatmullRomCurve3([
				new THREE.Vector3(0, 0, 0),
				new THREE.Vector3(0, 0, 0),
				new THREE.Vector3(0, 0, 0),
				new THREE.Vector3(0, 0, 0),
			]),
	);
	const [dragged, setDragged] = useState(false);
	const [hovered, setHovered] = useState(false);

	// Rope joints
	useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
	useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]);
	useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]);
	useSphericalJoint(j3, card, [
		[0, 0, 0],
		[0, 1.45, 0],
	]);

	// Effects for pointer interactions
	useEffect(() => {
		if (hovered) {
			document.body.style.cursor = dragged ? "grabbing" : "grab";
		}
		return () => {
			document.body.style.cursor = "auto";
		};
	}, [hovered, dragged]);

	// Initialize band geometry with valid points to prevent NaN bounding sphere
	useEffect(() => {
		if (band.current?.geometry) {
			band.current.geometry.setPoints(curve.getPoints(32));
		}
	}, [curve]);

	// Frame-by-frame updates
	useFrame((state, delta) => {
		if (dragged instanceof THREE.Vector3) {
			vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
			dir.copy(vec).sub(state.camera.position).normalize();
			vec.add(dir.multiplyScalar(state.camera.position.length()));
			for (const ref of [j1, j2, j3, card, fixed]) {
				ref.current?.wakeUp();
			}
			card.current?.setNextKinematicTranslation({
				x: vec.x - dragged.x,
				y: vec.y - dragged.y,
				z: vec.z - dragged.z,
			});
		}

		if (fixed.current) {
			for (const ref of [j1, j2]) {
				if (!ref.current) continue;
				if (!ref.current.lerped) {
					ref.current.lerped = new THREE.Vector3().copy(
						ref.current.translation(),
					);
				}

				const clampedDistance = Math.max(
					0.1,
					Math.min(1, ref.current.lerped.distanceTo(ref.current.translation())),
				);

				ref.current.lerped.lerp(
					ref.current.translation(),
					// Above 1 the lerp overshoots and the strap flies off at low frame rates.
					Math.min(1, delta * (minSpeed + clampedDistance * (maxSpeed - minSpeed))),
				);
			}

			// Calculate the catmull-rom curve
			if (j3.current && j2.current?.lerped && j1.current?.lerped) {
				curve.points[0].copy(j3.current.translation());
				curve.points[1].copy(j2.current.lerped);
				curve.points[2].copy(j1.current.lerped);
				curve.points[3].copy(fixed.current.translation());
				band.current.geometry.setPoints(curve.getPoints(32));
			}

			// Tilt it back towards the screen
			ang.copy(card.current.angvel());
			rot.copy(card.current.rotation());
			card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z });
		}
	});

	// Set texture wrapping
	curve.curveType = "chordal";
	texture.wrapS = texture.wrapT = THREE.RepeatWrapping;

	return (
		<>
			<group position={groupPos}>
				<RigidBody ref={fixed} {...segmentProps} type="fixed" />
				<RigidBody position={j1Pos} ref={j1} {...segmentProps}>
					<BallCollider args={[0.1]} />
				</RigidBody>
				<RigidBody position={j2Pos} ref={j2} {...segmentProps}>
					<BallCollider args={[0.1]} />
				</RigidBody>
				<RigidBody position={j3Pos} ref={j3} {...segmentProps}>
					<BallCollider args={[0.1]} />
				</RigidBody>
				<RigidBody
					position={[2, 0, 0]}
					ref={card}
					{...segmentProps}
					type={dragged ? "kinematicPosition" : "dynamic"}
				>
					<CuboidCollider args={[0.8, 1.125, 0.01]} />
					<group
						scale={2.25}
						position={[0, -1.2, -0.05]}
						onPointerOver={() => setHovered(true)}
						onPointerOut={() => setHovered(false)}
						onPointerUp={(e) => {
							e.target.releasePointerCapture(e.pointerId);
							setDragged(false);
						}}
						onPointerDown={(e) => {
							e.target.setPointerCapture(e.pointerId);
							setDragged(
								new THREE.Vector3()
									.copy(e.point)
									.sub(vec.copy(card.current.translation())),
							);
						}}
					>
						<mesh geometry={nodes.card.geometry}>
							<meshPhysicalMaterial
								map={materials.base.map}
								map-anisotropy={16}
								clearcoat={1}
								clearcoatRoughness={0.15}
								roughness={0.3}
								metalness={0.5}
							/>
						</mesh>
						<mesh
							geometry={nodes.clip.geometry}
							material={materials.metal}
							material-roughness={0.3}
						/>
						<mesh geometry={nodes.clamp.geometry} material={materials.metal} />
					</group>
				</RigidBody>
			</group>
			<mesh ref={band}>
				<meshLineGeometry />
				<meshLineMaterial
					color="white"
					depthTest={false}
					resolution={[width, height]}
					useMap
					map={texture}
					repeat={[-3, 1]}
					lineWidth={1}
				/>
			</mesh>
		</>
	);
}
