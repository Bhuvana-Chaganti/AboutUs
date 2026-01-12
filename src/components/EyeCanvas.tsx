import { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Clone } from "@react-three/drei";
import * as THREE from "three";

function EyeModel() {
  const { scene } = useGLTF("/models/eye-model.glb");
  const eyeRef = useRef<THREE.Group>(null);
  const { size } = useThree();

  // Calculate scale based on screen width
  let scale = 8; // default for desktop
  if (size.width < 640) scale = 3; // sm
  else if (size.width < 1024) scale = 4; // md
  else scale = 6; // lg

  useFrame((_, delta) => {
    if (eyeRef.current) eyeRef.current.rotation.y += delta * 0.15;
  });

  return (
    <group ref={eyeRef} scale={scale} position={[-1.5, 0, 0]}>
      <Clone object={scene} />
    </group>
  );
}

useGLTF.preload("/models/eye-model.glb");

export default function EyeCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 32 }}
      className="w-full h-full"
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight intensity={1.5} position={[5, 5, 5]} />
      <Suspense fallback={null}>
        <EyeModel />
      </Suspense>
    </Canvas>
  );
}
