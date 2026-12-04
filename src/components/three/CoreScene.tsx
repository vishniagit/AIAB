'use client';
import dynamic from 'next/dynamic';
import {Component,useEffect,useRef,useState,type ReactNode} from 'react';
import CoreFallback from './CoreFallback';
import type {SceneProps} from './CoreCanvas';
const CoreCanvas=dynamic(()=>import('./CoreCanvas'),{ssr:false,loading:()=> <CoreFallback/>});
class Boundary extends Component<{children:ReactNode;variant?:string},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true}};render(){return this.state.failed?<CoreFallback variant={this.props.variant}/>:this.props.children}}
export default function CoreScene(props:SceneProps){const host=useRef<HTMLDivElement>(null);const [visible,setVisible]=useState(false);const [enabled,setEnabled]=useState(false);const [compact,setCompact]=useState(false);useEffect(()=>{const motion=matchMedia('(prefers-reduced-motion: reduce)'),narrow=matchMedia('(max-width:760px)');const sync=()=>{setEnabled(!motion.matches);setCompact(narrow.matches)};sync();motion.addEventListener('change',sync);narrow.addEventListener('change',sync);const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{rootMargin:'80px'});if(host.current)observer.observe(host.current);return()=>{observer.disconnect();motion.removeEventListener('change',sync);narrow.removeEventListener('change',sync)}},[]);return <div ref={host} className="scene"><Boundary variant={props.variant}>{enabled&&visible?<CoreCanvas {...props} compact={compact}/>:<CoreFallback variant={props.variant}/>}</Boundary></div>}
