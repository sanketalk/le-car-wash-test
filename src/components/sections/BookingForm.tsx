"use client";

import React, { useState } from "react";
import confetti from "canvas-confetti";
import { Calendar, Phone, CheckCircle, ShieldAlert, Sparkles, Send, FileText, Check } from "lucide-react";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    vehicleMake: "",
    vehicleModel: "",
    serviceNeeded: "🚗 Hatchback Wash",
    preferredDate: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingResult, setBookingResult] = useState<{ id: string; type: "booking" | "quote" } | null>(null);

  const services = [
    "🚗 Hatchback Wash",
    "🚘 Compact SUV Wash",
    "🚙 Sedan Wash",
    "🚐 SUV Wash",
    "✨ Car Polishing",
    "🛡️ Car Waxing",
    "🧼 Deep Interior Cleaning",
    "💎 Dashboard Polishing",
    "🛞 Tire Polishing",
    "🔧 Rust Removal",
    "🐦 Bird Dropping Removal",
    "💧 Water Spot Removal",
    "Custom Detail Estimate",
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) tempErrors.fullName = "Full name is required";
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone.replace(/[^0-9]/g, ""))) {
      tempErrors.phone = "Enter a valid 10-digit phone number";
    }
    if (!formData.email.trim()) {
      tempErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Enter a valid email address";
    }
    if (!formData.vehicleMake.trim()) tempErrors.vehicleMake = "Vehicle make is required";
    if (!formData.vehicleModel.trim()) tempErrors.vehicleModel = "Vehicle model is required";
    if (!formData.preferredDate) tempErrors.preferredDate = "Preferred date is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#d4a34f", "#ffffff", "#000000"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#d4a34f", "#ffffff", "#000000"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  };

  const handleSubmit = (e: React.FormEvent, type: "booking" | "quote") => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate database write / email API
    setTimeout(() => {
      setIsSubmitting(false);
      const mockId = `LCW-${Math.floor(10000 + Math.random() * 90000)}`;
      setBookingResult({ id: mockId, type });
      triggerConfetti();
    }, 1500);
  };

  const resetForm = () => {
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      vehicleMake: "",
      vehicleModel: "",
      serviceNeeded: "🚗 Hatchback Wash",
      preferredDate: "",
      message: "",
    });
    setBookingResult(null);
  };

  return (
    <section id="booking" className="py-24 bg-slate-50 dark:bg-dark-bg transition-colors duration-300 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">
            Appointment Desk
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Schedule Your Service
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg">
            Book a showroom wash package or request a custom detailing quote today. Our team will verify your slots instantly.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {!bookingResult ? (
            <form className="glass-panel rounded-3xl p-8 sm:p-10 border shadow-2xl space-y-6">
              {/* Form Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="e.g., Joydev Bose"
                    className={`w-full px-4 py-3 rounded-2xl border text-sm bg-white/50 dark:bg-white/5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-all ${
                      errors.fullName ? "border-red-500 focus:ring-red-500" : "border-slate-200 dark:border-white/10"
                    }`}
                  />
                  {errors.fullName && <p className="text-3xs text-red-500 font-medium pl-1">{errors.fullName}</p>}
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g., 9830098300"
                    className={`w-full px-4 py-3 rounded-2xl border text-sm bg-white/50 dark:bg-white/5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-all ${
                      errors.phone ? "border-red-500 focus:ring-red-500" : "border-slate-200 dark:border-white/10"
                    }`}
                  />
                  {errors.phone && <p className="text-3xs text-red-500 font-medium pl-1">{errors.phone}</p>}
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="e.g., joydev@example.com"
                    className={`w-full px-4 py-3 rounded-2xl border text-sm bg-white/50 dark:bg-white/5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-all ${
                      errors.email ? "border-red-500 focus:ring-red-500" : "border-slate-200 dark:border-white/10"
                    }`}
                  />
                  {errors.email && <p className="text-3xs text-red-500 font-medium pl-1">{errors.email}</p>}
                </div>

                {/* Preferred Date */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-2xl border text-sm bg-white/50 dark:bg-white/5 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-all ${
                      errors.preferredDate ? "border-red-500 focus:ring-red-500" : "border-slate-200 dark:border-white/10"
                    }`}
                  />
                  {errors.preferredDate && <p className="text-3xs text-red-500 font-medium pl-1">{errors.preferredDate}</p>}
                </div>

                {/* Vehicle Make */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                    Vehicle Make
                  </label>
                  <input
                    type="text"
                    name="vehicleMake"
                    value={formData.vehicleMake}
                    onChange={handleInputChange}
                    placeholder="e.g., Volkswagen"
                    className={`w-full px-4 py-3 rounded-2xl border text-sm bg-white/50 dark:bg-white/5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-all ${
                      errors.vehicleMake ? "border-red-500 focus:ring-red-500" : "border-slate-200 dark:border-white/10"
                    }`}
                  />
                  {errors.vehicleMake && <p className="text-3xs text-red-500 font-medium pl-1">{errors.vehicleMake}</p>}
                </div>

                {/* Vehicle Model */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                    Vehicle Model
                  </label>
                  <input
                    type="text"
                    name="vehicleModel"
                    value={formData.vehicleModel}
                    onChange={handleInputChange}
                    placeholder="e.g., Virtus GT"
                    className={`w-full px-4 py-3 rounded-2xl border text-sm bg-white/50 dark:bg-white/5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-all ${
                      errors.vehicleModel ? "border-red-500 focus:ring-red-500" : "border-slate-200 dark:border-white/10"
                    }`}
                  />
                  {errors.vehicleModel && <p className="text-3xs text-red-500 font-medium pl-1">{errors.vehicleModel}</p>}
                </div>
              </div>

              {/* Service Selection Dropdown */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                  Service Classification Needed
                </label>
                <select
                  id="service-select"
                  name="serviceNeeded"
                  value={formData.serviceNeeded}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-white/10 text-sm bg-white dark:bg-card text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-all"
                >
                  {services.map((service, sIdx) => (
                    <option key={sIdx} value={service} className="text-slate-900 dark:text-slate-100 dark:bg-slate-900">
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message Box */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                  Additional Details / Estimate Requirements
                </label>
                <textarea
                  id="message-field"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Tell us about your vehicle conditions (e.g., swirl marks, leather tears, pet hair) or select services in the AI Calculator to pre-fill estimates."
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-white/10 text-sm bg-white/50 dark:bg-white/5 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-all resize-none"
                />
              </div>

              {/* Booking & Quote Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={(e) => handleSubmit(e, "booking")}
                  className="w-full py-4 rounded-2xl text-xs font-bold tracking-wide transition-all bg-slate-950 text-white dark:bg-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 flex items-center justify-center space-x-2 shadow-lg disabled:opacity-50 disabled:scale-100"
                >
                  {isSubmitting ? (
                    <span className="w-4.5 h-4.5 border-2 border-slate-500 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Calendar className="w-4 h-4 shrink-0" />
                      <span>Book Appointment</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={(e) => handleSubmit(e, "quote")}
                  className="w-full py-4 rounded-2xl text-xs font-bold tracking-wide transition-all border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:scale-100"
                >
                  {isSubmitting ? (
                    <span className="w-4.5 h-4.5 border-2 border-slate-500 border-t-slate-700 rounded-full animate-spin" />
                  ) : (
                    <>
                      <FileText className="w-4 h-4 shrink-0" />
                      <span>Request Custom Quote</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            // Success Overlay Panel
            <div className="glass-panel border-2 border-gold-500/30 rounded-3xl p-8 sm:p-10 text-center shadow-2xl relative overflow-hidden animate-fade-in-up">
              <div className="absolute top-0 right-0 w-36 h-36 bg-gold-500/10 rounded-full blur-[80px] pointer-events-none" />

              <div className="max-w-md mx-auto space-y-6">
                <div className="mx-auto p-4 rounded-full bg-gold-500/15 text-gold-500 w-fit animate-bounce">
                  <Check className="w-10 h-10 stroke-[3]" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white">
                    {bookingResult.type === "booking" ? "Appointment Reserved!" : "Quote Request Sent!"}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Thank you, <span className="font-bold text-slate-700 dark:text-slate-300">{formData.fullName}</span>. 
                    Our studio team at Salt Lake will review your request and call you within 30 minutes to confirm your slot.
                  </p>
                </div>

                {/* Mock Booking Info Card */}
                <div className="p-5 rounded-2xl bg-slate-150 dark:bg-white/5 border border-slate-200/50 dark:border-white/5 text-left space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Reference ID:</span>
                    <span className="font-display font-bold text-gold-500 tracking-wider uppercase">
                      {bookingResult.id}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Vehicle Selected:</span>
                    <span className="text-slate-700 dark:text-slate-200 font-semibold uppercase">
                      {formData.vehicleMake} {formData.vehicleModel}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Requested Treatment:</span>
                    <span className="text-slate-700 dark:text-slate-200 font-semibold">
                      {formData.serviceNeeded}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Preferred Date:</span>
                    <span className="text-slate-700 dark:text-slate-200 font-semibold">
                      {formData.preferredDate}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-[10px] text-slate-500 justify-center">
                  <ShieldAlert className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                  <span>Bring a copy of this screen or your ID code during drop-off.</span>
                </div>

                <button
                  onClick={resetForm}
                  className="px-6 py-3 rounded-2xl text-xs font-bold bg-slate-950 text-white dark:bg-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
                >
                  Book Another Vehicle
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
