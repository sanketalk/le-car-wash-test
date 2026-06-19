"use client";

import React, { useState, useEffect } from "react";
import { Phone, Sparkles, MessageCircle, Bot } from "lucide-react";
import AIChatAssistant from "./AIChatAssistant";

export default function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show the floaters after scrolling 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div
        className={`fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3 transition-all duration-500 ease-in-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
        }`}
      >
        {/* 1. Floating "Get Free Quote" Pill */}
        <a
          href="#calculator"
          className="hidden sm:flex items-center space-x-2 px-5 py-3 rounded-full bg-slate-950 text-white dark:bg-white dark:text-slate-950 font-display font-bold text-xs tracking-wider uppercase shadow-xl hover:scale-105 active:scale-95 hover:shadow-gold-500/10 transition-all border border-white/10 dark:border-slate-950/10"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-500 animate-pulse" />
          <span>Get Free Quote</span>
        </a>

        {/* 2. Click to Call Button */}
        <a
          href="tel:+919330903246"
          className="p-4 rounded-full bg-slate-900 border border-white/10 text-white shadow-xl hover:scale-110 active:scale-90 transition-transform flex items-center justify-center"
          aria-label="Call Office"
        >
          <Phone className="w-5 h-5" />
        </a>

        {/* 3. AI Chat Assistant Button */}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className={`p-4 rounded-full bg-gradient-to-tr from-slate-900 to-slate-800 border shadow-xl hover:scale-110 active:scale-90 transition-all flex items-center justify-center relative ${
            isChatOpen ? "border-gold-500 text-gold-500 scale-105" : "border-white/10 text-gold-400 hover:border-gold-500/50"
          }`}
          aria-label="Ask AI Concierge"
        >
          <Bot className="w-5 h-5" />
        </button>

        {/* 4. Floating WhatsApp Button */}
        <a
          href="https://wa.me/919330903246?text=Hi%2C%20I%20would%20like%20to%20book%20a%20detailing%20service%20for%20my%20car."
          target="_blank"
          rel="noopener noreferrer"
          className="relative p-4 rounded-full bg-[#25d366] text-white shadow-xl hover:scale-110 active:scale-90 transition-transform flex items-center justify-center group"
          aria-label="Chat on WhatsApp"
        >
          {/* Pulse ring animation */}
          <span className="absolute inset-0 rounded-full bg-[#25d366] opacity-75 animate-ping group-hover:animate-none pointer-events-none" />
          <MessageCircle className="w-5 h-5 relative z-10 fill-current" />
        </a>
      </div>

      {/* Render the AI Chatbot Window overlay component */}
      <AIChatAssistant isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
    </>
  );
}

