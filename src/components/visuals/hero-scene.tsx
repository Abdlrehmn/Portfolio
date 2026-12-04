"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useInView, useReducedMotion } from "framer-motion";
import { Component, type ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

interface CanvasBoundaryState {
  hasError: boolean;
}

class CanvasBoundary extends Component<{ children: ReactNode }, CanvasBoundaryState> {
  state: CanvasBoundaryState = { hasError: false };

  static getDerivedStateFromError(): CanvasBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.warn("The optional hero WebGL visual could not start; keeping its CSS artwork visible.", error);
  }

  render() {
    return this.state.hasError ? null : this.props.children;
  }
}

function NeuralOrb({ motionEnabled }: { motionEnabled: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { points, edges } = useMemo(() => {
    const count = 58;
    const positions = new Float32Array(count * 3);
    const vectors: THREE.Vector3[] = [];
    for (let index = 0; index < count; index += 1) {
      const y = 1 - (index / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = Math.PI * (3 - Math.sqrt(5)) * index;
      const point = new THREE.Vector3(Math.cos(theta) * radius, y, Math.sin(theta) * radius).multiplyScalar(1.53);
      vectors.push(point);
      point.toArray(positions, index * 3);
    }
    const linePositions: number[] = [];
    vectors.forEach((point, index) => {
      for (let other = index + 1; other < vectors.length; other += 1) {
        if (point.distanceTo(vectors[other]) < 0.66) {
          linePositions.push(...point.toArray(), ...vectors[other].toArray());
        }
      }
    });
    const pointGeometry = new THREE.BufferGeometry();
    pointGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const edgeGeometry = new THREE.BufferGeometry();
    edgeGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    return { points: pointGeometry, edges: edgeGeometry };
  }, []);

  useFrame((state, delta) => {
    if (!group.current || !motionEnabled) return;
    group.current.rotation.y += Math.min(delta, 1 / 30) * 0.085;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.1, 0.025);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -state.pointer.x * 0.08, 0.025);
  });

  return (
    <group ref={group}>
      <mesh position={[1.45, 0.83, -0.2]} rotation={[0.2, 0.3, 0]}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshBasicMaterial color="#9ed9e9" wireframe transparent opacity={0.62} />
      </mesh>
      <mesh position={[-1.48, -0.92, 0.15]} rotation={[0.4, 0.1, 0]}>
        <dodecahedronGeometry args={[0.14, 0]} />
        <meshBasicMaterial color="#a59cff" wireframe transparent opacity={0.72} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.04, 2]} />
        <meshBasicMaterial color="#8279d5" wireframe transparent opacity={0.17} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.81, 32, 32]} />
        <meshBasicMaterial color="#171627" transparent opacity={0.64} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#a59cff" transparent opacity={0.28} />
      </lineSegments>
      <points geometry={points}>
        <pointsMaterial color="#a59cff" size={0.035} sizeAttenuation transparent opacity={0.85} />
      </points>
      <mesh position={[-0.2, 0.25, 1.06]}>
        <sphereGeometry args={[0.027, 8, 8]} />
        <meshBasicMaterial color="#9ed9e9" />
      </mesh>
      <mesh position={[0.68, -0.42, 0.93]}>
        <sphereGeometry args={[0.019, 8, 8]} />
        <meshBasicMaterial color="#9ed9e9" />
      </mesh>
    </group>
  );
}

export function HeroScene() {
  const reducedMotion = useReducedMotion();
  const sceneRef = useRef<HTMLDivElement>(null);
  const isVisible = useInView(sceneRef, { margin: "100px" });
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: coarse)");
    const updatePointer = () => setIsTouchDevice(pointerQuery.matches);
    updatePointer();
    pointerQuery.addEventListener("change", updatePointer);
    return () => pointerQuery.removeEventListener("change", updatePointer);
  }, []);

  const motionEnabled = !reducedMotion && !isTouchDevice && isVisible;

  return (
    <div className="hero-scene-layer" aria-hidden="true" ref={sceneRef}>
      <CanvasBoundary>
        <Canvas
          camera={{ position: [0, 0, 4.5], fov: 42 }}
          dpr={[1, 1.25]}
          frameloop={motionEnabled ? "always" : "demand"}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        >
          <NeuralOrb motionEnabled={motionEnabled} />
        </Canvas>
      </CanvasBoundary>
    </div>
  );
}
