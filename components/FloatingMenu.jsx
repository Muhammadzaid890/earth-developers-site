"use client";
import {useEffect,useState} from "react";
import Image from "next/image";
import {AnimatePresence,motion,useMotionValueEvent,useScroll} from "framer-motion";
import {nav} from "@/lib/data";
export default function FloatingMenu(){
const [past,setPast]=useState(false),[open,setOpen]=useState(false);
const {scrollY}=useScroll();
useMotionValueEvent(scrollY,"change",y=>setPast(y>window.innerHeight*.7));
useEffect(()=>{const f=e=>e.key==="Escape"&&setOpen(false);addEventListener("keydown",f);return()=>removeEventListener("keydown",f)},[]);
return <>
<AnimatePresence>{open&&<motion.nav initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}} transition={{type:"tween",duration:.4}} className="fixed inset-y-0 right-0 z-40 flex w-full max-w-md flex-col gap-3 overflow-y-auto border-l border-primary bg-surface p-8 pt-24">
<Image src="/logo.png" alt="" width={96} height={96}/>
{nav.map(([l,h])=><a key={h} href={h} onClick={()=>setOpen(false)} className="font-display text-5xl uppercase hover:text-primary">{l}</a>)}
</motion.nav>}</AnimatePresence>
<button onClick={()=>setOpen(!open)} aria-expanded={open} className={`fixed right-5 top-5 z-50 h-12 w-12 text-xs md:h-16 md:w-16 md:text-sm rounded-full bg-primary text-sm font-bold text-bg transition ${past||open?"scale-100":"md:invisible md:scale-0"}`}>{open?"Close":"Menu"}</button></>}
