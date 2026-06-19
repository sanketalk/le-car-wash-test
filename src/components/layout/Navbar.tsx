"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, Droplets } from "lucide-react";
import OffersBanner from "../sections/OffersBanner";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    // Initial theme check
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");

    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Calculator", href: "#calculator" },
    { name: "Before & After", href: "#gallery" },
    { name: "Why Choose Us", href: "#why-choose-us" },
    { name: "Reviews", href: "#reviews" },
    { name: "Location", href: "#location" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col transition-all duration-300">
      {/* Limited-time Offers Notification Banner */}
      <OffersBanner />

      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? "py-3 glass-panel shadow-md border-b"
            : "py-5 bg-transparent border-b border-transparent"
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2 group">
            <div className="p-2 rounded-xl bg-slate-900 text-gold-400 dark:bg-white/10 dark:text-gold-400 group-hover:scale-105 transition-all duration-300">
              <Droplets className="w-5 h-5 animate-pulse" />
            </div>
            <span className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-300">
              Le Car<span className="text-gold-500 font-semibold">Wash</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-medium text-sm text-slate-600 dark:text-slate-300 hover:text-gold-600 dark:hover:text-gold-400 transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5 transition-all duration-200"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </button>

            {/* CTA */}
            <a
              href="#booking"
              className="px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide bg-slate-950 text-white dark:bg-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-200 transition-all duration-200 shadow-sm shadow-slate-950/10 dark:shadow-white/5"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Menu & Theme Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5 transition-all"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5 transition-all"
              aria-label="Toggle Mobile Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed inset-x-0 top-[60px] glass-panel border-b transition-all duration-300 ease-in-out origin-top ${
          isOpen
            ? "opacity-100 scale-y-100 h-auto py-6"
            : "opacity-0 scale-y-0 h-0 overflow-hidden pointer-events-none"
        }`}
      >
        <div className="px-4 space-y-3 flex flex-col items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-2.5 font-medium text-slate-700 dark:text-slate-200 hover:text-gold-500 dark:hover:text-gold-400 border-b border-slate-100 dark:border-white/5 last:border-b-0 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setIsOpen(false)}
            className="w-full text-center mt-3 px-5 py-3 rounded-xl text-sm font-semibold bg-slate-950 text-white dark:bg-white dark:text-slate-950 shadow-md"
          >
            Book Now
          </a>
        </div>
      </div>
    </nav>
  </header>
  );
}
