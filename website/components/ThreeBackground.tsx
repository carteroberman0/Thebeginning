"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

interface BaseProps {
  pos: [number, number, number];
  init: [number, number, number];
  speed: [number, number, number];
  op: number;
}

function useRotate(speed: [number, number, number]) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * speed[0];
    ref.current.rotation.y += delta * speed[1];
    ref.current.rotation.z += delta * speed[2];
  });
  return ref;
}

// ── House (box walls + square-pyramid roof + chimney) ───────────────
function House({ pos, init, speed, op }: BaseProps) {
  const ref = useRotate(speed);
  const wall = useMemo(() => {
    const g = new THREE.BoxGeometry(2.0, 1.6, 1.6);
    const e = new THREE.EdgesGeometry(g); g.dispose(); return e;
  }, []);
  const roof = useMemo(() => {
    const g = new THREE.ConeGeometry(1.52, 1.1, 4, 1);
    g.rotateY(Math.PI / 4);
    const e = new THREE.EdgesGeometry(g); g.dispose(); return e;
  }, []);
  const chimney = useMemo(() => {
    const g = new THREE.BoxGeometry(0.3, 0.55, 0.3);
    const e = new THREE.EdgesGeometry(g); g.dispose(); return e;
  }, []);
  return (
    <group ref={ref} position={pos} rotation={init}>
      <lineSegments geometry={wall} position={[0, -0.8, 0]}>
        <lineBasicMaterial color="#2d6119" transparent opacity={op} depthWrite={false} />
      </lineSegments>
      <lineSegments geometry={roof} position={[0, 0.85, 0]}>
        <lineBasicMaterial color="#2d6119" transparent opacity={op} depthWrite={false} />
      </lineSegments>
      <lineSegments geometry={chimney} position={[0.55, 1.55, 0.3]}>
        <lineBasicMaterial color="#2d6119" transparent opacity={op * 0.75} depthWrite={false} />
      </lineSegments>
    </group>
  );
}

// ── Building (tall box with floor divisions + rooftop parapet) ──────
function Building({ pos, init, speed, op, floors = 4, w = 1.4, h = 4.5, d = 1.1 }:
  BaseProps & { floors?: number; w?: number; h?: number; d?: number }) {
  const ref = useRotate(speed);
  const body = useMemo(() => {
    // height segments = floors → EdgesGeometry shows floor lines
    const g = new THREE.BoxGeometry(w, h, d, 1, floors, 1);
    const e = new THREE.EdgesGeometry(g); g.dispose(); return e;
  }, [w, h, d, floors]);
  const parapet = useMemo(() => {
    const g = new THREE.BoxGeometry(w, 0.22, d);
    const e = new THREE.EdgesGeometry(g); g.dispose(); return e;
  }, [w, d]);
  return (
    <group ref={ref} position={pos} rotation={init}>
      <lineSegments geometry={body}>
        <lineBasicMaterial color="#2d6119" transparent opacity={op} depthWrite={false} />
      </lineSegments>
      <lineSegments geometry={parapet} position={[0, h / 2 + 0.11, 0]}>
        <lineBasicMaterial color="#2d6119" transparent opacity={op * 0.65} depthWrite={false} />
      </lineSegments>
    </group>
  );
}

