"use client";
import {useEffect,useState} from "react";
import Image from "next/image";
import {motion,useScroll,useTransform} from "framer-motion";
import Socials from "@/components/Socials";
export default function Hero(){
const [date,setDate]=useState("");
useEffect(()=>setDate(new Intl.DateTimeFormat("en-GB",{month:"long",year:"numeric",timeZone:"Asia/Karachi"}).format(new Date())),[]);
const {scrollY}=useScroll(),y=useTransform(scrollY,[0,700],[0,90]);
return <section id="top" className="wrap flex min-h-[calc(100svh-5.5rem)] flex-col justify-between pb-8">
<motion.h1 style={{y}} className="text-center font-display uppercase leading-[.95] text-[18vw] md:whitespace-nowrap md:text-[10.4vw]" aria-label="Earth Developer’s">{["Earth","Developer’s"].map((w,i)=><span key={w} aria-hidden className="block overflow-hidden pt-[.08em] md:inline-block md:mx-[.12em]"><motion.span className="block" initial={{y:"110%"}} animate={{y:0}} transition={{duration:.9,delay:i*.2,ease:[.2,.7,.2,1]}}>{w}</motion.span></span>)}</motion.h1>
<div className="grid items-end gap-8 md:grid-cols-3">
<div><p className="mb-6 max-w-sm text-lg">We build websites, online stores and real estate portals for businesses in Karachi and beyond.</p><Socials/></div>
<div className="flex justify-center rounded-t-full border border-primary/40 bg-surface p-8"><Image src="/logo.png" alt="Earth Developer's logo" width={320} height={320} priority className="rise h-auto w-full max-w-[320px]"/></div>
<div className="flex flex-col gap-10 md:items-end"><p className="font-bold md:text-right"><span className="text-primary">● AVAILABLE FOR PROJECTS</span><br/><span className="block min-h-6">{date}</span></p>
<a href="#services" aria-label="Scroll to services" className="text-6xl text-primary">↓</a></div></div></section>}
