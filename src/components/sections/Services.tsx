"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Car,
  Sparkles,
  Shield,
  Trash2,
  Droplet,
  Layers,
  Info,
  Calendar,
  X,
  Check,
  CheckCircle2,
  Compass,
} from "lucide-react";

interface ServiceItem {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  desc: string;
  details: string[];
}

export default function Services() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const washPackages = [
    {
      type: "🚗 Hatchback Wash",
      desc: "Perfect wash package tailored for compact city cars.",
      prices: [{ label: "Interior + Exterior Wash", price: "₹400" }],
      popular: false,
    },
    {
      type: "🚘 Compact SUV Wash",
      desc: "Thorough wash package tailored for sub-compact utility vehicles.",
      prices: [
        { label: "Interior + Exterior Wash", price: "₹450" },
        { label: "Exterior Only Wash", price: "₹250" },
      ],
      popular: true,
    },
    {
      type: "🚙 Sedan Wash",
      desc: "Showroom-standard wash package tailored for mid-size to premium luxury sedans.",
      prices: [
        { label: "Interior + Exterior Wash", price: "₹500" },
        { label: "Exterior Only Wash", price: "₹250" },
      ],
      popular: false,
    },
    {
      type: "🚐 SUV Wash",
      desc: "Heavy-duty deep wash package tailored for full-size SUVs, cross-overs, and MPVs.",
      prices: [
        { label: "Interior + Exterior Wash", price: "₹500" },
        { label: "Exterior Only Wash", price: "₹300" },
      ],
      popular: false,
    },
  ];

  const detailingServices: ServiceItem[] = [
    {
      id: "polishing",
      name: "Car Polishing",
      icon: Sparkles,
      desc: "Restore shine and remove minor scratches for a pristine showroom glaze finish.",
      details: [
        "Single-stage rotary machine polishing",
        "Fine swirl and light hologram removal",
        "Gloss-enhancing premium glaze application",
        "Includes clay-bar pre-treatment",
      ],
    },
    {
      id: "waxing",
      name: "Car Waxing",
      icon: Shield,
      desc: "Protect your vehicle's paintwork while adding intense depth and gloss.",
      details: [
        "Premium Carnauba wax layer application",
        "Up to 3-6 months hydrophobic protection",
        "Hand-buffed gloss enhancement",
        "Protects against UV oxidation and fading",
      ],
    },
    {
      id: "interior",
      name: "Deep Interior Cleaning",
      icon: Layers,
      desc: "Complete interior sanitization, stain removal, and steam cleaning.",
      details: [
        "Deep carpet and upholstery vacuuming",
        "Leather conditioning and stain treatment",
        "High-pressure steam sanitization",
        "Odor elimination treatment",
      ],
    },
    {
      id: "dashboard",
      name: "Dashboard Polishing",
      icon: Droplet,
      desc: "Restore dashboard trim panels and protect against fading and sun damage.",
      details: [
        "Anti-static matte polish application",
        "UV protective layer shielding",
        "Door card and console detailing",
        "Non-greasy, dust-repelling texture coating",
      ],
    },
    {
      id: "tire",
      name: "Tire Polishing",
      icon: Compass,
      desc: "Achieve a rich satin-black finish with durable tire protective coatings.",
      details: [
        "Deep tire wall scrub and degreasing",
        "Satin-black protective dressing application",
        "Sling-free dry-touch hydrophobic formula",
        "Wheel rim cleaning & shine restoration",
      ],
    },
    {
      id: "rust",
      name: "Rust Removal",
      icon: Trash2,
      desc: "Professional rust spot treatment and underbody prevention systems.",
      details: [
        "Rust spots chemical neutralizer treatment",
        "Undercarriage inspection & spot scrub",
        "Corrosion inhibitor spray application",
        "Prevents rust spreading on chipped paint",
      ],
    },
    {
      id: "bird",
      name: "Bird Dropping Removal",
      icon: Droplet,
      desc: "Safe acidic neutralizing treatments without harming clear coat paint layers.",
      details: [
        "Acid-neutralizing chemical pre-soak",
        "Safe lift-off microfiber removal",
        "Paint glaze touch-up and spot polishing",
        "Wax layer restoration on treated areas",
      ],
    },
    {
      id: "water",
      name: "Water Spot Removal",
      icon: Droplet,
      desc: "Eliminate stubborn hard water marks and acid rain mineral spots.",
      details: [
        "Acidic mineral spot dissolver soak",
        "Light mechanical machine compounding",
        "Glass and paint clarity restoration",
        "Hydrophobic sealing on treated panels",
      ],
    },
  ];

  const handleSelectService = (serviceName: string) => {
    // Scroll to Booking Form and autofill the service
    const formElement = document.getElementById("booking");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
      const selectElement = document.getElementById("service-select") as HTMLSelectElement;
      if (selectElement) {
        selectElement.value = serviceName;
        // Trigger synthetic change event to update state in the booking form
        const event = new Event("change", { bubbles: true });
        selectElement.dispatchEvent(event);
      }
    }
  };

  return (
    <section id="services" className="py-24 bg-slate-50 dark:bg-dark-bg transition-colors duration-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">
            Showroom Services
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Precision Cleaning & Protection
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg">
            Choose from our premium showroom wash packages or treat your vehicle to professional detailing services designed to restore its original glory.
          </p>
        </div>

        {/* Part 1: Regular Showroom Wash Packages */}
        <div className="mb-20">
          <div className="flex items-center space-x-2 mb-8">
            <Car className="w-5 h-5 text-gold-500" />
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Showroom Wash Packages
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {washPackages.map((pkg, idx) => (
              <div
                key={idx}
                className={`relative flex flex-col justify-between p-6 rounded-3xl glass-panel border transition-all duration-300 hover:scale-103 hover:shadow-xl ${
                  pkg.popular ? "ring-2 ring-gold-500/50" : ""
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-2xs font-bold uppercase tracking-widest bg-gold-500 text-slate-950">
                    Most Popular
                  </span>
                )}
                <div>
                  <h4 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2">
                    {pkg.type}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                    {pkg.desc}
                  </p>
                  <div className="space-y-4">
                    {pkg.prices.map((pr, pIdx) => (
                      <div
                        key={pIdx}
                        className="flex justify-between items-center py-2 border-b border-slate-200/50 dark:border-white/5 last:border-0"
                      >
                        <span className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                          {pr.label}
                        </span>
                        <span className="font-display font-extrabold text-slate-900 dark:text-white text-lg">
                          {pr.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => handleSelectService(pkg.type)}
                  className="mt-8 w-full py-3 rounded-2xl text-xs font-bold tracking-wide transition-all bg-slate-900 text-white dark:bg-white/10 dark:text-white dark:hover:bg-white/20 hover:bg-slate-800"
                >
                  Book Package
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Premium Detailing Services */}
        <div>
          <div className="flex items-center space-x-2 mb-8">
            <Sparkles className="w-5 h-5 text-gold-500" />
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Premium Detailing & Protection
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {detailingServices.map((service) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={service.id}
                  className="group flex flex-col justify-between p-6 rounded-3xl glass-panel border transition-all duration-300 hover:scale-103 hover:shadow-xl"
                >
                  <div>
                    <div className="p-3 w-fit rounded-2xl bg-gold-500/10 text-gold-600 dark:bg-gold-500/5 dark:text-gold-400 mb-5 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-2">
                      {service.name}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                      {service.desc}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3 mt-4">
                    <button
                      onClick={() => setSelectedService(service)}
                      className="flex-1 py-3 rounded-2xl text-xs font-semibold border border-slate-200 dark:border-white/10 hover:border-gold-500/30 dark:hover:border-gold-500/30 text-slate-700 dark:text-slate-300 transition-colors"
                    >
                      Learn More
                    </button>
                    <button
                      onClick={() => handleSelectService(service.name)}
                      className="p-3 rounded-2xl bg-slate-950 text-white dark:bg-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
                      aria-label={`Book ${service.name}`}
                    >
                      <Calendar className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Custom Pricing Banner */}
        <div className="mt-16 p-6 sm:p-8 rounded-3xl glass-panel-dark border border-white/10 flex flex-col md:flex-row items-center gap-6 justify-between max-w-5xl mx-auto">
          <div className="flex items-start space-x-4">
            <div className="p-3.5 rounded-2xl bg-gold-500/15 text-gold-400 shrink-0 mt-1">
              <Info className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <span className="inline-flex px-2.5 py-0.5 rounded-full text-3xs font-extrabold uppercase tracking-widest bg-gold-500/10 text-gold-400 border border-gold-500/25">
                Custom Pricing Available
              </span>
              <p className="text-xs leading-relaxed text-slate-300 max-w-2xl mt-1.5">
                Pricing for detailing, polishing, waxing, rust removal, and specialized treatments varies based on vehicle size, paint/surface condition, and specific service requirements. Contact us for a direct assessment.
              </p>
            </div>
          </div>
          <a
            href="#booking"
            className="w-full md:w-auto px-6 py-3 rounded-2xl text-xs font-bold tracking-wide bg-gold-500 hover:bg-gold-600 text-slate-950 shrink-0 text-center transition-all"
          >
            Get Free Assessment
          </a>
        </div>
      </div>

      {/* Details Lightbox Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="relative w-full max-w-lg p-6 sm:p-8 rounded-3xl glass-panel border shadow-2xl animate-fade-in-up">
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/5 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Service Icon & Name */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="p-3 rounded-2xl bg-gold-500/10 text-gold-600 dark:bg-gold-500/5 dark:text-gold-400">
                  {React.createElement(selectedService.icon, { className: "w-6 h-6" })}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {selectedService.name}
                  </h3>
                  <span className="text-xs text-gold-500 font-medium">Professional Treatment</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                {selectedService.desc}
              </p>

              {/* What's Included */}
              <div className="space-y-4">
                <h4 className="font-display font-semibold text-xs uppercase tracking-wider text-slate-400">
                  What's Included
                </h4>
                <ul className="space-y-3">
                  {selectedService.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start space-x-3 text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-slate-200/50 dark:border-white/5">
                <button
                  onClick={() => {
                    handleSelectService(selectedService.name);
                    setSelectedService(null);
                  }}
                  className="flex-1 py-3.5 rounded-2xl text-xs font-bold tracking-wide bg-slate-950 text-white dark:bg-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
                >
                  Book This Service
                </button>
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-5 py-3.5 rounded-2xl text-xs font-semibold border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 text-slate-600 dark:text-slate-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
