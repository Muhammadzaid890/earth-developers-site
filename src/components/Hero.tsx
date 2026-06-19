"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#05070B] overflow-hidden pt-36 md:pt-28 flex items-center"
    >
      {/* Background Glow */}
      <div className="absolute top-40 left-10 w-[400px] h-[400px] bg-[#D4D81F]/10 blur-[150px] rounded-full" />

      <div className="absolute bottom-20 right-10 w-[350px] h-[350px] bg-[#D4D81F]/10 blur-[150px] rounded-full" />

      {/* Grid */}
      <div className="absolute inset-0 hero-grid" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="text-center">

          {/* Top Badge */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#D4D81F] font-semibold tracking-[4px] uppercase mb-5"
          >
            Leading Web Development Company In Pakistan
          </motion.p>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-white font-black text-5xl md:text-7xl lg:text-8xl leading-tight"
          >
            Web Development &

            <span className="block text-[#D4D81F] hero-title">
              Custom Software Solutions
            </span>

            <span className="block text-white text-4xl md:text-6xl lg:text-7xl mt-3">
              For Modern Businesses
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-4xl mx-auto mt-8 text-[#C9CDD3] text-lg md:text-xl leading-relaxed"
          >
            Earth Developers helps businesses grow through professional
            website development, e-commerce stores, custom web applications,
            real estate portals, rent a car software and digital marketing
            solutions. We build fast, scalable and SEO-friendly digital
            products that deliver real business results.
          </motion.p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-5 mt-12">

            <a
              href="#portfolio"
              className="bg-[#D4D81F] text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all duration-300 shadow-[0_0_25px_rgba(212,216,31,0.3)]"
            >
              View Portfolio
            </a>

            <a
              href="#contact"
              className="border border-[#D4D81F] text-[#D4D81F] px-8 py-4 rounded-2xl font-semibold hover:bg-[#D4D81F] hover:text-black transition-all duration-300"
            >
              Contact Us
            </a>

          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-24">

            <div className="hero-stat">
              <h3>50+</h3>
              <p>Completed Projects</p>
            </div>

            <div className="hero-stat">
              <h3>15+</h3>
              <p>Industries Served</p>
            </div>

            <div className="hero-stat">
              <h3>24/7</h3>
              <p>Technical Support</p>
            </div>

            <div className="hero-stat">
              <h3>100%</h3>
              <p>Client Satisfaction</p>
            </div>

          </div>

          {/* SEO Keywords */}
          <div className="hidden">
            Web Development Company Karachi,
            Website Development Pakistan,
            Custom Software Development,
            Real Estate Portal Development,
            Rent A Car Software,
            E-Commerce Website Development,
            Next.js Development,
            Digital Agency Pakistan,
            Software House Karachi,
            Earth Developers,
            Web Application Development,
            Business Website Development
          </div>

        </div>
      </div>
    </section>
  );
}