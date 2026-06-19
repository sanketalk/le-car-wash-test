"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Shield, ChevronDown } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number], // Custom cubic-bezier (Apple style)
      },
    },
  };

  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-black">
      {/* Background Video with Glassy overlay */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover opacity-60 z-0"
        poster="/images/hero_car.png"
      >
        {/* Cinematic detailing video */}
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-car-washing-in-a-detailing-service-43093-large.mp4"
          type="video/mp4"
        />
        <source
          src="https://assets.mixkit.co/videos/preview/mixkit-washing-a-sport-car-in-a-detail-shop-40156-large.mp4"
          type="video/mp4"
        />
      </video>

      {/* Fallback overlay image if video doesn't load */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 z-0 pointer-events-none"
        style={{ backgroundImage: "url('/images/hero_car.png')" }}
      />

      {/* Gradients to blend video edge */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/80 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 z-10" />

      {/* Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-20 mt-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Subheader Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-panel-dark border border-white/10 text-gold-400 text-xs font-semibold uppercase tracking-widest">
            <Shield className="w-3.5 h-3.5 text-gold-500 animate-pulse" />
            <span>Kolkata's Elite Detailers</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-none"
          >
            Restore. Protect.{" "}
            <span className="text-gradient-gold text-glow-gold block sm:inline">Elevate.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl mx-auto text-lg sm:text-xl text-slate-300 font-medium tracking-wide"
          >
            Premium Auto Detailing & Paint Protection Services. We treat every vehicle as a masterpiece.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <a
              href="#booking"
              className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-semibold tracking-wide bg-white text-black hover:bg-slate-200 hover:scale-102 active:scale-98 transition-all duration-200 shadow-xl flex items-center justify-center space-x-2"
            >
              <Calendar className="w-4 h-4 text-slate-900" />
              <span>Book Appointment</span>
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-semibold tracking-wide border border-white/20 text-white glass-panel-dark hover:bg-white/10 hover:border-white/40 hover:scale-102 active:scale-98 transition-all duration-200 flex items-center justify-center"
            >
              <span>Explore Services</span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
        <span className="text-xs uppercase tracking-widest text-slate-500 mb-1.5">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-slate-400" />
        </motion.div>
      </div>
    </section>
  );
}
