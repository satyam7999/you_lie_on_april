"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function createPetalGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.35);
  shape.bezierCurveTo(0.24, -0.22, 0.34, 0.12, 0.16, 0.34);
  // Characteristic sakura notch at the tip
  shape.lineTo(0.03, 0.24);
  shape.lineTo(0, 0.27);
  shape.lineTo(-0.03, 0.24);
  shape.lineTo(-0.16, 0.34);
  shape.bezierCurveTo(-0.34, 0.12, -0.24, -0.22, 0, -0.35);

  const geo = new THREE.ShapeGeometry(shape, 10);
  // Gently cup the petal along X for natural 3D curvature
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = (x * x) * 0.65 - (y * y) * 0.18;
    pos.setZ(i, z);
  }
  geo.computeVertexNormals();
  return geo;
}

function PetalField({ count = 110, palette = "spring", reducedMotion = false }) {
  const meshRef = useRef(null);
  const groupRef = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });

  const geometry = useMemo(() => createPetalGeometry(), []);

  const colors = useMemo(() => {
    if (palette === "dark") {
      return ["#F4A7B9", "#E86F8C", "#F2C98A", "#7FA6D6"];
    }
    if (palette === "gentle") {
      return ["#F4A7B9", "#FBE4EA", "#F2C98A", "#E86F8C"];
    }
    return ["#F4A7B9", "#E86F8C", "#FADADD", "#F2C98A"];
  }, [palette]);

  const petals = useMemo(() => {
    const items = [];
    for (let i = 0; i < count; i++) {
      items.push({
        x: (Math.random() - 0.5) * 20,
        y: (Math.random() - 0.5) * 14,
        z: (Math.random() - 0.5) * 9 - 1,
        rx: Math.random() * Math.PI * 2,
        ry: Math.random() * Math.PI * 2,
        rz: Math.random() * Math.PI * 2,
        speedY: 0.32 + Math.random() * 0.55,
        speedX: 0.12 + Math.random() * 0.3,
        swayAmp: 0.4 + Math.random() * 0.9,
        swayFreq: 0.5 + Math.random() * 1.1,
        spinX: (Math.random() - 0.5) * 0.9,
        spinY: (Math.random() - 0.5) * 1.1,
        scale: 0.22 + Math.random() * 0.32,
        phase: Math.random() * Math.PI * 2,
        colorHex: colors[i % colors.length],
      });
    }
    return items;
  }, [count, colors]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    if (!meshRef.current) return;
    const color = new THREE.Color();
    petals.forEach((p, idx) => {
      color.set(p.colorHex);
      meshRef.current.setColorAt(idx, color);
    });
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  }, [petals]);

  useEffect(() => {
    const onPointerMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current || !groupRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    // Mouse-reactive parallax depth
    if (!reducedMotion) {
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        pointer.current.x * 0.85,
        0.04
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        pointer.current.y * 0.55,
        0.04
      );
    }

    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      if (!reducedMotion) {
        p.y -= p.speedY * dt;
        p.x += (p.speedX + Math.sin(t * p.swayFreq + p.phase) * p.swayAmp * 0.25) * dt;
        p.rx += p.spinX * dt;
        p.ry += p.spinY * dt;

        if (p.y < -7.5) {
          p.y = 7.5;
          p.x = (Math.random() - 0.5) * 20;
        }
        if (p.x > 11) {
          p.x = -11;
        }
      }

      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.rx, p.ry, p.rz);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group ref={groupRef}>
      <instancedMesh ref={meshRef} args={[geometry, undefined, count]}>
        <meshStandardMaterial
          side={THREE.DoubleSide}
          roughness={0.52}
          metalness={0.05}
          transparent
          opacity={0.9}
        />
      </instancedMesh>
    </group>
  );
}

export default function SakuraCanvas({
  count = 110,
  palette = "spring",
  className = "",
}) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 8], fov: 48 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.35} color="#FFF4EE" />
        <directionalLight position={[6, 8, 5]} intensity={1.1} color="#F2C98A" />
        <directionalLight position={[-6, -4, 3]} intensity={0.65} color="#7FA6D6" />
        <PetalField count={count} palette={palette} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
