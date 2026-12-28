import {services} from "@/lib/data";
import Reveal from "@/components/Reveal";
export default function StickyServices(){return <section id="services" className="wrap py-14 md:py-24">
<h2 className="title">Services</h2><p className="mb-16 mt-6 max-w-xl text-lg">Three things we do, from the first screen to the live deployment.</p>
{services.map(([t,d,items],i)=><article key={t} style={{"--top":`${i*5}rem`,"--mtop":`${1+i*1.25}rem`}} className="sticky top-[var(--mtop)] mb-6 rounded-3xl border border-primary/40 bg-surface p-5 pb-6 md:top-[var(--top)] md:mb-0 md:min-h-[55vh] md:rounded-none md:border-0 md:border-t md:bg-bg md:p-0 md:pb-16">
<Reveal><div className="grid gap-6 pt-5 md:grid-cols-[1fr_3fr]"><span className="font-display text-3xl tabular-nums text-primary">(0{i+1})</span>
<div><h3 className="font-display text-3xl uppercase md:text-5xl">{t}</h3><p className="my-6 max-w-xl">{d}</p>
<ol>{items.map((x,n)=><li key={x} className="flex gap-6 border-t border-ink/15 py-3 text-base md:text-xl"><span className="tabular-nums text-primary">0{n+1}</span>{x}</li>)}</ol></div></div></Reveal></article>)}
</section>}
