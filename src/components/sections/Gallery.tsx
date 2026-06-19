"use client";

import React, { useState, useRef, useEffect } from "react";
import { Sparkles, Maximize2, MoveHorizontal, ZoomIn, Eye } from "lucide-react";

interface GalleryItem {
  id: string;
  category: string;
  title: string;
  desc: string;
  beforeImg: string;
  afterImg: string;
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>("paint");
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  
  const containerRef = useRef<HTMLDivElement>(null);

  const categories = [
    { id: "paint", name: "Paint Correction" },
    { id: "ceramic", name: "Ceramic Coating" },
    { id: "interior", name: "Interior Detailing" },
  ];

  const galleryData: GalleryItem[] = [
    {
      id: "paint",
      category: "paint",
      title: "Multi-Stage Paint Correction",
      desc: "Removal of 90%+ swirl marks, spiderweb scratches, and oxidation to restore deep metallic reflections.",
      beforeImg: "/images/paint_before.png",
      afterImg: "/images/paint_after.png",
    },
    {
      id: "ceramic",
      category: "ceramic",
      title: "Ceramic Coating Paint Protection",
      desc: "Application of ultra-hard quartz coatings to lock in gloss and create extreme hydrophobic water-beading surfaces.",
      beforeImg: "/images/paint_before.png",
      afterImg: "/images/paint_after.png",
    },
    {
      id: "interior",
      category: "interior",
      title: "Deep Interior Cleaning & Restoration",
      desc: "Steam sterilization, leather conditioning, stain extraction, and anti-static dashboard dressing.",
      beforeImg: "/images/interior_before.png",
      afterImg: "/images/interior_after.png",
    },
  ];

  const currentItem = galleryData.find((item) => item.category === activeCategory) || galleryData[0];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  const handleContainerMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    setSliderPosition((x / rect.width) * 100);
  };

  const handleContainerTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    setSliderPosition((x / rect.width) * 100);
  };

  return (
    <section id="gallery" className="py-24 bg-slate-50 dark:bg-dark-bg transition-colors duration-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">
            Before & After Gallery
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Excellence You Can See
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg">
            Drag the interactive slider to compare our precision detailing results. Witness paint corrections and interior transformations.
          </p>
        </div>

        {/* Category Selection Tabs */}
        <div className="flex justify-center space-x-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setSliderPosition(50); // reset position on change
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide border transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-slate-950 border-slate-950 text-white dark:bg-white dark:border-white dark:text-slate-950"
                  : "bg-white dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:border-slate-400 dark:hover:border-white/20"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Interactive Slider Container */}
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center mb-4">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {currentItem.title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-xl mx-auto leading-relaxed">
              {currentItem.desc}
            </p>
          </div>

          <div
            ref={containerRef}
            onMouseDown={handleContainerMouseDown}
            onTouchStart={handleContainerTouchStart}
            className="relative h-[300px] sm:h-[450px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-white/10 cursor-ew-resize select-none bg-slate-950"
          >
            {/* AFTER Image (Background) */}
            <img
              src={currentItem.afterImg}
              alt="After Detail"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <span className="absolute bottom-4 right-4 z-20 px-3 py-1.5 rounded-lg bg-emerald-500/80 text-white font-display font-semibold text-3xs uppercase tracking-wider backdrop-blur-sm">
              After Treatment
            </span>

            {/* BEFORE Image (Clipped Overlay) */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden z-10"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={currentItem.beforeImg}
                alt="Before Detail"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                style={{ width: containerRef.current?.getBoundingClientRect().width }}
              />
              <span className="absolute bottom-4 left-4 px-3 py-1.5 rounded-lg bg-red-500/80 text-white font-display font-semibold text-3xs uppercase tracking-wider backdrop-blur-sm">
                Before Detail
              </span>
            </div>

            {/* Slider Divider Bar */}
            <div
              className="absolute inset-y-0 z-20 w-1 bg-white cursor-ew-resize pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-lg border border-slate-200">
                <MoveHorizontal className="w-4 h-4 animate-pulse" />
              </div>
            </div>

            {/* Lightbox Trigger Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxOpen(true);
              }}
              className="absolute top-4 right-4 z-20 p-3 rounded-full glass-panel-dark text-white hover:scale-105 active:scale-95 transition-all"
              aria-label="Open Lightbox"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          <div className="flex justify-center items-center space-x-2 text-slate-400 text-2xs uppercase tracking-widest font-semibold pt-2 select-none">
            <span>Drag handle to compare</span>
          </div>
        </div>
      </div>

      {/* Lightbox Overlay */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md"
          onClick={() => setLightboxOpen(false)}
        >
          {/* Close lightbox instruction */}
          <span className="absolute top-4 left-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Click anywhere to close
          </span>

          <div
            className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Before frame */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src={currentItem.beforeImg}
                alt="Before full-screen"
                className="w-full h-auto object-cover max-h-[70vh]"
              />
              <span className="absolute bottom-4 left-4 px-3.5 py-1.5 rounded-lg bg-red-500/90 text-white font-display font-semibold text-2xs uppercase tracking-widest">
                Before Detail (Inspection)
              </span>
            </div>

            {/* After frame */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src={currentItem.afterImg}
                alt="After full-screen"
                className="w-full h-auto object-cover max-h-[70vh]"
              />
              <span className="absolute bottom-4 left-4 px-3.5 py-1.5 rounded-lg bg-emerald-500/90 text-white font-display font-semibold text-2xs uppercase tracking-widest">
                After Detail (Showroom Gloss)
              </span>
            </div>
          </div>
          
          <div className="text-center mt-6 max-w-xl mx-auto space-y-1">
            <h4 className="font-display font-bold text-white text-lg">{currentItem.title}</h4>
            <p className="text-xs text-slate-400 leading-relaxed">{currentItem.desc}</p>
          </div>
        </div>
      )}
    </section>
  );
}
