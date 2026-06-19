"use client";

import React, { useState } from "react";
import { Flame, X, ArrowRight } from "lucide-react";

export default function OffersBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative w-full z-50 bg-slate-950 text-white border-b border-white/5 py-3 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Empty spacer for centering on desktop */}
        <div className="hidden md:block w-6" />

        {/* Promo text */}
        <div className="flex items-center space-x-2.5 text-xs sm:text-sm font-medium mx-auto">
          <div className="p-1 rounded bg-gold-500/10 text-gold-400 shrink-0">
            <Flame className="w-3.5 h-3.5 fill-current" />
          </div>
          <p className="leading-tight text-center">
            <span className="font-bold text-gold-400">MID-YEAR SPECIAL:</span> Get{" "}
            <span className="font-bold text-white">15% OFF</span> on Ceramic Coatings! Offer valid till end of June.
          </p>
          <a
            href="#booking"
            className="inline-flex items-center space-x-0.5 text-gold-400 font-bold hover:text-gold-300 border-b border-transparent hover:border-gold-400/50 transition-all shrink-0 ml-1.5"
          >
            <span>Book Now</span>
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>

        {/* Dismiss Button */}
        <button
          onClick={() => setIsVisible(false)}
          className="p-1.5 rounded-full hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
          aria-label="Dismiss Offer Banner"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
