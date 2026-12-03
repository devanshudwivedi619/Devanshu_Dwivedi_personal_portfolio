"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Bloom, ChromaticAberration, EffectComposer } from "@react-three/postprocessing";

const labels=["SQL","EXCEL","POWER BI","PYTHON","AWS","PYSPARK"];

function Globe() {
  const group=useRef<THREE.Group>(null);
  const core=useRef<THREE.Mesh>(null);
  const nodes=useMemo(()=>Array.from({length:labels.length},(_,i)=>{
    const phi=Math.acos(-1+2*(i+.5)/labels.length);
    const theta=Math.PI*(1+Math.sqrt(5))*i;
    return new THREE.Vector3(Math.cos(theta)*Math.sin(phi),Math.sin(theta)*Math.sin(phi),Math.cos(phi)).multiplyScalar(1.72);
  }),[]);
  useFrame((state,delta)=>{
    if(group.current){
      group.current.rotation.y+=delta*.075;
      group.current.rotation.x=THREE.MathUtils.lerp(group.current.rotation.x,state.pointer.y*.16,.035);
      group.current.rotation.z=THREE.MathUtils.lerp(group.current.rotation.z,-state.pointer.x*.11,.035);
    }
    // Scroll-driven camera drift keeps the hero globe responsive without a heavy model.
    state.camera.position.y=THREE.MathUtils.lerp(state.camera.position.y,-Math.min(window.scrollY/1800,.65),.025);
    state.camera.lookAt(0,0,0);
    if(core.current) core.current.rotation.y-=delta*.12;
  });
  return <group ref={group}>
    <mesh ref={core}>
      <icosahedronGeometry args={[1.38,2]}/>
      <meshBasicMaterial color="#0B6B66" wireframe transparent opacity={.34}/>
    </mesh>
    <mesh scale={1.12}><icosahedronGeometry args={[1.38,2]}/><meshBasicMaterial color="#0B6B66" transparent opacity={.035}/></mesh>
    <mesh scale={1.04}>
      <icosahedronGeometry args={[1.38,1]}/>
      <meshBasicMaterial color="#0B6B66" wireframe transparent opacity={.12}/>
    </mesh>
    <mesh rotation={[Math.PI/2,.25,0]} scale={[1.85,1.85,.018]}>
      <torusGeometry args={[1,.006,8,160]}/>
      <meshBasicMaterial color="#0B6B66" transparent opacity={.65}/>
    </mesh>
    {nodes.map((p,i)=><group key={labels[i]} position={p.toArray()}>
      <mesh><sphereGeometry args={[.075,16,16]}/><meshBasicMaterial color="#E8EEF0"/></mesh>
      <mesh scale={1.9}><sphereGeometry args={[.075,12,12]}/><meshBasicMaterial color="#0B6B66" transparent opacity={.14}/></mesh>
    </group>)}
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[new Float32Array(Array.from({length:600},(_,i)=>i%3===0?(Math.random()-.5)*6:(Math.random()-.5)*5)),3]}/>
      </bufferGeometry>
      <pointsMaterial color="#C7F464" size={.012} transparent opacity={.45}/>
    </points>
  </group>;
}

export default function ParticleScene(){
  return <div className="particle-scene" aria-label="Interactive 3D analytics technology globe">
    <Canvas camera={{position:[0,0,6.2],fov:48}} dpr={typeof window !== "undefined" && window.matchMedia("(max-width: 760px)").matches ? 1 : [1,1.25]} gl={{alpha:true,antialias:true}}><ambientLight intensity={.6}/><Globe/><EffectComposer multisampling={0}><Bloom intensity={1.05} luminanceThreshold={.12} luminanceSmoothing={.9} mipmapBlur/><ChromaticAberration offset={new THREE.Vector2(.00035,.00035)} /></EffectComposer></Canvas>
    <div className="globe-caption"><span>INTERACTIVE DATA SPHERE</span><b>06 CORE TECHNOLOGIES</b></div>
    <div className="globe-skill-labels" aria-hidden="true"><span>SQL</span><span>EXCEL</span><span>POWER BI</span><span>PYTHON</span><span>AWS</span><span>PYSPARK</span></div>
    <div className="globe-coordinates">X 045.21 / Y 092.08<br/>ORBITAL SYSTEM · ACTIVE</div>
  </div>;
}
