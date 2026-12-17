"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { ACESFilmicToneMapping, type Group } from "three";

function Satellites() {
  const group = useRef<Group>(null);

  useFrame((state, delta) => {
    const node = group.current;
    if (!node) return;
    node.rotation.y += delta * 0.16;
    node.position.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.08;
  });

  return (
    <group ref={group}>
      <mesh position={[1.42, 0.7, 0.15]}>
        <sphereGeometry args={[0.4, 40, 40]} />
        <meshPhysicalMaterial color="#e2b64c" metalness={1} roughness={0.18} clearcoat={1} clearcoatRoughness={0.12} />
      </mesh>
      <mesh position={[1.42, 0.7, 0.15]} rotation={[1.15, 0.25, 0.45]}>
        <torusGeometry args={[0.58, 0.012, 12, 80]} />
        <meshStandardMaterial color="#f5f7fa" metalness={1} roughness={0.22} />
      </mesh>
      <mesh position={[-1.32, -0.82, -0.15]} rotation={[0.95, 0.25, 0.35]}>
        <torusGeometry args={[0.68, 0.065, 24, 90]} />
        <meshPhysicalMaterial color="#d4a537" metalness={1} roughness={0.24} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let seen = true;
    let visible = !document.hidden;
    const emit = () => setActive(seen && visible);
    const observer = new IntersectionObserver(
      ([entry]) => {
        seen = entry.isIntersecting;
        emit();
      },
      { threshold: 0.02 },
    );
    observer.observe(node);
    const onVisibility = () => {
      visible = !document.hidden;
      emit();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div ref={ref} className="absolute inset-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.05, 5.5], fov: 30 }}
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.toneMapping = ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.12;
        }}
      >
        <ambientLight intensity={0.3} />
        <hemisphereLight args={["#fff6e0", "#12141a", 0.5]} />
        <directionalLight position={[3.6, 4, 4.2]} intensity={2.5} color="#fff4d2" />
        <directionalLight position={[-3.2, 1.2, 2]} intensity={1.25} color="#d5deea" />
        <Satellites />
      </Canvas>
    </div>
  );
}
