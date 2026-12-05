import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function ParticleField() {
  const points = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const values = new Float32Array(720 * 3)
    let seed = 91
    const random = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    for (let i = 0; i < 720; i += 1) {
      const radius = 2.8 + random() * 5.5
      const angle = random() * Math.PI * 2
      values[i * 3] = Math.cos(angle) * radius
      values[i * 3 + 1] = (random() - 0.5) * 7
      values[i * 3 + 2] = (random() - 0.5) * 7
    }
    return values
  }, [])

  useFrame((state, delta) => {
    if (!points.current) return
    points.current.rotation.y += delta * 0.012
    points.current.rotation.x = THREE.MathUtils.lerp(
      points.current.rotation.x,
      state.pointer.y * 0.035,
      0.025,
    )
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#a78bfa"
        size={0.018}
        sizeAttenuation
        transparent
        opacity={0.72}
        depthWrite={false}
      />
    </points>
  )
}

function OrbitRing({
  radius,
  tube,
  rotation,
  speed,
  color,
}: {
  radius: number
  tube: number
  rotation: [number, number, number]
  speed: number
  color: string
}) {
  const ring = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (ring.current) ring.current.rotation.z += delta * speed
  })

  return (
    <mesh ref={ring} rotation={rotation}>
      <torusGeometry args={[radius, tube, 12, 180]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.48}
        metalness={0.72}
        roughness={0.28}
        transparent
        opacity={0.78}
      />
    </mesh>
  )
}

function CoreStructure() {
  const core = useRef<THREE.Group>(null)
  const shell = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (!core.current) return
    core.current.rotation.y += delta * 0.075
    core.current.rotation.x = THREE.MathUtils.lerp(
      core.current.rotation.x,
      state.pointer.y * 0.12,
      0.035,
    )
    core.current.rotation.z = THREE.MathUtils.lerp(
      core.current.rotation.z,
      -state.pointer.x * 0.1,
      0.035,
    )
    if (shell.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.018
      shell.current.scale.setScalar(pulse)
    }
  })

  return (
    <group ref={core}>
      <mesh>
        <icosahedronGeometry args={[1.18, 4]} />
        <meshPhysicalMaterial
          color="#171329"
          emissive="#5b21b6"
          emissiveIntensity={0.24}
          metalness={0.72}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0.16}
        />
      </mesh>

      <mesh ref={shell}>
        <icosahedronGeometry args={[1.28, 2]} />
        <meshBasicMaterial
          color="#a78bfa"
          wireframe
          transparent
          opacity={0.18}
        />
      </mesh>

      <mesh scale={0.58}>
        <octahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#c4b5fd" wireframe transparent opacity={0.42} />
      </mesh>

      <OrbitRing
        radius={1.72}
        tube={0.012}
        rotation={[1.12, 0.22, 0.35]}
        speed={0.13}
        color="#8b5cf6"
      />
      <OrbitRing
        radius={2.02}
        tube={0.008}
        rotation={[0.28, 1.05, -0.48]}
        speed={-0.09}
        color="#67e8f9"
      />
      <OrbitRing
        radius={2.34}
        tube={0.006}
        rotation={[1.42, -0.4, 0.18]}
        speed={0.055}
        color="#a78bfa"
      />

      <Float speed={1.1} rotationIntensity={0.28} floatIntensity={0.5}>
        <mesh position={[2.18, 0.8, 0.1]} scale={0.16}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#c4b5fd"
            emissive="#8b5cf6"
            emissiveIntensity={1.5}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>
      </Float>

      <Float speed={1.6} rotationIntensity={0.45} floatIntensity={0.65}>
        <mesh position={[-1.9, -1.2, 0.5]} scale={0.105}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#67e8f9"
            emissive="#0891b2"
            emissiveIntensity={1.2}
            metalness={0.65}
            roughness={0.24}
          />
        </mesh>
      </Float>
    </group>
  )
}

function SceneContents() {
  const rig = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (!rig.current) return
    rig.current.rotation.y = THREE.MathUtils.lerp(
      rig.current.rotation.y,
      state.pointer.x * 0.075,
      0.025,
    )
    rig.current.position.y = Math.sin(state.clock.elapsedTime * 0.32) * 0.055
  })

  return (
    <>
      <color attach="background" args={['#08080d']} />
      <fog attach="fog" args={['#08080d', 7, 15]} />
      <ambientLight intensity={0.65} />
      <pointLight position={[3, 3, 4]} intensity={34} color="#8b5cf6" distance={10} />
      <pointLight position={[-4, -2, 2]} intensity={18} color="#0891b2" distance={9} />
      <directionalLight position={[0, 5, 4]} intensity={1.25} color="#e9ddff" />

      <group ref={rig} position={[0.45, 0, 0]}>
        <CoreStructure />
      </group>

      <ParticleField />
      <Sparkles
        count={48}
        scale={[8, 6, 5]}
        size={1.8}
        speed={0.18}
        opacity={0.42}
        color="#c4b5fd"
      />
    </>
  )
}

export default function Scene() {
  return (
    <div className="scene-canvas" aria-hidden="true">
      <Canvas
        fallback={<div className="scene-fallback" />}
        camera={{ position: [0, 0, 8.5], fov: 38 }}
        dpr={[1, 1.35]}
        gl={{ alpha: false, antialias: true, powerPreference: 'low-power' }}
        onCreated={({ gl }) => {
          gl.setClearColor('#08080d', 1)
          gl.toneMapping = THREE.ACESFilmicToneMapping
          gl.toneMappingExposure = 1.15
        }}
      >
        <Suspense fallback={null}>
          <SceneContents />
        </Suspense>
      </Canvas>
    </div>
  )
}