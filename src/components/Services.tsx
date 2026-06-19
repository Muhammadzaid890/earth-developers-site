"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Website Development",
    short:
      "Professional business websites with modern UI and responsive design.",
    details: [
      "Premium UI/UX Design",
      "Mobile Responsive Layout",
      "Fast Loading Speed",
      "SEO Friendly Structure",
      "Contact Forms",
      "WhatsApp Integration",
      "Google Maps Integration",
      "Hosting & Deployment Support",
    ],
  },
  {
    title: "E-Commerce Store",
    short:
      "Complete online stores for selling products and growing your business.",
    details: [
      "Product Management",
      "Shopping Cart",
      "Checkout System",
      "Order Management",
      "Customer Accounts",
      "Mobile Optimized",
      "Payment Gateway Integration",
      "Admin Dashboard",
    ],
  },
  {
    title: "Frontend + Backend Website",
    short:
      "Dynamic websites with powerful backend and admin panel.",
    details: [
      "Custom Admin Panel",
      "Database Integration",
      "Authentication System",
      "User Management",
      "Dynamic Content",
      "API Integration",
      "Role Based Access",
      "Scalable Architecture",
    ],
  },
  {
    title: "Web Application",
    short:
      "Advanced web systems built according to your business needs.",
    details: [
      "Custom Dashboard",
      "Analytics & Reports",
      "Secure Login System",
      "Real-time Features",
      "Database Management",
      "Automation Workflows",
      "Cloud Deployment",
      "Business Process Management",
    ],
  },
  {
    title: "Social Media Growth",
    short:
      "Boost your online presence and brand visibility.",
    details: [
      "Followers Growth",
      "Likes Growth",
      "Views Growth",
      "Engagement Increase",
      "Brand Awareness",
      "Content Strategy Guidance",
      "Social Media Optimization",
      "Digital Presence Enhancement",
    ],
  },
  {
    title: "Maintenance & Support",
    short:
      "Keep your website secure, updated and running smoothly.",
    details: [
      "Bug Fixes",
      "Performance Optimization",
      "Security Updates",
      "Regular Backups",
      "Technical Support",
      "Content Updates",
      "Monitoring",
      "Long-term Maintenance",
    ],
  },
];

export default function Services() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="py-32 px-6 bg-[#05070B]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-24">
          <span className="inline-block px-5 py-2 rounded-full border border-[#D4D81F]/20 bg-[#D4D81F]/10 text-[#D4D81F] text-sm font-semibold tracking-wider uppercase">
            Our Expertise
          </span>

          <h2 className="mt-6 text-5xl md:text-7xl font-black text-white">
            Enterprise Digital
            <span className="block text-[#D4D81F] glow-text">
              Solutions
            </span>
          </h2>

          <p className="text-[#8A9099] mt-8 max-w-3xl mx-auto text-lg leading-8">
            We deliver enterprise-grade websites, web applications,
            e-commerce platforms and growth solutions engineered
            for modern businesses.
          </p>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-2 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              onClick={() =>
                setActiveCard(
                  activeCard === index ? null : index
                )
              }
              className="relative overflow-hidden rounded-[32px] cursor-pointer"
            >
              {/* Snake Border */}
              <div className="absolute inset-0 rounded-[32px] overflow-hidden">
                <div className="snake-border"></div>
              </div>

              {/* Card Background */}
              <div className="absolute inset-[2px] rounded-[30px] bg-[#121A24]" />

              {/* Content */}
              <div className="relative z-10 p-10 min-h-[340px]">

                <h3 className="text-4xl font-extrabold text-white mb-5">
                  {service.title}
                </h3>

                <p className="text-[#C9CDD3] text-lg leading-8">
                  {service.short}
                </p>

                <div className="mt-8 text-[#D4D81F] font-semibold text-lg">
                  {activeCard === index
                    ? "Hide Details ↑"
                    : "View Details ↓"}
                </div>

                {activeCard === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{
                      opacity: 1,
                      height: "auto",
                    }}
                    transition={{ duration: 0.4 }}
                    className="mt-8 border-t border-[#242C38] pt-6"
                  >
                    <ul className="grid md:grid-cols-2 gap-4">
                      {service.details.map((item, i) => (
                        <li
                          key={i}
                          className="text-[#C9CDD3] flex items-center gap-3"
                        >
                          <span className="text-[#D4D81F] text-lg">
                            ✓
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}