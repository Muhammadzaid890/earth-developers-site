import {skills} from "@/lib/data";
import Reveal from "@/components/Reveal";
export default function SkillsSection(){return <section id="skills" className="wrap grid gap-14 py-24 lg:grid-cols-2">
<h2 className="font-display text-[clamp(3.5rem,9vw,9rem)] uppercase leading-[.95]">Engineers<br/>Builders<br/><span className="text-primary">Architects/</span></h2>
<div className="grid gap-8 sm:grid-cols-3">{Object.entries(skills).map(([k,v],i)=><Reveal key={k} delay={i*.15}><div className="border-t border-primary pt-4"><h3 className="mb-4 font-bold">{k}</h3><ul className="space-y-2">{v.map(s=><li key={s}>{s}</li>)}</ul></div></Reveal>)}</div></section>}
