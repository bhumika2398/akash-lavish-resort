"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertex = /* glsl */ `
  uniform float uTime; uniform float uDpr; attribute float aSeed; varying float vA;
  void main() {
    vec3 p = position;
    p.x += sin(uTime * .14 + aSeed * 6.3) * .5;
    p.y += mod(uTime * (.04 + aSeed * .06) + aSeed * 7., 7.) - 3.5;
    vec4 mv = modelViewMatrix * vec4(p, 1.);
    gl_Position = projectionMatrix * mv;
    vA = .2 + .8 * pow(.5 + .5 * sin(uTime * (.5 + aSeed) + aSeed * 30.), 2.);
    gl_PointSize = (12. + aSeed * 30.) * uDpr / -mv.z;
  }`;
const fragment = /* glsl */ `
  varying float vA;
  void main() { float a = smoothstep(.5, 0., length(gl_PointCoord - .5)); gl_FragColor = vec4(.74, .72, .36, a * vA * .85); }`;

const hash = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
function make(count: number) {
  const positions = new Float32Array(count * 3), seeds = new Float32Array(count);
  for (let i = 0; i < count; i++) { positions.set([(hash(i + 1) - 0.5) * 15, (hash(i + 99) - 0.5) * 3, (hash(i + 511) - 0.5) * 6], i * 3); seeds[i] = hash(i + 1234); }
  return { positions, seeds };
}

function Particles() {
  const group = useRef<THREE.Group>(null);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { positions, seeds } = useMemo(() => make(90), []);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uDpr: { value: 1 } }), []);
  useEffect(() => {
    const move = (e: PointerEvent) => { pointer.current = { x: e.clientX / innerWidth - 0.5, y: e.clientY / innerHeight - 0.5 }; };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);
  useFrame((state, delta) => {
    if (!mat.current || !group.current) return;
    mat.current.uniforms.uTime.value += Math.min(delta, 0.05);
    mat.current.uniforms.uDpr.value = state.viewport.dpr;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.current.x * 0.3, 2, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, pointer.current.y * 0.18 + scrollY * 0.0003, 2, delta);
  });
  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
        </bufferGeometry>
        <shaderMaterial ref={mat} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
    </group>
  );
}

export default function Dust() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas frameloop={visible ? "always" : "never"} dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 55 }} gl={{ antialias: false, alpha: true }}><Particles /></Canvas>
    </div>
  );
}
