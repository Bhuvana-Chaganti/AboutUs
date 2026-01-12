import { Canvas, useFrame } from "@react-three/fiber"
import { Suspense, useRef } from "react"
import * as THREE from "three"

function TestCube({ scale }: { scale: number }) {
  const ref = useRef<THREE.Mesh>(null!)

  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.8
  })

  return (
    <mesh ref={ref} scale={scale}>
      <boxGeometry />
      <meshStandardMaterial color="hotpink" />
    </mesh>
  )
}

export default function EyeSection({
  scale = 1,
  cameraZ = 5,
}: {
  scale?: number
  cameraZ?: number
}) {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, cameraZ], fov: 30 }}>
        <ambientLight intensity={1} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />

        <Suspense fallback={null}>
          <TestCube scale={scale} />
        </Suspense>
      </Canvas>
    </div>
  )
}
