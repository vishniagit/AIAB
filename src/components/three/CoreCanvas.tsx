'use client';
import {Canvas,useFrame} from '@react-three/fiber';
import {useMemo,useRef} from 'react';
import * as THREE from 'three';
import CoreFallback from './CoreFallback';
export type SceneProps={variant?:string;selected?:number;compact?:boolean;placement?:'cloud'|'local'|'hybrid';angle?:number;expanded?:boolean};
const TAU=Math.PI*2;
function layout(i:number,n:number,variant:string,placement:string,scroll:number,expanded:boolean):[number,number,number]{
 const a=i/n*TAU,r=placement==='cloud'?2.25:placement==='local'?1.55:1.9;
 switch(variant){
 case 'integrations':return [Math.cos(a)*r,Math.sin(i*1.9)*.35,Math.sin(a)*r];
 case 'agents':return [Math.cos(a)*1.75,Math.sin(a*2)*.52,Math.sin(a)*1.75];
 case 'solutions':case 'industries':return [(i%4-1.5)*.84,Math.sin(i*1.4)*.35,(Math.floor(i/4)-1)*1.1];
 case 'tools':return [(i%5-2)*.7,(Math.floor(i/5)-1)*.92,Math.sin(i*1.7)*.58];
 case 'services':return [(i%3-1)*1.05*(1-scroll*.3),Math.floor(i/3)*.65-.65,Math.cos(i)*.78*(1-scroll*.3)];
 case 'methodology':return [(i-3)*.51,(i-3)*.42,0];
 case 'cases':return [i<3?-1.35:1.35,((i<3?i:i-3)-1)*.62,Math.sin(i)*.32];
 case 'insights':return [(i-(n-1)/2)*.35*(1+scroll*.2),0,Math.sin(i*.65)*.22];
 case 'about':return [Math.sin(i*.7)*.14,(i-3)*.38,Math.cos(i*.7)*.14];
 case 'architecture':return [0,(i-3)*(expanded?.72:.39),0];
 default:return [0,(i-3)*(.40+scroll*.17),0];
 }
}
function dimensions(i:number,variant:string):[number,number,number]{
 if(variant==='integrations'||variant==='agents')return [.55,.52,.55];
 if(variant==='tools')return [.55,.63,.55];
 if(variant==='solutions'||variant==='industries')return [.72,.56+(i%3)*.35,.72];
 if(variant==='services')return [.86,.55,.86];
 if(variant==='methodology')return [.72,.21,1.3];
 if(variant==='cases')return [1.12,.16,1.25];
 if(variant==='insights')return [.13,1.9,1.36];
 if(variant==='about')return [1.1+i*.11,.32,1.1+i*.11];
 const w=2.6-Math.abs(3-i)*.08;return [w,.11,w];
}
function System({variant='core',selected,compact=false,placement='hybrid',angle=0,expanded=true}:SceneProps){
 const root=useRef<THREE.Group>(null),stack=useRef<THREE.Group>(null),orbit=useRef<THREE.Group>(null);
 const radial=variant==='agents'||variant==='integrations';
 const count=variant==='integrations'?(compact?9:18):variant==='solutions'||variant==='industries'?11:variant==='tools'?(compact?9:15):variant==='insights'?(compact?6:10):7;
 const links=useMemo(()=>new Float32Array(radial?Array.from({length:count},(_,i)=>[0,0,0,...layout(i,count,variant,placement,0,expanded)]).flat():[]),[radial,count,variant,placement,expanded]);
 useFrame((state,delta)=>{
  if(!root.current||!stack.current)return;
  const t=state.clock.elapsedTime,s=Math.min(1,window.scrollY/Math.max(1,window.innerHeight));
  root.current.rotation.y=THREE.MathUtils.damp(root.current.rotation.y,(variant==='architecture'?angle:t*.105)+state.pointer.x*.24,3,delta);
  root.current.rotation.x=THREE.MathUtils.damp(root.current.rotation.x,state.pointer.y*.13,3,delta);
  stack.current.children.forEach((g,i)=>{const [x,y,z]=layout(i,count,variant,placement,s,expanded);const active=selected===i;g.position.x=THREE.MathUtils.damp(g.position.x,x,5,delta);g.position.y=THREE.MathUtils.damp(g.position.y,y+(active?.15:0),5,delta);g.position.z=THREE.MathUtils.damp(g.position.z,z,5,delta)});
  if(orbit.current)orbit.current.rotation.y=-t*.16;
 });
 return <group ref={root}>
 {radial&&<><lineSegments><bufferGeometry><bufferAttribute attach="attributes-position" args={[links,3]}/></bufferGeometry><lineBasicMaterial color="#79d9ff" transparent opacity={.5}/></lineSegments><mesh><icosahedronGeometry args={[.53,1]}/><meshPhysicalMaterial color="#79d9ff" metalness={.55} roughness={.2} emissive="#5271ff" emissiveIntensity={1.4}/></mesh></>}
 <group ref={stack}>{Array.from({length:count},(_,i)=>{const active=selected===i||(selected===undefined&&i===Math.floor(count/2)),[w,h,d]=dimensions(i,variant);return <group key={i} position={layout(i,count,variant,placement,0,expanded)}>
 <mesh><boxGeometry args={[w,h,d]}/><meshPhysicalMaterial color={active?'#5271ff':'#26374f'} metalness={.65} roughness={.24} transparent opacity={active?.88:.67} clearcoat={.45} emissive={active?'#244cff':'#080e20'} emissiveIntensity={active?.8:.18}/></mesh>
 <mesh><boxGeometry args={[w*1.005,h*1.005,d*1.005]}/><meshBasicMaterial color={active?'#79d9ff':'#5271ff'} wireframe transparent opacity={active?.68:.27}/></mesh>
 {!compact&&[-1,1].flatMap(x=>[-1,1].map(z=><mesh key={x+':'+z} position={[x*w*.37,h*.5+.06,z*d*.37]}><boxGeometry args={[.10,.12,.10]}/><meshStandardMaterial color="#26374f" emissive={active?'#79d9ff':'#254a88'} emissiveIntensity={active?1.5:.5}/></mesh>))}
 </group>})}</group>
 {['core','architecture','security','about'].includes(variant)&&<mesh><cylinderGeometry args={[.018,.018,3.8,8]}/><meshBasicMaterial color="#79d9ff"/></mesh>}
 <group ref={orbit}>{variant==='core'&&Array.from({length:compact?6:12},(_,i)=>{const a=i/(compact?6:12)*TAU;return <mesh key={i} position={[Math.cos(a)*2.15,Math.sin(i*1.7)*1.3,Math.sin(a)*2.15]} rotation={[a,a*.5,a]}><boxGeometry args={[.13,.13,.13]}/><meshStandardMaterial color="#5271ff" emissive="#234aff" emissiveIntensity={.5}/></mesh>})}{variant==='security'&&[1.9,2.25,2.48].map((r,i)=><mesh key={r} rotation={[i===1?Math.PI/4:Math.PI/2,0,i===2?.35:0]}><torusGeometry args={[r,.018,6,compact?32:64]}/><meshBasicMaterial color={i===1?'#5271ff':'#79d9ff'} transparent opacity={.65}/></mesh>)}</group>
 <gridHelper args={[5,12,'#293b62','#20283d']} position={[0,-2.16,0]}/>
 </group>
}
export default function CoreCanvas(props:SceneProps){return <Canvas dpr={[1,props.compact?1.1:1.5]} camera={{position:[5.6,4.2,6.6],fov:36}} gl={{alpha:true,antialias:!props.compact,powerPreference:'low-power'}} fallback={<CoreFallback variant={props.variant} selected={props.selected}/>} aria-hidden="true"><ambientLight intensity={1.3}/><directionalLight position={[4,5,3]} intensity={3} color="#b7d9ff"/><pointLight position={[-3,1,-2]} intensity={20} color="#5271ff"/><System {...props}/></Canvas>}
