"use client";
import {useEffect,useRef,useState} from "react";
import Image from "next/image";
import {useInView} from "framer-motion";
import Reveal from "@/components/Reveal";
import {projects} from "@/lib/data";
function Card({p,i,onActive}){
const [broken,setBroken]=useState(false);
const ref=useRef(null),seen=useInView(ref,{margin:"-45% 0px -45% 0px"});
useEffect(()=>{if(seen)onActive(i)},[seen,i,onActive]);
return <article ref={ref} className="mb-6 rounded-3xl border border-ink/15 bg-surface p-4 md:mb-0 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:pb-24"><Reveal><div aria-hidden className="mb-2 font-display text-6xl text-primary md:hidden">0{i+1}</div><a href={p.url} target="_blank" rel="noreferrer" className="group block">
<div className="relative flex aspect-[23/10] rounded-xl md:rounded-none items-center justify-center overflow-hidden border border-ink/15 bg-surface group-hover:border-primary">
{p.image&&!broken?<Image onError={()=>setBroken(true)} src={p.image} alt={`${p.name} screenshot`} fill sizes="(min-width:768px) 60vw,100vw" className="object-cover object-top transition duration-700 group-hover:scale-105"/>:<span className="text-center font-display text-4xl uppercase md:text-7xl">{p.name}</span>}</div>
<div className="mt-4 flex justify-between gap-4"><h3 className="text-2xl font-bold group-hover:text-primary">{p.name}</h3><span className="h-fit whitespace-nowrap rounded-full border border-primary px-3 py-1 text-sm">{p.tag}</span></div></a>
<p className="mt-2">{p.text}</p><p className="mt-2 text-sm text-ink/70">{p.stack}</p>
<a href={p.url} target="_blank" rel="noreferrer" className="mt-4 block rounded-full bg-primary py-3 text-center font-bold text-bg md:mt-3 md:inline-block md:bg-transparent md:py-0 md:font-normal md:text-primary md:underline">Visit live site</a></Reveal></article>}
export default function SelectedWorks(){
const [active,setActive]=useState(0);
return <section id="works" className="wrap py-14 md:py-24"><h2 className="title mb-16">Selected works /</h2>
<div className="grid md:grid-cols-[2fr_3fr] md:gap-10"><div className="hidden md:block"><div aria-hidden className="sticky top-24 font-display text-[22vw] leading-none tabular-nums text-primary"><span key={active} className="rise block">0{active+1}</span></div></div>
<div>{projects.map((p,i)=><Card key={p.name} p={p} i={i} onActive={setActive}/>)}</div></div></section>}
