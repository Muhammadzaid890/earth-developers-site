"use client";

import Image from "next/image";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#05070B] border-t border-[#242C38]">

      {/* CTA */}
      <div className="max-w-7xl mx-auto px-6 pt-20">
        <div className="relative overflow-hidden rounded-[35px]">

          <div className="absolute inset-0 overflow-hidden rounded-[35px]">
            <div className="snake-border"></div>
          </div>

          <div className="relative m-[2px] rounded-[33px] bg-[#121A24] p-10 md:p-14 text-center">

            <span className="inline-block px-4 py-2 rounded-full bg-[#D4D81F]/10 text-[#D4D81F] text-sm font-semibold uppercase tracking-wider">
              Start Your Project Today
            </span>

            <h2 className="text-4xl md:text-6xl font-black text-white mt-6">
              Build Your Business With
              <span className="block text-[#D4D81F]">
                Earth Developers
              </span>
            </h2>

            <p className="text-[#8A9099] max-w-2xl mx-auto mt-6 text-lg">
              Professional Website Development, E-Commerce Stores,
              Web Applications, Real Estate Portals, Business Software
              and Digital Growth Solutions.
            </p>

            <a
              href="https://wa.me/923132099816"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 bg-[#D4D81F] text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(212,216,31,0.35)]"
            >
              Get Free Consultation
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">

          {/* Company */}
          <div>
            <Image
              src="/loge-ed.png"
              alt="Earth Developers Logo"
              width={120}
              height={120}
              className="mb-4"
            />

            <h3 className="text-white text-xl font-bold mb-4">
              Earth Developers
            </h3>

            <p className="text-[#C9CDD3] leading-7">
              Earth Developers is a leading web development company
              in Pakistan providing website development, custom web
              applications, e-commerce stores, real estate portals,
              software solutions and digital business growth services.
            </p>

            <div className="flex gap-4 mt-6">

              <a
                href="https://wa.me/923132099816"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#121A24] border border-[#242C38] flex items-center justify-center text-[#D4D81F] hover:bg-[#D4D81F] hover:text-black transition"
              >
                <FaWhatsapp />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#121A24] border border-[#242C38] flex items-center justify-center text-[#D4D81F] hover:bg-[#D4D81F] hover:text-black transition"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#121A24] border border-[#242C38] flex items-center justify-center text-[#D4D81F] hover:bg-[#D4D81F] hover:text-black transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#121A24] border border-[#242C38] flex items-center justify-center text-[#D4D81F] hover:bg-[#D4D81F] hover:text-black transition"
              >
                <FaLinkedinIn />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-xl mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-[#C9CDD3]">

              <a href="#home">Home</a>
              <a href="#services">Services</a>
              <a href="#portfolio">Portfolio</a>
              <a href="#contact">Contact</a>

            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-xl mb-5">
              Our Services
            </h3>

            <div className="flex flex-col gap-3 text-[#C9CDD3]">

              <p>Website Development</p>
              <p>E-Commerce Development</p>
              <p>Custom Web Applications</p>
              <p>Real Estate Portals</p>
              <p>Rent A Car Software</p>
              <p>Business Automation Systems</p>

            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-xl mb-5">
              Contact Information
            </h3>

            <div className="flex flex-col gap-4 text-[#C9CDD3]">

              <p>
                📞 +92 313 2099816
              </p>

              <p>
                📧 earthdev.10@gmail.com
              </p>

              <p>
                📍 DHA Phase 6, Bukhari Commercial,
                Karachi, Pakistan
              </p>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-[#242C38] py-6">

        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-[#8A9099] text-sm">
            © 2026 Earth Developers. All Rights Reserved.
          </p>

          <p className="text-[#8A9099] text-sm">
            Website Development • Software Development • Digital Solutions
          </p>

        </div>
      </div>
    </footer>
  );
}