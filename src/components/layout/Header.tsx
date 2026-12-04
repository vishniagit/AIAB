'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useRef,useState} from 'react';
import {navigation} from '@/data/navigation';
export default function Header(){
 const [open,setOpen]=useState(false);const path=usePathname();const trigger=useRef<HTMLButtonElement>(null);const panel=useRef<HTMLDivElement>(null);
 useEffect(()=>{setOpen(false)},[path]);
 useEffect(()=>{if(!open)return;panel.current?.querySelector('a')?.focus();const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){setOpen(false);trigger.current?.focus()}};document.addEventListener('keydown',key);return()=>document.removeEventListener('keydown',key)},[open]);
 return <header className="header"><div className="header-inner"><Link href="/" className="brand" aria-label="AIAB — главная"><span className="brand-icon" aria-hidden="true">▰</span>AIAB<span>.</span><small>AI ARCHITECTURE<br/>BUREAU</small></Link><nav aria-label="Основное меню" className="desktop-nav">{navigation.map(g=><Link key={g.name} href={g.links[0][1]}>{g.name}</Link>)}</nav><button ref={trigger} aria-expanded={open} aria-controls="mega-menu" onClick={()=>setOpen(!open)}>{open?'Закрыть ×':'Меню ☰'}</button></div>{open&&<div id="mega-menu" ref={panel} className="mega"><div className="shell"><p className="eyebrow">AIAB / INDEX</p><div className="mega-grid">{navigation.map((g,i)=><div key={g.name}><span className="mono">0{i+1}</span><h2>{g.name}</h2>{g.links.map(([label,href])=><Link onClick={()=>setOpen(false)} key={href} href={href}>{label} ↗</Link>)}</div>)}</div></div></div>}</header>
}
