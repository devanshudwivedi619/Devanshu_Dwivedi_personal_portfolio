"use client";

import { useEffect, useRef, useState } from "react";

const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&";
export default function TextScramble({text}:{text:string}){
  const [value,setValue]=useState(text);
  const timer=useRef<ReturnType<typeof setInterval>|null>(null);
  const run=()=>{
    if(timer.current) clearInterval(timer.current);
    let frame=0;
    timer.current=setInterval(()=>{
      const next=text.split("").map((char,index)=>{
        if(char===" ") return " ";
        if(index<Math.floor(frame/2.2)) return char;
        return alphabet[Math.floor(Math.random()*alphabet.length)];
      }).join("");
      setValue(next);frame++;
      if(frame>text.length*2.2){if(timer.current)clearInterval(timer.current);timer.current=null;setValue(text);}
    },34);
  };
  useEffect(()=>()=>{if(timer.current)clearInterval(timer.current);},[]);
  return <span className="scramble-text" onMouseEnter={run} aria-label={text}>{value.split("").map((char,index)=><span className="scramble-char" key={index}>{char===" "?"\u00a0":char}</span>)}</span>;
}
