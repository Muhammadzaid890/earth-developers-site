"use client";

import Image from "next/image";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#05070B]/80 backdrop-blur-xl border-b border-[#242C38]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-3">

            <Image
              src="/loge-ed.png"
              alt="Earth Developers"
              width={95}
              height={95}
              priority
              className="logo-hover h-auto w-auto cursor-pointer"
            />

            {/* Desktop Only */}
            <div className="hidden md:block">
              <h2 className="text-white font-bold text-lg xl:text-xl heading-glow">
                Earth Developer&apos;s
              </h2>

              <p className="text-[#D4D81F] text-xs tagline-fade">
                Transforming Ideas Into Digital Success
              </p>
            </div>

          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-[#C9CDD3]">

            <a href="#" className="hover:text-[#D4D81F] transition">
              Home
            </a>

            <a
              href="#services"
              className="hover:text-[#D4D81F] transition"
            >
              Services
            </a>

            <a
              href="#portfolio"
              className="hover:text-[#D4D81F] transition"
            >
              Portfolio
            </a>

            <a
              href="#contact"
              className="hover:text-[#D4D81F] transition"
            >
              Contact
            </a>

            <a
              href="https://wa.link/ro1l3g"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#D4D81F] text-black px-5 py-2 rounded-full font-semibold hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(212,216,31,0.4)]"
            >
              Get Started
            </a>

          </div>

          {/* Mobile Hamburger Right Side */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden text-white text-3xl"
          >
            <FiMenu />
          </button>

        </div>
      </nav>

      {/* Overlay */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-black/70 z-40 transition-all duration-300 ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      />

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen w-[280px] bg-[#0B1018] border-r border-[#242C38] z-50 p-6 transition-all duration-300 ${
          isOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >

        <div className="flex items-center justify-between mb-10">

          <h3 className="text-[#D4D81F] text-xl font-bold">
            Menu
          </h3>

          <button
            onClick={() => setIsOpen(false)}
            className="text-white text-3xl"
          >
            <FiX />
          </button>

        </div>

        <div className="flex flex-col gap-6 text-[#C9CDD3] text-lg">

          <a
            href="#"
            onClick={() => setIsOpen(false)}
            className="hover:text-[#D4D81F] transition"
          >
            Home
          </a>

          <a
            href="#services"
            onClick={() => setIsOpen(false)}
            className="hover:text-[#D4D81F] transition"
          >
            Services
          </a>

          <a
            href="#portfolio"
            onClick={() => setIsOpen(false)}
            className="hover:text-[#D4D81F] transition"
          >
            Portfolio
          </a>

          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="hover:text-[#D4D81F] transition"
          >
            Contact
          </a>

          <a
            href="https://wa.link/ro1l3g"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 bg-[#D4D81F] text-black text-center py-3 rounded-xl font-semibold shadow-[0_0_20px_rgba(212,216,31,0.3)]"
          >
            Get Started
          </a>

        </div>

      </div>
    </>
  );
}