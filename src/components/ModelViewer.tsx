import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Clone, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

/* ----------------------------
   Eye Model (BIG)
----------------------------- */
function EyeModel() {
  const { scene } = useGLTF("/models/eye-model.glb");
  const eyeRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (eyeRef.current) {
      eyeRef.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <group
      ref={eyeRef}
      scale={4.2}           // 🔥 BIG eye
      position={[-1.6, 0, 0]} // 🔥 push left
    >
      <Clone object={scene} />
    </group>
  );
}

useGLTF.preload("/models/eye-model.glb");

/* ----------------------------
   Satellite + Light
----------------------------- */
function SatelliteLight() {
  const { scene } = useGLTF("/models/space-satellite.glb");
  const satRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.SpotLight>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (satRef.current) {
      satRef.current.position.y = 3.9 + Math.sin(t) * 0.15;
      satRef.current.rotation.y += 0.0015;
    }

    if (lightRef.current) {
      lightRef.current.intensity = 5 + Math.sin(t * 2) * 1.2;
    }
  });

  return (
    <group ref={satRef} position={[2.6, 3.9, 0]} scale={1.2}>
      <primitive object={scene} />

      <spotLight
        ref={lightRef}
        position={[0, -0.4, 0]}
        angle={0.45}
        penumbra={1}
        distance={14}
        intensity={5}
        color="#d4af37"
        castShadow
        target-position={[0, -6, 0]}
      />

      <pointLight
        color="#d4af37"
        intensity={0.8}
        distance={6}
      />
    </group>
  );
}

useGLTF.preload("/models/space-satellite.glb");

/* ----------------------------
   Model Viewer
----------------------------- */
export default function ModelViewer() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 32 }} // 🔥 pull camera back
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight intensity={1.5} position={[5, 5, 5]} />

        <Suspense fallback={null}>
          <EyeModel />
          <SatelliteLight />
        </Suspense>

        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
