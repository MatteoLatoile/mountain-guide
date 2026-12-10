"use client";
import {useEffect,useRef} from 'react';
import {usePathname} from 'next/navigation';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
export default function MotionShell({children}:{children:React.ReactNode}){
 const root=useRef<HTMLDivElement>(null); const path=usePathname();
 useEffect(()=>{if(!root.current||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 gsap.registerPlugin(ScrollTrigger);
 const ctx=gsap.context(()=>{
 const hero=root.current!.querySelector('.hero,.subhero,.intro');
 if(hero) gsap.fromTo(hero.querySelectorAll(':scope > small,:scope > h1,:scope > p,:scope > .actions,:scope > .button'),{y:18,opacity:0},{y:0,opacity:1,duration:.65,stagger:.08,ease:'power3.out',clearProps:'transform,opacity'});
 root.current!.querySelectorAll('.section h2,.cards article,.landscape').forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight+40)gsap.fromTo(el,{y:22,opacity:.35},{y:0,opacity:1,duration:.65,ease:'power2.out',clearProps:'transform,opacity',scrollTrigger:{trigger:el,start:'top 94%',once:true}});});
 },root); return ()=>ctx.revert();},[path]);
 return <div ref={root} className="motion-root">{children}</div>;
}
