"use client";
import {useRef} from "react";
import {motion,useScroll,useSpring,useTransform} from "framer-motion";
import {site} from "@/lib/data";
export default function CtaSection(){
const ref=useRef(null),{scrollYProgress}=useScroll({target:ref,offset:["start end","center center"]});
const scale=useSpring(useTransform(scrollYProgress,[0,1],[.75,1]),{stiffness:120,damping:25});
return <section ref={ref} id="contact" className="wrap bg-primary py-32 text-center text-bg">
<motion.h2 style={{scale}} className="title mb-10">Let’s make it<br/>happen</motion.h2>
<a href={site.whatsapp} target="_blank" rel="noreferrer" className="inline-block rounded-full bg-bg px-10 py-4 text-lg font-bold text-ink">Start a Project ↗</a></section>}
