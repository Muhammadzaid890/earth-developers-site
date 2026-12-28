"use client";
import {useEffect,useState} from "react";
import Image from "next/image";
import {motion,useScroll,useTransform} from "framer-motion";
import Socials from "@/components/Socials";
export default function Hero(){
const [date,setDate]=useState("");
useEffect(()=>setDate(new Intl.DateTimeFormat("en-GB",{month:"long",year:"numeric",timeZone:"Asia/Karachi"}).format(new Date())),[]);
const {scrollY}=useScroll(),y=useTransform(scrollY,[0,700],[0,90]);
return <><section id="top" className="wrap flex min-h-[calc(100svh-5.5rem)] flex-col justify-between pb-8">
<motion.h1 style={{y}} className="text-center font-display uppercase leading-[.95] text-[17.5vw] md:whitespace-nowrap md:text-[10.4vw]" aria-label="Earth Developer’s">{["Earth","Developer’s"].map((w,i)=><span key={w} aria-hidden className="block overflow-hidden pt-[.08em] md:inline-block md:mx-[.12em]"><motion.span className="block" initial={{y:"110%"}} animate={{y:0}} transition={{duration:.9,delay:i*.2,ease:[.2,.7,.2,1]}}>{w}</motion.span></span>)}</motion.h1>
<div className="grid items-end gap-6 pt-6 md:grid-cols-3 md:gap-8 md:pt-0">
<div className="order-2 md:order-none"><p className="mb-6 max-w-sm text-lg">We build websites, online stores and real estate portals for businesses in Karachi and beyond.</p><div className="hidden md:block"><Socials/></div><div className="flex gap-3 md:hidden"><a href="#contact" className="pill flex-1 text-center">Start a project</a><a href="#works" className="flex-1 rounded-full border border-primary py-3 text-center font-bold">View work</a></div></div>
<div className="glow order-1 flex justify-center rounded-t-full md:order-none border border-primary/40 bg-surface p-8"><Image src="/logo.png" alt="Earth Developer's logo" width={320} height={320} priority className="rise h-auto w-full max-w-[320px]"/></div>
<div className="order-3 flex flex-col gap-10 md:order-none md:items-end"><p className="font-bold md:text-right"><span className="text-primary">● AVAILABLE FOR PROJECTS</span><br/><span className="block min-h-6">{date}</span></p>
<a href="#services" aria-label="Scroll to services" className="hidden md:block text-6xl text-primary">↓</a></div></div></section>
<div aria-hidden className="overflow-hidden bg-primary py-3 text-bg md:hidden"><div className="marquee flex w-max font-display text-2xl uppercase">{[0,1].map(n=><span key={n} className="whitespace-nowrap">Websites ✦ E-commerce ✦ Real estate portals ✦ UI/UX ✦&nbsp;</span>)}</div></div></>}
