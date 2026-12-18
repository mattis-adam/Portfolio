"use client";
/**
 * Nuage de points en vague (~4 000 points) qui réagit au curseur.
 * Chargé uniquement côté client, à la demande (voir Interlude).
 */
import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COLS = 100;
const ROWS = 40;

function Wave({ color, paused }: { color: string; paused: boolean }) {
  const points = useRef<THREE.Points>(null);
  const base = useMemo(() => {
    const arr = new Float32Array(COLS * ROWS * 3);
    let k = 0;
    for (let j = 0; j < ROWS; j++) {
      for (let i = 0; i < COLS; i++) {
        arr[k++] = (i - COLS / 2) * 0.12;
        arr[k++] = 0;
        arr[k++] = (j - ROWS / 2) * 0.12;
      }
    }
    return arr;
  }, []);
  const positions = useMemo(() => base.slice(), [base]);

  useFrame(({ clock, pointer }) => {
    if (!points.current || paused) return;
    const t = clock.getElapsedTime();
    const attr = points.current.geometry.attributes.position as THREE.BufferAttribute;
    // Le curseur (pointer, de -1 à 1) creuse une onde locale
    const mx = pointer.x * (COLS * 0.06);
    const mz = -pointer.y * (ROWS * 0.06);
    for (let n = 0; n < COLS * ROWS; n++) {
      const x = base[n * 3];
      const z = base[n * 3 + 2];
      const d = Math.hypot(x - mx, z - mz);
      attr.array[n * 3 + 1] = Math.sin(x * 0.6 + t * 0.8) * 0.25 + Math.cos(z * 0.8 + t * 0.6) * 0.2 + Math.exp(-d * d * 0.5) * 0.6;
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={points} rotation={[0.35, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.035} sizeAttenuation transparent opacity={0.85} />
    </points>
  );
}

export default function PointCloud({ paused = false }: { paused?: boolean }) {
  // Couleur lue depuis le token CSS pour suivre le thème
  const color = typeof window !== "undefined" ? getComputedStyle(document.documentElement).getPropertyValue("--text-tertiary").trim() || "#8e8e89" : "#8e8e89";
  return (
    <Canvas camera={{ position: [0, 2.2, 6], fov: 50 }} dpr={[1, 2]} aria-hidden>
      <Wave color={color} paused={paused} />
    </Canvas>
  );
}
