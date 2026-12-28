"use client";
import {useEffect,useState} from "react";
import {nav,site} from "@/lib/data";
import Socials from "@/components/Socials";
export default function Footer(){
const [time,setTime]=useState("--:--:--");
useEffect(()=>{const t=()=>setTime(new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Karachi"}));t();const id=setInterval(t,1000);return()=>clearInterval(id)},[]);
return <footer className="wrap grid gap-10 py-16 md:grid-cols-3">
<div><h2 className="mb-4 font-bold text-primary">Menu</h2>{nav.map(([l,h])=><a key={h} href={h} className="block py-1">{l}</a>)}</div>
<div><h2 className="mb-4 font-bold text-primary">AGENCY & CONTACT</h2><p>{site.name}<br/><a className="underline" href={site.maps} target="_blank" rel="noreferrer">{site.address}</a></p>
<a className="mt-3 block underline" href={`mailto:${site.email}`}>{site.email}</a><a className="block underline" href={site.whatsapp}>{site.phone}</a><div className="mt-4"><Socials/></div></div>
<div className="md:text-right"><h2 className="mb-4 font-bold text-primary">LOCAL TIME</h2><p className="font-display text-5xl tabular-nums">{time} PKT</p>
<a href="#top" aria-label="Scroll to top" className="mt-8 inline-flex h-14 w-14 items-center justify-center rounded-full border border-primary text-2xl">↑</a></div></footer>}
