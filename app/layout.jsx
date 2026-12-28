import "./globals.css";
import {Anton,Manrope} from "next/font/google";
const d=Anton({subsets:["latin"],weight:"400",variable:"--font-display"});
const b=Manrope({subsets:["latin"],variable:"--font-body"});
export const metadata={title:"Earth Developer's | Web agency in Karachi",description:"Custom websites, e-commerce stores and real estate portals from DHA Phase 6, Karachi.",metadataBase:new URL("https://earth-developer.com"),icons:{icon:"/logo.png"}};
export default function Layout({children}){return <html lang="en" className={`${d.variable} ${b.variable}`}><body className="font-sans">{children}</body></html>}
