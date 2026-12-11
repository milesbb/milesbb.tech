import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const MODEL_URL = "/models/wolf.glb";
const QUARTER_TURN = Math.PI / 2;

/** Low-poly wolf head that turns to follow the pointer. */
function Wolf() {
  const { nodes, materials } = useLoader(GLTFLoader, MODEL_URL);
  const mesh = nodes.Cube001 as Mesh;
  const ref = useRef<Mesh>(null);
  const viewport = useThree((state) => state.viewport);

  useFrame(({ pointer }) => {
    if (!ref.current) return;
    const x = (pointer.x * viewport.width) / 10;
    const y = (pointer.y * viewport.height) / 6;
    ref.current.position.set(0, 0, -5);
    ref.current.rotation.set(QUARTER_TURN - y, y / -2, -x);
  });

  return <mesh ref={ref} geometry={mesh.geometry} material={materials.Material} />;
}

export default function WolfCanvas() {
  return (
    <Canvas
      className="wolf-canvas"
      orthographic
      camera={{ zoom: 80, position: [0, 0, 10] }}
      aria-label="Interactive 3D wolf head that follows your pointer"
      role="img"
    >
      <Wolf />
      {/* Intensities are the pre-r155 values scaled by pi: three.js now uses physical light units. */}
      <ambientLight intensity={Math.PI} />
      <pointLight color="white" position={[2, 0, 5]} intensity={1.2 * Math.PI} decay={0} />
    </Canvas>
  );
}
