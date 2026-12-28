import Image from "next/image";
import Reveal from "@/components/Reveal";
export default function AboutSection(){return <section id="about" className="wrap grid items-center gap-12 py-14 md:py-24 md:grid-cols-2">
<div className="flex justify-center bg-surface p-10"><Reveal><Image src="/logo.png" alt="Earth Developer's emblem" width={440} height={440} className="h-auto w-full max-w-[440px]"/></Reveal></div>
<div className="max-w-xl space-y-5 text-lg"><h2 className="font-display text-6xl uppercase">About the studio</h2>
<p>Earth Developer’s is a web development and digital agency in Bukhari Commercial, DHA Phase 6, Karachi.</p>
<p>We make custom websites, e-commerce stores and real estate portals, and we care about how they work on the phone in your customer’s hand.</p></div></section>}
