"use client";

import { useState } from "react";
import {
  FaWhatsapp,
  FaEnvelope,
  FaLocationDot,
} from "react-icons/fa6";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    project: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const whatsappMessage = `*New Inquiry - Earth Developers*

Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Project Type: ${form.project}

Message:
${form.message}`;

    const url = `https://wa.me/923132099816?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(url, "_blank");
  };

  return (
    <section
      id="contact"
      className="py-32 px-6 bg-[#05070B]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">
          <span className="inline-block px-5 py-2 rounded-full border border-[#D4D81F]/20 bg-[#D4D81F]/10 text-[#D4D81F] text-sm font-semibold uppercase tracking-wider">
            Contact Earth Developers
          </span>

          <h2 className="mt-6 text-5xl md:text-7xl font-black text-white">
            Start Your Next
            <span className="block text-[#D4D81F]">
              Digital Project Today
            </span>
          </h2>

          <p className="text-[#8A9099] max-w-3xl mx-auto mt-8 text-lg leading-8">
            Looking for a professional website development company in Karachi?
            Earth Developers specializes in custom websites, e-commerce stores,
            web applications, real estate portals and business software solutions
            for startups, brands and enterprises across Pakistan.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Contact Info */}
          <div className="space-y-6">

            {/* WhatsApp */}
            <div className="relative rounded-[30px] overflow-hidden">
              <div className="absolute inset-0 overflow-hidden rounded-[30px]">
                <div className="snake-border"></div>
              </div>

              <div className="relative m-[2px] rounded-[28px] bg-[#121A24] border border-[#242C38] p-8">
                <FaWhatsapp className="text-[#D4D81F] text-4xl mb-4" />

                <h3 className="text-white text-2xl font-bold mb-2">
                  WhatsApp
                </h3>

                <p className="text-[#C9CDD3]">
                  +92 313 2099816
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="relative rounded-[30px] overflow-hidden">
              <div className="absolute inset-0 overflow-hidden rounded-[30px]">
                <div className="snake-border"></div>
              </div>

              <div className="relative m-[2px] rounded-[28px] bg-[#121A24] border border-[#242C38] p-8">
                <FaEnvelope className="text-[#D4D81F] text-4xl mb-4" />

                <h3 className="text-white text-2xl font-bold mb-2">
                  Email Address
                </h3>

                <p className="text-[#C9CDD3] break-all">
                  earthdev.10@gmail.com
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="relative rounded-[30px] overflow-hidden">
              <div className="absolute inset-0 overflow-hidden rounded-[30px]">
                <div className="snake-border"></div>
              </div>

              <div className="relative m-[2px] rounded-[28px] bg-[#121A24] border border-[#242C38] p-8">
                <FaLocationDot className="text-[#D4D81F] text-4xl mb-4" />

                <h3 className="text-white text-2xl font-bold mb-2">
                  Office Location
                </h3>

                <p className="text-[#C9CDD3]">
                  DHA Phase 6, Bukhari Commercial,
                  Karachi, Pakistan
                  <br />
                  Web Development & Software Solutions
                </p>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="relative rounded-[35px] overflow-hidden">

            <div className="absolute inset-0 overflow-hidden rounded-[35px]">
              <div className="snake-border"></div>
            </div>

            <div className="relative m-[2px] rounded-[33px] bg-[#121A24] border border-[#242C38] p-8">

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full bg-[#05070B] border border-[#242C38] rounded-xl p-4 text-white outline-none focus:border-[#D4D81F]"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="w-full bg-[#05070B] border border-[#242C38] rounded-xl p-4 text-white outline-none focus:border-[#D4D81F]"
                />

                <input
                  type="text"
                  placeholder="Phone Number"
                  required
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  className="w-full bg-[#05070B] border border-[#242C38] rounded-xl p-4 text-white outline-none focus:border-[#D4D81F]"
                />

                <select
                  required
                  value={form.project}
                  onChange={(e) =>
                    setForm({ ...form, project: e.target.value })
                  }
                  className="w-full bg-[#05070B] border border-[#242C38] rounded-xl p-4 text-white outline-none focus:border-[#D4D81F]"
                >
                  <option value="">
                    Select Project Type
                  </option>

                  <option>Website Development</option>
                  <option>E-Commerce Store</option>
                  <option>Web Application</option>
                  <option>Real Estate Portal</option>
                  <option>Rent A Car Software</option>
                  <option>Digital Marketing</option>
                  <option>Other</option>
                </select>

                <textarea
                  rows={5}
                  placeholder="Tell us about your project..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      message: e.target.value,
                    })
                  }
                  className="w-full bg-[#05070B] border border-[#242C38] rounded-xl p-4 text-white outline-none resize-none focus:border-[#D4D81F]"
                />

                <button
                  type="submit"
                  className="w-full bg-[#D4D81F] text-black py-4 rounded-xl font-bold text-lg hover:scale-[1.02] transition-all duration-300 shadow-[0_0_30px_rgba(212,216,31,0.35)]"
                >
                  Send Inquiry
                </button>

                <p className="text-[#8A9099] text-sm text-center">
                  Serving clients across Karachi, Lahore, Islamabad,
                  UAE, Saudi Arabia and worldwide.
                </p>

              </form>
            </div>
          </div>

        </div>

        {/* SEO Keywords */}
        <div className="hidden">
          Web Development Company Karachi,
          Website Design Karachi,
          Software House Karachi,
          E Commerce Website Development Pakistan,
          Real Estate Portal Development,
          Rent A Car Software Development,
          Next.js Development Company,
          Custom Web Application Development,
          Earth Developers Karachi
        </div>

      </div>
    </section>
  );
}