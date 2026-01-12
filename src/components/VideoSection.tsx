import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, OrbitControls } from "@react-three/drei";

/* ----------------------------
   Eye Model
----------------------------- */
function EyeModel() {
  const { scene } = useGLTF("/models/eye-model.glb");
  const eyeRef = useRef<any>(null);

  useFrame((_, delta) => {
    if (eyeRef.current) {
      eyeRef.current.rotation.y += delta * 0.25;
    }
  });

  const handleClick = () => {
    window.open("https://www.youtube.com/watch?v=dQw4w9WgXcQ", "_blank");
  };

  return (
    <group ref={eyeRef} onClick={handleClick} scale={2.5}>
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload("/models/eye-model.glb");

/* ----------------------------
   Eye ONLY (no layout)
----------------------------- */
export default function EyeSection() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <Canvas
        camera={{ position: [0, 0, 3], fov: 35 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1} />
        <directionalLight intensity={2} position={[5, 5, 5]} />
        <directionalLight intensity={1} position={[-5, -5, -5]} />

        <Suspense fallback={null}>
          <EyeModel />
        </Suspense>

        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}
