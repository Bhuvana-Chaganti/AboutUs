import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function SatelliteLight() {
  const { scene } = useGLTF("/models/space-satellite.glb");

  const satelliteRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.SpotLight>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // subtle floating
    if (satelliteRef.current) {
      satelliteRef.current.position.y = 4 + Math.sin(t) * 0.15;
      satelliteRef.current.rotation.y += 0.002;
    }

    // breathing light
    if (lightRef.current) {
      lightRef.current.intensity = 6 + Math.sin(t * 2) * 1.5;
    }
  });

  return (
    <group ref={satelliteRef} position={[2.5, 4, 0]}>
      {/* Satellite model */}
      <primitive object={scene} scale={1.2} />

      {/* Light emitted FROM satellite */}
      <spotLight
        ref={lightRef}
        position={[0, -0.5, 0]}
        angle={0.5}
        penumbra={1}
        distance={12}
        color="#d4af37"
        intensity={6}
        castShadow
        target-position={[0, -6, 0]}
      />

      {/* Soft ambient glow */}
      <pointLight
        color="#d4af37"
        intensity={1.2}
        distance={6}
      />
    </group>
  );
}
