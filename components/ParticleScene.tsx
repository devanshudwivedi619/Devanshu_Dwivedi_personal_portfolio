"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Particles() {
  const ref=useRef<THREE.Points>(null);
  const positions=useMemo(()=>{
    const a=new Float32Array(480*3);
    for(let i=0;i<480;i++){
      a[i*3]=(Math.random()-.5)*12;
      a[i*3+1]=(Math.random()-.5)*7;
      a[i*3+2]=(Math.random()-.5)*4;
    }
    return a;
  },[]);
  useFrame((state,delta)=>{
    if(ref.current){
      ref.current.rotation.y+=delta*.025;
      ref.current.rotation.x=Math.sin(state.clock.elapsedTime*.12)*.06;
    }
  });
  return <points ref={ref}>
    <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions,3]}/></bufferGeometry>
    <pointsMaterial color="#45D7F4" size={0.018} transparent opacity={0.68} sizeAttenuation depthWrite={false}/>
  </points>;
}
export default function ParticleScene(){
  return <div className="particle-scene" aria-hidden="true"><Canvas camera={{position:[0,0,6],fov:65}} dpr={[1,1.1]} gl={{alpha:true,antialias:false}}><ambientLight intensity={.5}/><Particles/></Canvas></div>;
}
