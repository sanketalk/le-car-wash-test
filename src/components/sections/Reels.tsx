"use client";

import React, { useState } from "react";
import { Play, Eye, X, Sparkles, Flame } from "lucide-react";

interface ReelItem {
  id: number;
  title: string;
  category: string;
  videoSrc: string;
  poster: string;
}

export default function Reels() {
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);

  const reelsData: ReelItem[] = [
    {
      id: 1,
      title: "Snow Foam Wash Treatment",
      category: "Foam Wash",
      videoSrc: "https://assets.mixkit.co/videos/preview/mixkit-washing-a-sport-car-in-a-detail-shop-40156-large.mp4",
      poster: "/images/hero_car.png",
    },
    {
      id: 2,
      title: "Machine Polishing Correcting",
      category: "Paint Correction",
      videoSrc: "https://assets.mixkit.co/videos/preview/mixkit-car-polishing-with-a-machine-43095-large.mp4",
      poster: "/images/paint_before.png",
    },
    {
      id: 3,
      title: "Hydrophobic Water Beading",
      category: "Ceramic Coating",
      videoSrc: "https://assets.mixkit.co/videos/preview/mixkit-car-washing-in-a-detailing-service-43093-large.mp4",
      poster: "/images/paint_after.png",
    },
  ];

  return (
    <section className="py-24 bg-slate-50 dark:bg-dark-bg transition-colors duration-300 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">
            Detailing Reels
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Cinematic Detailing Reels
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg">
            Watch our master detailers in action. Witness the meticulous process of restoring paint and coating surfaces.
          </p>
        </div>

        {/* Reels Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {reelsData.map((reel) => (
            <div
              key={reel.id}
              onClick={() => setActiveReel(reel)}
              className="group relative h-[450px] rounded-3xl overflow-hidden cursor-pointer shadow-xl border border-slate-200 dark:border-white/10"
            >
              {/* Vertical video looping silently on hover */}
              <video
                src={reel.videoSrc}
                loop
                muted
                playsInline
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                poster={reel.poster}
                onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                onMouseLeave={(e) => {
                  e.currentTarget.pause();
                  e.currentTarget.currentTime = 0;
                }}
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent z-10" />

              {/* Play Button Indicator */}
              <div className="absolute inset-0 flex items-center justify-center z-20 opacity-80 group-hover:opacity-100 transition-opacity">
                <div className="p-4 rounded-full bg-white/20 text-white backdrop-blur-md group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 fill-current" />
                </div>
              </div>

              {/* Text Card */}
              <div className="absolute bottom-6 inset-x-6 z-20 text-white space-y-1">
                <span className="inline-flex px-2 py-0.5 rounded bg-gold-500 text-slate-950 text-[9px] font-bold uppercase tracking-wider">
                  {reel.category}
                </span>
                <h3 className="font-display font-bold text-base leading-tight">
                  {reel.title}
                </h3>
                <span className="text-[10px] text-slate-400 flex items-center space-x-1 pt-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Click to watch with sound</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reel Modal Player */}
      {activeReel && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md"
          onClick={() => setActiveReel(null)}
        >
          {/* Close button */}
          <button
            onClick={() => setActiveReel(null)}
            className="absolute top-4 right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close reel player"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            className="w-full max-w-sm h-[75vh] min-h-[450px] relative rounded-3xl overflow-hidden border border-white/20 bg-black shadow-2xl flex flex-col justify-end"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              src={activeReel.videoSrc}
              autoPlay
              loop
              controls
              playsInline
              className="absolute inset-0 w-full h-full object-cover z-0"
            />
            {/* Dark gradient for text visibility */}
            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none z-10" />

            <div className="relative z-20 p-6 text-white space-y-2">
              <span className="px-2 py-0.5 rounded bg-gold-500 text-slate-950 text-[9px] font-extrabold uppercase tracking-widest">
                {activeReel.category}
              </span>
              <h4 className="font-display font-bold text-lg leading-tight">{activeReel.title}</h4>
              <p className="text-[10px] text-slate-400">
                Experience detailing at Le Car Wash. Click book below to reserve a slot.
              </p>
              <a
                href="#booking"
                onClick={() => setActiveReel(null)}
                className="inline-flex w-full py-3 rounded-xl bg-white hover:bg-slate-200 text-black text-center justify-center text-xs font-bold transition-all pt-2.5"
              >
                Book This Slot
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
