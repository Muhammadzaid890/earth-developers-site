import Image from "next/image";
import {nav,site} from "@/lib/data";
export default function Navbar(){return <header className="wrap flex items-center justify-between py-4">
<a href="#top" className="flex items-center gap-3 font-bold"><Image src="/logo.png" alt="" width={52} height={52}/>{site.name}</a>
<nav className="hidden gap-8 md:flex">{nav.slice(0,4).map(([l,h])=><a key={h} href={h} className="hover:text-primary">{l}</a>)}</nav>
<a href="#contact" className="pill hidden md:inline-block">Contact us</a></header>}
