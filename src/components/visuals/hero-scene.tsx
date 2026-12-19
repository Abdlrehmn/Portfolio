"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useInView, useReducedMotion } from "framer-motion";
import { Component, type ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

interface CanvasBoundaryState {
  hasError: boolean;
}

interface ScenePalette {
  forest: string;
  naturalSage: string;
  mutedSage: string;
  softSage: string;
  sageIvory: string;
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

function NeuralOrb({ motionEnabled, palette }: { motionEnabled: boolean; palette: ScenePalette }) {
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
      <ambientLight intensity={0.55} />
      <directionalLight color={palette.sageIvory} intensity={2.1} position={[-2.5, 3, 4]} />
      <pointLight color={palette.naturalSage} intensity={1.8} distance={5} position={[2.7, 1.4, 2.2]} />
      <pointLight color={palette.mutedSage} intensity={0.9} distance={4} position={[-2, -2, 1]} />
      <mesh position={[1.45, 0.83, -0.2]} rotation={[0.2, 0.3, 0]}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshBasicMaterial color={palette.naturalSage} wireframe transparent opacity={0.78} />
      </mesh>
      <mesh position={[-1.48, -0.92, 0.15]} rotation={[0.4, 0.1, 0]}>
        <dodecahedronGeometry args={[0.14, 0]} />
        <meshBasicMaterial color={palette.mutedSage} wireframe transparent opacity={0.86} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.04, 2]} />
        <meshBasicMaterial color={palette.forest} wireframe transparent opacity={0.48} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.81, 32, 32]} />
        <meshPhysicalMaterial
          color={palette.forest}
          transparent
          opacity={0.78}
          roughness={0.28}
          metalness={0.16}
          clearcoat={0.85}
          clearcoatRoughness={0.2}
        />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color={palette.naturalSage} transparent opacity={0.65} />
      </lineSegments>
      <points geometry={points}>
        <pointsMaterial color={palette.softSage} size={0.035} sizeAttenuation transparent opacity={0.95} />
      </points>
      <mesh position={[-0.2, 0.25, 1.06]}>
        <sphereGeometry args={[0.027, 8, 8]} />
        <meshBasicMaterial color={palette.sageIvory} />
      </mesh>
      <mesh position={[0.68, -0.42, 0.93]}>
        <sphereGeometry args={[0.019, 8, 8]} />
        <meshBasicMaterial color={palette.sageIvory} />
      </mesh>
    </group>
  );
}

export function HeroScene() {
  const reducedMotion = useReducedMotion();
  const sceneRef = useRef<HTMLDivElement>(null);
  const isVisible = useInView(sceneRef, { margin: "100px" });
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [palette, setPalette] = useState<ScenePalette | null>(null);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: coarse)");
    const updatePointer = () => setIsTouchDevice(pointerQuery.matches);
    updatePointer();
    pointerQuery.addEventListener("change", updatePointer);
    const updatePalette = () => {
      const styles = window.getComputedStyle(document.documentElement);
      setPalette({
        forest: styles.getPropertyValue("--scene-core").trim(),
        naturalSage: styles.getPropertyValue("--scene-wire").trim(),
        mutedSage: styles.getPropertyValue("--scene-secondary").trim(),
        softSage: styles.getPropertyValue("--scene-points").trim(),
        sageIvory: styles.getPropertyValue("--scene-highlight").trim(),
      });
    };
    updatePalette();
    const themeObserver = new MutationObserver(updatePalette);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      pointerQuery.removeEventListener("change", updatePointer);
      themeObserver.disconnect();
    };
  }, []);

  const motionEnabled = !reducedMotion && !isTouchDevice && isVisible;

  return (
    <div className="hero-scene-layer" aria-hidden="true" ref={sceneRef}>
      {palette && (
        <CanvasBoundary>
          <Canvas
            camera={{ position: [0, 0, 4.5], fov: 42 }}
            dpr={[1, 1.25]}
            frameloop={motionEnabled ? "always" : "demand"}
            gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
          >
            <NeuralOrb motionEnabled={motionEnabled} palette={palette} />
          </Canvas>
        </CanvasBoundary>
      )}
    </div>
  );
}
