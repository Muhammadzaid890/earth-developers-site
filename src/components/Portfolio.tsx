"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    title: "Earth Developers Listing Portal",
    category: "Marketplace Platform",
    image: "/listing-portal.jpeg",
    short:
      "Multi-category marketplace where users can post ads and connect with buyers.",
    details: [
      "User Ad Posting",
      "Property Listings",
      "Vehicle Listings",
      "Business Listings",
      "Advanced Search Filters",
      "Featured Ads System",
      "Admin Dashboard",
      "Lead Management",
    ],
  },

  {
    title: "Rent A Car Software",
    category: "Web Application",
    image: "/rent-car.jpeg",
    short:
      "Complete vehicle booking and rental management system.",
    details: [
      "Vehicle Management",
      "Online Reservations",
      "Customer Dashboard",
      "Booking Calendar",
      "Driver Management",
      "Invoice Generation",
      "Admin Panel",
      "Analytics & Reports",
    ],
  },

  {
    title: "Fragrance By ED",
    category: "Luxury Perfume Store",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=1200",
    short:
      "Premium fragrance brand with luxury shopping experience.",
    details: [
      "Luxury Branding",
      "Product Catalog",
      "Cart System",
      "Checkout Flow",
      "Customer Accounts",
      "Order Tracking",
      "Admin Dashboard",
      "Mobile Responsive",
    ],
  },

  {
    title: "Restaurant Website",
    category: "Food Business",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200",
    short:
      "Modern restaurant website with reservations and digital menu.",
    details: [
      "Online Reservations",
      "Digital Menu",
      "WhatsApp Ordering",
      "Gallery",
      "Customer Reviews",
      "Location Map",
      "SEO Optimized",
      "Mobile Friendly",
    ],
  },

  {
    title: "Luxury Watch Store",
    category: "E-Commerce",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=1200",
    short:
      "Premium watch e-commerce platform with luxury branding.",
    details: [
      "Product Catalog",
      "Cart System",
      "Wishlist",
      "Checkout",
      "Inventory Control",
      "Customer Accounts",
      "Admin Panel",
      "Analytics",
    ],
  },

  {
    title: "Shoes Store",
    category: "E-Commerce",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200",
    short:
      "High-converting footwear store for online sales.",
    details: [
      "Category Filters",
      "Product Variants",
      "Cart System",
      "Checkout",
      "Inventory",
      "Customer Accounts",
      "Admin Dashboard",
      "Responsive Design",
    ],
  },

  {
    title: "Clothing Brand",
    category: "Fashion Store",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200",
    short:
      "Fashion brand website focused on conversions and branding.",
    details: [
      "Premium UI",
      "Product Catalog",
      "Shopping Cart",
      "Order Tracking",
      "Customer Accounts",
      "Discount System",
      "Admin Panel",
      "Mobile Optimized",
    ],
  },

  {
    title: "Villas & Bungalows",
    category: "Real Estate",
    image:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200",
    short:
      "Luxury property showcase website for investors and buyers.",
    details: [
      "Property Listings",
      "Gallery",
      "Agent Profiles",
      "Lead Collection",
      "Maps Integration",
      "Property Search",
      "SEO Optimized",
      "Admin Dashboard",
    ],
  },

  {
    title: "Industrial Company Website",
    category: "Corporate Website",
    image:
      "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=1200",
    short:
      "Professional industrial website showcasing services and projects.",
    details: [
      "Company Profile",
      "Projects Showcase",
      "Services Pages",
      "Contact Forms",
      "Lead Generation",
      "SEO Structure",
      "Responsive Layout",
      "Admin Panel",
    ],
  },
];

export default function Portfolio() {
  const [activeProject, setActiveProject] = useState<number | null>(null);

  return (
    <section
      id="portfolio"
      className="py-28 px-6 bg-[#05070B]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">
          <span className="px-5 py-2 rounded-full bg-[#D4D81F]/10 border border-[#D4D81F]/20 text-[#D4D81F] text-sm font-semibold">
            OUR PORTFOLIO
          </span>

          <h2 className="mt-6 text-5xl md:text-6xl font-black text-white">
            Projects That
            <span className="block text-[#D4D81F]">
              Drive Results
            </span>
          </h2>

          <p className="mt-6 text-[#8A9099] max-w-3xl mx-auto">
            Explore some of the websites, marketplaces and
            software solutions we've built for businesses.
          </p>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-7">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className="relative overflow-hidden rounded-[28px]"
            >
              {/* Snake Border */}
              <div className="absolute inset-0 overflow-hidden rounded-[28px]">
                <div className="snake-border"></div>
              </div>

              <div className="relative m-[2px] bg-[#121A24] rounded-[26px] overflow-hidden h-full">

                {/* Image */}
                <div className="h-52 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-110 transition duration-700"
                  />
                </div>

                <div className="p-6">

                  <span className="inline-block px-3 py-1 rounded-full bg-[#D4D81F]/10 text-[#D4D81F] text-xs font-semibold">
                    {project.category}
                  </span>

                  <h3 className="mt-4 text-xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-[#C9CDD3]">
                    {project.short}
                  </p>

                  <button
                    onClick={() =>
                      setActiveProject(
                        activeProject === index
                          ? null
                          : index
                      )
                    }
                    className="mt-5 text-[#D4D81F] font-semibold"
                  >
                    {activeProject === index
                      ? "Hide Details ↑"
                      : "Explore More →"}
                  </button>

                  <AnimatePresence>
                    {activeProject === index && (
                      <motion.div
                        initial={{
                          opacity: 0,
                          height: 0,
                        }}
                        animate={{
                          opacity: 1,
                          height: "auto",
                        }}
                        exit={{
                          opacity: 0,
                          height: 0,
                        }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-5 border-t border-[#242C38] pt-5 space-y-3">
                          {project.details.map(
                            (item, i) => (
                              <li
                                key={i}
                                className="text-[#C9CDD3] flex gap-2"
                              >
                                <span className="text-[#D4D81F]">
                                  ✓
                                </span>
                                {item}
                              </li>
                            )
                          )}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-24 text-center rounded-[35px] bg-[#121A24] border border-[#242C38] p-12">

          <h3 className="text-4xl font-black text-white">
            Ready To Build Your Next Project?
          </h3>

          <p className="mt-4 text-[#8A9099] max-w-2xl mx-auto">
            Let's create a powerful digital solution that
            helps your business grow faster.
          </p>

          <a
            href="https://wa.link/ro1l3g"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 bg-[#D4D81F] text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition"
          >
            Get Free Consultation
          </a>
        </div>

      </div>
    </section>
  );
}