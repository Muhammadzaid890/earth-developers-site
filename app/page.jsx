"use client";
import {MotionConfig} from "framer-motion";
import Navbar from "@/components/Navbar";
import FloatingMenu from "@/components/FloatingMenu";
import Hero from "@/components/Hero";
import StickyServices from "@/components/StickyServices";
import SelectedWorks from "@/components/SelectedWorks";
import SkillsSection from "@/components/SkillsSection";
import AboutSection from "@/components/AboutSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
export default function Page(){return <MotionConfig reducedMotion="user"><Navbar/><FloatingMenu/><main><Hero/><StickyServices/><SelectedWorks/><SkillsSection/><AboutSection/><CtaSection/></main><Footer/></MotionConfig>}
