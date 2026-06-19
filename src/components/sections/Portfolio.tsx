"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Eye, X, CheckCircle, ArrowRight, ShieldCheck } from "lucide-react";

interface PortfolioItem {
  id: number;
  vehicle: string;
  category: "wash" | "protection";
  treatment: string;
  imgSrc: string;
  desc: string;
  specs: string[];
}

export default function Portfolio() {
  const [filter, setFilter] = useState<"all" | "wash" | "protection">("all");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const portfolioItems: PortfolioItem[] = [
    {
      id: 1,
      vehicle: "Premium SUV (Metallic Black)",
      category: "protection",
      treatment: "Carnauba Wax Polish Treatment",
      imgSrc: "/images/portfolio/bmw_x1_wax.jpg",
      desc: "Hand-applied Meguiar's Cleaner Wax restoration on a metallic black premium SUV. Restored deep reflectivity, cleared oxidation, and applied a protective layer against Salt Lake's hard water spots.",
      specs: [
        "Meguiar's Cleaner Wax hand-buffed layer",
        "Deep clear-coat glaze restoration",
        "Chrome grille hand detailing",
        "Hydrophobic water-beading finish",
      ],
    },
    {
      id: 2,
      vehicle: "Compact SUV (Dark Grey)",
      category: "wash",
      treatment: "Active Snow Foam Pre-Wash",
      imgSrc: "/images/portfolio/hyundai_venue_foam.jpg",
      desc: "Pre-detailing snow foam soak on a dark grey compact SUV. Lifted embedded road grime, dust particles, and undercarriage mud deposits safely before mechanical contact to avoid swirl marks.",
      specs: [
        "High-density pH-balanced snow foam soak",
        "Pressure wash paint decontamination",
        "Wheel arch heavy soil cleaning",
        "Detailing brush grille cleaning",
      ],
    },
    {
      id: 3,
      vehicle: "Hatchback (Grey)",
      category: "wash",
      treatment: "Premium Showroom Detail Wash",
      imgSrc: "/images/portfolio/suzuki_swift_wash.jpg",
      desc: "Full interior and exterior detail wash on a grey hatchback. Complete vacuuming, fabric dusting, dashboard dressing, and exterior hydrophobic drying aid treatment.",
      specs: [
        "Two-bucket grit-guard scratchless wash",
        "Interior vacuuming & carpet dusting",
        "Dashboard panel dressing & conditioning",
        "Satin tire dressing & polish",
      ],
    },
    {
      id: 4,
      vehicle: "Compact SUV (Metallic Red)",
      category: "wash",
      treatment: "Active Snow Foam Wash & Dry",
      imgSrc: "/images/portfolio/nissan_magnite_foam.jpg",
      desc: "pH-neutral snow foam washing and clean-water rinse on a metallic red compact SUV. Cleaned panel gaps, rear window spoiler, and door sills to showroom standards.",
      specs: [
        "High-pressure snow foam cleaning cycle",
        "Microfiber drying towel dry-down",
        "Hydrophobic quick-detailer spray sealant",
        "Wheel rim spoke hand degreasing",
      ],
    },
    {
      id: 5,
      vehicle: "Executive Sedan (Midnight Gloss)",
      category: "protection",
      treatment: "Multi-Stage Detailing & Sealant",
      imgSrc: "/images/portfolio/bmw_3series_gloss.jpg",
      desc: "Finished state of a deep black executive sedan. Received a single-stage machine gloss correction, premium panel prep, and durable hydrophobic glass sealant application on the windshield.",
      specs: [
        "Single-stage machine correction polishing",
        "Windshield hydrophobic glass coating",
        "Ultra-glossy mirror finish glaze buffing",
        "pH-safe paint wax sealing",
      ],
    },
    {
      id: 6,
      vehicle: "Mid-Size SUV (Midnight Black)",
      category: "wash",
      treatment: "High-Pressure Touchless Water Rinse",
      imgSrc: "/images/portfolio/suzuki_vitara_wash.jpg",
      desc: "High-pressure touchless water rinse removing heavy grime, active traffic film, and mud deposits from a black mid-size SUV prior to contact washing.",
      specs: [
        "High-pressure touchless rinse cycle",
        "Wheel arch heavy mud flushing",
        "Detailed panel gaps washout",
        "pH-neutral shampoo paint preparation",
      ],
    },
    {
      id: 7,
      vehicle: "Sports Coupe (Sunset Red)",
      category: "protection",
      treatment: "Paint Correction & Gloss Sealant",
      imgSrc: "/images/portfolio/bmw_m2_gloss.jpg",
      desc: "Premium paint correction, fine polish gloss enhancement, and deep paint sealant cure on a sunset red sports coupe inside the showroom.",
      specs: [
        "Multi-stage machine buffer compounding",
        "Isopropanol panel prep decontamination",
        "Premium high-gloss Carnauba hand waxing",
        "Anti-static plastic trim restorer",
      ],
    },
    {
      id: 8,
      vehicle: "Mid-Size SUV (Midnight Black)",
      category: "wash",
      treatment: "Premium Showroom Wash",
      imgSrc: "/images/portfolio/kia_seltos_gloss.jpg",
      desc: "Complete interior + exterior detailing wash on a midnight black mid-size SUV. Reconditioned plastic wheel arch mouldings and treated door seals.",
      specs: [
        "Ph-balanced wash & double bucket wipe",
        "Door sill & trunk rebate degreasing",
        "Tire wall satin shine buffing",
        "Anti-static trim polish dressing",
      ],
    },
    {
      id: 9,
      vehicle: "Executive Headlight Restoration",
      category: "protection",
      treatment: "Headlight Restorative Polishing",
      imgSrc: "/images/portfolio/bmw_headlight_gloss.jpg",
      desc: "Headlight lens restoration on a premium luxury sedan. Wet sanded to clear haze and yellowing, and sealed with a UV protective hard coat.",
      specs: [
        "Multi-grit micro wet-sanding cycle",
        "Rotary compound lens polishing",
        "UV-protective hard resin sealant",
        "Light output clarity restoration",
      ],
    },
    {
      id: 10,
      vehicle: "Executive Sedan (Showroom White)",
      category: "protection",
      treatment: "Paint Polish & Windshield Sealing",
      imgSrc: "/images/portfolio/jaguar_xe_gloss.jpg",
      desc: "Exterior paint glister polish and full chrome trim buffing on a white executive sedan parked outside our Salt Lake detailing bay.",
      specs: [
        "Single-stage machine glaze glossing",
        "Windshield hydrophobic coating",
        "Dual exhaust tip chrome buffing",
        "Under-hood rubber seal restoration",
      ],
    },
  ];

  const filteredItems = portfolioItems.filter(
    (item) => filter === "all" || item.category === filter
  );

  return (
    <section id="portfolio" className="py-24 bg-white dark:bg-black transition-colors duration-300 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">
            Studio Portfolio
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Our Showroom Deliveries
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg">
            Explore photos of real customer vehicles detailed at Le Car Wash. Witness the mirror gloss and meticulous clean states.
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center space-x-2 mb-12">
          {[
            { id: "all", name: "All Projects" },
            { id: "wash", name: "Showroom Wash" },
            { id: "protection", name: "Detailing & Protection" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as any)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide border transition-all duration-300 ${
                filter === tab.id
                  ? "bg-slate-950 border-slate-950 text-white dark:bg-white dark:border-white dark:text-slate-950"
                  : "bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:border-slate-400 dark:hover:border-white/20"
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative rounded-3xl overflow-hidden cursor-pointer shadow-xl border border-slate-200 dark:border-white/10 bg-slate-950 flex flex-col justify-end h-[420px] transition-all hover:shadow-2xl"
            >
              {/* Image */}
              <img
                src={item.imgSrc}
                alt={item.vehicle}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Glassy gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent z-10" />

              {/* View Overlay Button */}
              <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="p-4 rounded-full bg-white/25 text-white backdrop-blur-md scale-90 group-hover:scale-100 transition-transform">
                  <Eye className="w-5 h-5" />
                </div>
              </div>

              {/* Text info */}
              <div className="relative z-30 p-6 text-white space-y-1">
                <span className="inline-flex px-2 py-0.5 rounded bg-gold-500/90 text-slate-950 text-[9px] font-bold uppercase tracking-wider">
                  {item.category === "wash" ? "Showroom Wash" : "Paint Correction"}
                </span>
                <h3 className="font-display font-bold text-base leading-tight">
                  {item.vehicle}
                </h3>
                <p className="text-[10px] text-slate-400 line-clamp-1">
                  {item.treatment}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox / Details Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
            onClick={() => setSelectedItem(null)}
          >
            <div
              className="relative w-full max-w-4xl rounded-3xl overflow-hidden glass-panel border shadow-2xl animate-fade-in-up grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-40 p-2.5 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/10 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image Frame */}
              <div className="relative h-[300px] md:h-full bg-slate-950">
                <img
                  src={selectedItem.imgSrc}
                  alt={selectedItem.vehicle}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-4 left-4 px-3 py-1 bg-gold-500 text-slate-950 font-display font-semibold text-3xs uppercase tracking-wider rounded-lg">
                  Finished State
                </span>
              </div>

              {/* Details Column */}
              <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div>
                    <span className="text-gold-500 font-bold text-xs uppercase tracking-wider block">
                      {selectedItem.category === "wash" ? "Standard Showroom Wash" : "Premium Detailing Treatment"}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1 leading-tight">
                      {selectedItem.vehicle}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {selectedItem.desc}
                  </p>

                  {/* Detailing Specs */}
                  <div className="space-y-2.5">
                    <h4 className="font-display font-semibold text-3xs uppercase tracking-widest text-slate-400">
                      Operations Performed
                    </h4>
                    <ul className="grid grid-cols-1 gap-2">
                      {selectedItem.specs.map((spec, sIdx) => (
                        <li key={sIdx} className="flex items-start space-x-2 text-xs text-slate-700 dark:text-slate-300">
                          <CheckCircle className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200/50 dark:border-white/5 flex gap-4">
                  <a
                    href="#booking"
                    onClick={() => {
                      setSelectedItem(null);
                      // Scroll and autofill
                      const bookingForm = document.getElementById("booking");
                      if (bookingForm) {
                        bookingForm.scrollIntoView({ behavior: "smooth" });
                        const selectElement = document.getElementById("service-select") as HTMLSelectElement;
                        if (selectElement) {
                          selectElement.value = selectedItem.category === "wash" ? "🚙 Sedan Wash" : "✨ Car Polishing";
                          const event = new Event("change", { bubbles: true });
                          selectElement.dispatchEvent(event);
                        }
                      }
                    }}
                    className="flex-1 py-3.5 rounded-2xl text-xs font-bold tracking-wide transition-all bg-slate-950 text-white dark:bg-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 flex items-center justify-center space-x-1.5"
                  >
                    <span>Request Similar Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