// ── Drone (flat body + X arms + 4 round prop rings + camera pod) ───
function Drone({ pos, init, speed, op }: BaseProps) {
  const ref = useRotate(speed);
  const body = useMemo(() => {
    const g = new THREE.BoxGeometry(0.85, 0.14, 0.85);
    const e = new THREE.EdgesGeometry(g); g.dispose(); return e;
  }, []);
  const camera = useMemo(() => {
    // small pod hanging below center
    const g = new THREE.BoxGeometry(0.3, 0.22, 0.3);
    const e = new THREE.EdgesGeometry(g); g.dispose(); return e;
  }, []);
  const arm = useMemo(() => {
    const g = new THREE.BoxGeometry(0.07, 0.05, 2.85);
    const e = new THREE.EdgesGeometry(g); g.dispose(); return e;
  }, []);
  const prop = useMemo(() => {
    // 20 tube segments → noticeably rounder ring
    const g = new THREE.TorusGeometry(0.40, 0.025, 4, 20);
    const e = new THREE.EdgesGeometry(g); g.dispose(); return e;
  }, []);
  const propPositions: [number, number, number][] = [
    [ 1.01, 0,  1.01], [-1.01, 0,  1.01],
    [ 1.01, 0, -1.01], [-1.01, 0, -1.01],
  ];
  return (
    <group ref={ref} position={pos} rotation={init}>
      {/* flat body */}
      <lineSegments geometry={body}>
        <lineBasicMaterial color="#2d6119" transparent opacity={op} depthWrite={false} />
      </lineSegments>
      {/* gimbal camera pod */}
      <lineSegments geometry={camera} position={[0, -0.18, 0]}>
        <lineBasicMaterial color="#2d6119" transparent opacity={op * 0.8} depthWrite={false} />
      </lineSegments>
      {/* X arms */}
      <lineSegments geometry={arm} rotation={[0,  Math.PI / 4, 0]}>
        <lineBasicMaterial color="#2d6119" transparent opacity={op * 0.55} depthWrite={false} />
      </lineSegments>
      <lineSegments geometry={arm} rotation={[0, -Math.PI / 4, 0]}>
        <lineBasicMaterial color="#2d6119" transparent opacity={op * 0.55} depthWrite={false} />
      </lineSegments>
      {/* prop rings at each arm tip */}
      {propPositions.map((p, i) => (
        <lineSegments key={i} geometry={prop} position={p}>
          <lineBasicMaterial color="#2d6119" transparent opacity={op} depthWrite={false} />
        </lineSegments>
      ))}
    </group>
  );
}

// ── Scene ──────────────────────────────────────────────────────────
export default function ThreeBackground() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 75 }}
      dpr={1}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      style={{ background: "transparent" }}
    >
      {/* ── Drones — upper half, airborne ── */}
      <Drone pos={[ 10,  5.5, -2]} init={[0.2, 0.5, 0.0]} speed={[0.04, 0.05, 0.02]} op={0.26} />
      <Drone pos={[ -9,  4.5, -3]} init={[0.0, 0.9, 0.3]} speed={[0.03, 0.06, 0.02]} op={0.24} />
      <Drone pos={[  0,  7.5, -1]} init={[0.1, 0.3, 0.0]} speed={[0.06, 0.03, 0.04]} op={0.22} />
      <Drone pos={[ 14,  1.5, -4]} init={[0.4, 0.8, 0.2]} speed={[0.02, 0.05, 0.02]} op={0.18} />
      <Drone pos={[-13,  6.5, -5]} init={[0.3, 0.6, 0.1]} speed={[0.04, 0.03, 0.05]} op={0.15} />
      <Drone pos={[  3, -6.5, -3]} init={[0.1, 1.0, 0.2]} speed={[0.05, 0.04, 0.03]} op={0.17} />

      {/* ── Houses — lower, grounded ── */}
      <House pos={[ -9,  -4, -3]} init={[0.1, 0.4, 0.0]} speed={[0.02, 0.04, 0.01]} op={0.24} />
      <House pos={[  8,  -5, -2]} init={[0.0, 1.2, 0.2]} speed={[0.02, 0.03, 0.02]} op={0.22} />
      <House pos={[ -4,  -7, -4]} init={[0.3, 0.7, 0.1]} speed={[0.03, 0.02, 0.02]} op={0.18} />
      <House pos={[-14,  -1, -5]} init={[0.2, 0.9, 0.0]} speed={[0.01, 0.03, 0.01]} op={0.14} />

      {/* ── Buildings — mid/lower, taller than houses ── */}
      <Building pos={[ 12, -2, -4]} init={[0.0, 0.6, 0.0]} speed={[0.01, 0.04, 0.01]} op={0.22} floors={5} w={1.3} h={5.5} d={1.0} />
      <Building pos={[ -6,  1, -5]} init={[0.1, 1.1, 0.2]} speed={[0.02, 0.03, 0.01]} op={0.20} floors={4} w={1.6} h={4.2} d={1.2} />
      <Building pos={[  5, -3, -3]} init={[0.0, 0.4, 0.1]} speed={[0.02, 0.05, 0.01]} op={0.23} floors={3} w={1.1} h={3.0} d={0.9} />
      <Building pos={[-11,  3, -4]} init={[0.2, 0.7, 0.0]} speed={[0.01, 0.04, 0.02]} op={0.18} floors={6} w={1.2} h={6.5} d={1.0} />
      <Building pos={[ 13, -6, -6]} init={[0.1, 0.5, 0.1]} speed={[0.02, 0.03, 0.01]} op={0.14} floors={4} w={1.4} h={4.0} d={1.1} />
    </Canvas>
  );
}
