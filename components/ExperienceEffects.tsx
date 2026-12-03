"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function ExperienceEffects() {
  const [progress,setProgress] = useState(0);
  const [booted,setBooted] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let frame = 0;
    const tick = (now:number) => {
      const next = Math.min(100,Math.round(((now-start)/1550)*100));
      setProgress(next);
      if(next<100) frame=requestAnimationFrame(tick);
      else window.setTimeout(()=>setBooted(true),260);
    };
    frame=requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  },[]);

  useEffect(() => {
    if(!booted) return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.registerPlugin(ScrollTrigger);
    let lenis:Lenis|undefined;
    let raf=0;
    if(!reduce) {
      lenis = new Lenis({duration:1.05,smoothWheel:true,gestureOrientation:"vertical"});
      lenis.on("scroll",ScrollTrigger.update);
      const loop=(time:number)=>{lenis?.raf(time);raf=requestAnimationFrame(loop);};
      raf=requestAnimationFrame(loop);
      gsap.ticker.lagSmoothing(0);
    }
    const ctx=gsap.context(()=>{
      gsap.utils.toArray<HTMLElement>(".section-title,.skill-module,.project-card,.timeline-body,.cert-card,.chart-card,.identity-card,.contact-form").forEach((el)=>{
        gsap.fromTo(el,{autoAlpha:0,y:28},{autoAlpha:1,y:0,duration:.8,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 88%",once:true}});
      });
      gsap.to(".aurora-orb.orb-a",{x:55,y:35,duration:12,repeat:-1,yoyo:true,ease:"sine.inOut"});
      gsap.to(".aurora-orb.orb-b",{x:-45,y:-25,duration:15,repeat:-1,yoyo:true,ease:"sine.inOut"});
      gsap.to(".hero-portrait-wrap",{y:85,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
      gsap.to(".hero-grid-bg",{y:110,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
    });
    const cursor=document.querySelector<HTMLElement>(".custom-cursor");
    const move=(e:MouseEvent)=>{
      if(cursor){cursor.style.left=e.clientX+"px";cursor.style.top=e.clientY+"px";}
      document.documentElement.style.setProperty("--pointer-x",e.clientX+"px");
      document.documentElement.style.setProperty("--pointer-y",e.clientY+"px");
    };
    const hover=(e:Event)=>{
      const target=e.target as HTMLElement;
      cursor?.classList.toggle("cursor-active",!!target.closest("a,button,.skill-module,.project-card"));
    };
    if(!isTouch){window.addEventListener("mousemove",move);document.addEventListener("mouseover",hover);}
    const magnetic=Array.from(document.querySelectorAll<HTMLElement>(".button-primary,.button-ghost,.header-cta"));
    const magneticMove=(e:MouseEvent)=>{
      const el=e.currentTarget as HTMLElement;
      const r=el.getBoundingClientRect();
      const x=e.clientX-r.left-r.width/2;
      const y=e.clientY-r.top-r.height/2;
      gsap.to(el,{x:x*.12,y:y*.18,duration:.25,ease:"power2.out"});
    };
    const magneticLeave=(e:MouseEvent)=>gsap.to(e.currentTarget,{x:0,y:0,duration:.45,ease:"elastic.out(1,.45)"});
    if(!isTouch&&!reduce) magnetic.forEach(el=>{el.addEventListener("mousemove",magneticMove);el.addEventListener("mouseleave",magneticLeave);});
    return ()=>{
      cancelAnimationFrame(raf);lenis?.destroy();ctx.revert();
      window.removeEventListener("mousemove",move);document.removeEventListener("mouseover",hover);
      magnetic.forEach(el=>{el.removeEventListener("mousemove",magneticMove);el.removeEventListener("mouseleave",magneticLeave);});
    };
  },[booted]);

  return <>
    {!booted && <motion.div className="boot-screen" initial={{opacity:1}} animate={{opacity:progress===100?0:1}} transition={{duration:.45,delay:.1}} onAnimationComplete={()=>{if(progress===100)setBooted(true);}}>
      <div className="boot-mark">DD<span>.</span></div><div className="boot-label">DEVANSHU DWIVEDI <span>// ANALYTICS PORTFOLIO</span></div>
      <div className="boot-terminal"><p>&gt; INITIALIZING DATA INTELLIGENCE SYSTEM</p><p>&gt; LOADING ANALYTICS MODULES ........ OK</p><p>&gt; CONNECTING VISUAL INTERFACE ..... OK</p><p>&gt; ESTABLISHING SECURE SESSION ..... OK</p></div>
      <div className="boot-progress"><span style={{width:progress+"%"}}/></div><div className="boot-meta"><span>SYSTEM BOOT</span><strong>{progress}%</strong></div>
      <div className="boot-corners">DD / 001 · PORTFOLIO INTERFACE · 2026</div>
    </motion.div>}
    <div className="custom-cursor" aria-hidden="true"><span/></div>
    <div className="pointer-aura" aria-hidden="true"/>
    <svg className="fx-defs" aria-hidden="true"><filter id="image-distortion"><feTurbulence type="fractalNoise" baseFrequency=".012 .035" numOctaves="2" seed="8" result="noise"><animate attributeName="baseFrequency" dur="5s" values=".012 .035;.018 .05;.012 .035" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G"/></filter></svg>
    <div className="noise-overlay" aria-hidden="true"/>
    <div className="aurora-layer" aria-hidden="true"><i className="aurora-orb orb-a"/><i className="aurora-orb orb-b"/></div>
    <div className="hud-readout hud-top" aria-hidden="true">SYS.ONLINE <span>●</span>  DATA // 001</div>
    <div className="hud-readout hud-bottom" aria-hidden="true">LAT 22.7196° N&nbsp;&nbsp; LONG 75.8577° E <span>● LIVE UI</span></div>
  </>;
}
