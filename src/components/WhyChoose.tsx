"use client";

import { motion } from "framer-motion";
import {
  Rocket,
  Palette,
  Zap,
  TrendingUp,
  ShieldCheck,
  Headphones,
} from "lucide-react";

const features = [
  {
    icon: Rocket,
    title: "Fast Delivery",
    description:
      "We deliver projects on time without compromising quality and performance.",
  },
  {
    icon: Palette,
    title: "Premium UI/UX",
    description:
      "Modern and visually stunning designs that create a strong first impression.",
  },
  {
    icon: Zap,
    title: "High Performance",
    description:
      "Fast-loading, responsive and optimized websites for maximum user engagement.",
  },
  {
    icon: TrendingUp,
    title: "SEO Optimized",
    description:
      "Built with SEO best practices to improve visibility and attract more customers.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Scalable",
    description:
      "Robust systems designed to grow with your business while maintaining security.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Continuous support and maintenance to keep your business running smoothly.",
  },
];

export default function WhyChoose() {
  return (
    <section
      id="why-choose"
      className="py-32 px-6 bg-[#05070B]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">

          <span className="inline-block px-5 py-2 rounded-full border border-[#D4D81F]/20 bg-[#D4D81F]/10 text-[#D4D81F] text-sm font-semibold uppercase tracking-wider">
            Why Choose Us
          </span>

          <h2 className="mt-6 text-5xl md:text-7xl font-black text-white">
            Why Choose
            <span className="block text-[#D4D81F]">
              Earth Developers
            </span>
          </h2>

          <p className="text-[#8A9099] max-w-3xl mx-auto mt-8 text-lg leading-8">
            We don't just build websites. We create powerful digital
            solutions that help businesses grow, generate leads and
            establish a strong online presence.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                whileHover={{
                  y: -10,
                }}
                transition={{
                  duration: 0.3,
                }}
                className="relative rounded-[30px] overflow-hidden"
              >

                {/* Snake Border */}
                <div className="absolute inset-0 overflow-hidden rounded-[30px]">
                  <div className="snake-border"></div>
                </div>

                <div className="relative m-[2px] rounded-[28px] bg-[#121A24] p-8 h-full border border-[#242C38]">

                  <div className="w-16 h-16 rounded-2xl bg-[#D4D81F]/10 flex items-center justify-center mb-6">

                    <Icon
                      size={30}
                      className="text-[#D4D81F]"
                    />

                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4">
                    {feature.title}
                  </h3>

                  <p className="text-[#C9CDD3] leading-7">
                    {feature.description}
                  </p>

                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 mt-24">

          <div className="hero-stat text-center">
            <h3>50+</h3>
            <p>Projects Delivered</p>
          </div>

          <div className="hero-stat text-center">
            <h3>100%</h3>
            <p>Client Satisfaction</p>
          </div>

          <div className="hero-stat text-center">
            <h3>24/7</h3>
            <p>Support Available</p>
          </div>

        </div>

      </div>
    </section>
  );
}