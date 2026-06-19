"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, ArrowRight, Check, ShieldCheck, HelpCircle } from "lucide-react";

type VehicleType = "hatchback" | "sedan" | "compact-suv" | "suv";

interface ServiceItem {
  id: string;
  name: string;
  basePrice: number; // base price for Hatchback
  suvMultiplier: number; // multiplier for SUV
  sedanMultiplier: number;
  csuvMultiplier: number;
}

export default function QuoteCalculator() {
  const [vehicle, setVehicle] = useState<VehicleType>("sedan");
  const [selectedServices, setSelectedServices] = useState<string[]>(["wash"]);
  const [selectedDetailing, setSelectedDetailing] = useState<string[]>([]);
  const [totalMin, setTotalMin] = useState(0);
  const [totalMax, setTotalMax] = useState(0);

  const vehicleTypes = [
    { id: "hatchback", name: "Hatchback", desc: "e.g., Swift, i10", icon: "🚗" },
    { id: "sedan", name: "Sedan", desc: "e.g., Virtus, City", icon: "🚙" },
    { id: "compact-suv", name: "Compact SUV", desc: "e.g., Nexon, Brezza", icon: "🚘" },
    { id: "suv", name: "Full SUV", desc: "e.g., Harrier, Fortuner", icon: "🚐" },
  ];

  const servicesList: ServiceItem[] = [
    { id: "wash", name: "Interior + Exterior Wash", basePrice: 400, sedanMultiplier: 1.25, csuvMultiplier: 1.125, suvMultiplier: 1.25 },
    { id: "exterior", name: "Exterior Only Wash", basePrice: 200, sedanMultiplier: 1.25, csuvMultiplier: 1.25, suvMultiplier: 1.5 },
  ];

  const detailingOptions = [
    { id: "polishing", name: "Car Polishing", desc: "Restore shine and remove minor imperfections for a showroom finish.", icon: "✨" },
    { id: "waxing", name: "Car Waxing", desc: "Protect your paintwork while enhancing gloss and depth.", icon: "🛡️" },
    { id: "interior", name: "Deep Interior Cleaning", desc: "Complete interior sanitization and stain removal.", icon: "🧼" },
    { id: "dashboard", name: "Dashboard Polishing", desc: "Restore dashboard surfaces and protect against fading.", icon: "💎" },
    { id: "tire", name: "Tire Polishing", desc: "Achieve a rich black finish with long-lasting protection.", icon: "🛞" },
    { id: "rust", name: "Rust Removal", desc: "Professional rust treatment and prevention.", icon: "🔧" },
    { id: "bird", name: "Bird Dropping Removal", desc: "Safe removal without damaging paintwork.", icon: "🐦" },
    { id: "water", name: "Water Spot Removal", desc: "Eliminate stubborn water marks and restore clarity.", icon: "💧" }
  ];

  useEffect(() => {
    let min = 0;
    
    selectedServices.forEach((serviceId) => {
      const service = servicesList.find((s) => s.id === serviceId);
      if (service) {
        let price = service.basePrice;
        if (vehicle === "sedan") price = Math.round(price * service.sedanMultiplier);
        else if (vehicle === "compact-suv") price = Math.round(price * service.csuvMultiplier);
        else if (vehicle === "suv") price = Math.round(price * service.suvMultiplier);
        min += price;
      }
    });

    setTotalMin(min);
    setTotalMax(Math.round(min * 1.1)); // Wash range has a 10% buffer
  }, [vehicle, selectedServices]);

  const toggleService = (id: string) => {
    setSelectedServices([id]);
  };

  const toggleDetailing = (id: string) => {
    if (selectedDetailing.includes(id)) {
      setSelectedDetailing(selectedDetailing.filter((item) => item !== id));
    } else {
      setSelectedDetailing([...selectedDetailing, id]);
    }
  };

  const handleBookEstimate = () => {
    // Generate text of services
    const washName = servicesList.find((s) => s.id === selectedServices[0])?.name || "";
    const detailingNames = selectedDetailing.map((id) => detailingOptions.find((d) => d.id === id)?.name || "").filter(Boolean);
    const summary = [washName, ...detailingNames].join(", ");

    // Autofill Booking form
    const bookingForm = document.getElementById("booking");
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: "smooth" });
      const selectElement = document.getElementById("service-select") as HTMLSelectElement;
      const messageElement = document.getElementById("message-field") as HTMLTextAreaElement;
      
      if (selectElement) {
        selectElement.value = selectedDetailing.length > 0 ? "Custom Detail Estimate" : washName;
        const event = new Event("change", { bubbles: true });
        selectElement.dispatchEvent(event);
      }
      
      if (messageElement) {
        const priceText = selectedDetailing.length > 0 
          ? "Custom Price (Depends on vehicle condition)" 
          : `₹${totalMin.toLocaleString("en-IN")} - ₹${totalMax.toLocaleString("en-IN")}`;
          
        messageElement.value = `AI Calculator Estimate: ${priceText}\nServices Selected: ${summary}\nVehicle Type: ${vehicle.toUpperCase()}`;
        const event = new Event("input", { bubbles: true });
        messageElement.dispatchEvent(event);
      }
    }
  };

  return (
    <section id="calculator" className="py-24 bg-white dark:bg-black transition-colors duration-300 relative overflow-hidden">
      {/* Subtle glowing elements */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-gold-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-500 text-2xs font-extrabold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Smart Estimator</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            AI-Powered Quote Calculator
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg">
            Diagnose your vehicle's requirements and get an instant, custom estimate range based on car size and specialized treatment options.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-6xl mx-auto">
          {/* Controls Column (Left) */}
          <div className="lg:col-span-7 space-y-8 glass-panel p-6 sm:p-8 rounded-3xl border">
            {/* Step 1: Vehicle Size */}
            <div className="space-y-4">
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-slate-400">
                1. Select Vehicle Classification
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {vehicleTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setVehicle(type.id as VehicleType)}
                    className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-300 text-center ${
                      vehicle === type.id
                        ? "bg-slate-950 border-slate-950 text-white dark:bg-white dark:border-white dark:text-slate-950 scale-102"
                        : "border-slate-200 dark:border-white/10 hover:border-slate-400 dark:hover:border-white/30 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    <span className="text-2xl mb-1">{type.icon}</span>
                    <span className="font-semibold text-xs">{type.name}</span>
                    <span className="text-[10px] opacity-75 mt-0.5">{type.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Wash Selection */}
            <div className="space-y-4">
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>2. Select Wash Package</span>
                <span className="text-[10px] font-sans font-medium lowercase text-slate-500">select one option</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {servicesList.map((service) => {
                  const isChecked = selectedServices.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      onClick={() => toggleService(service.id)}
                      className={`flex items-center justify-between p-4 rounded-2xl border text-left transition-all ${
                        isChecked
                          ? "bg-slate-900/5 dark:bg-white/5 border-gold-500/50 text-slate-900 dark:text-white"
                          : "border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          isChecked ? "bg-gold-500 border-gold-500 text-slate-950" : "border-slate-300 dark:border-white/20"
                        }`}>
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <span className="text-xs font-semibold">{service.name}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Detailing Treatments */}
            <div className="space-y-4 pt-4 border-t border-slate-200/50 dark:border-white/5">
              <h3 className="font-display font-bold text-sm uppercase tracking-wider text-slate-400 flex items-center justify-between">
                <span>3. Additional Detailing Options</span>
                <span className="text-[10px] font-sans font-medium lowercase text-slate-500">Custom Price depends on condition</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {detailingOptions.map((option) => {
                  const isChecked = selectedDetailing.includes(option.id);
                  return (
                    <button
                      key={option.id}
                      onClick={() => toggleDetailing(option.id)}
                      className={`flex flex-col p-4 rounded-2xl border text-left transition-all ${
                        isChecked
                          ? "bg-slate-900/5 dark:bg-white/5 border-gold-500/50 text-slate-900 dark:text-white"
                          : "border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          isChecked ? "bg-gold-500 border-gold-500 text-slate-950" : "border-slate-300 dark:border-white/20"
                        }`}>
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                        <div className="space-y-1">
                          <span className="text-xs font-bold flex items-center space-x-1.5">
                            <span>{option.icon}</span>
                            <span>{option.name}</span>
                          </span>
                          <p className="text-[10px] text-slate-500 leading-normal">{option.desc}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Estimate Display Column (Right) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-gold-500/10 rounded-full blur-[80px] pointer-events-none" />

              <div className="space-y-6 relative z-10">
                <span className="inline-flex px-3 py-1 rounded-full text-3xs font-extrabold uppercase tracking-widest bg-white/10 text-gold-400 border border-white/5">
                  Live Assessment Estimate
                </span>

                <div className="space-y-1">
                  <span className="text-slate-500 text-xs font-medium uppercase tracking-wider block">Estimated Price</span>
                  {selectedDetailing.length > 0 ? (
                    <div className="pt-2">
                      <span className="font-display font-extrabold text-2xl sm:text-3xl text-gold-400 block leading-tight text-glow-gold">
                        Custom Price
                      </span>
                      <span className="text-xs text-slate-300 block mt-1 leading-relaxed">
                        Depends on vehicle condition
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-baseline space-x-2">
                      <span className="font-display font-extrabold text-4xl sm:text-5xl text-white">
                        ₹{totalMin.toLocaleString("en-IN")}
                      </span>
                      <span className="text-slate-400 font-medium text-lg">to</span>
                      <span className="font-display font-extrabold text-3xl sm:text-4xl text-gold-400">
                        ₹{totalMax.toLocaleString("en-IN")}
                      </span>
                    </div>
                  )}
                  {selectedDetailing.length === 0 && (
                    <span className="text-[10px] text-slate-500 block pt-1">
                      *Final price subject to physical inspection.
                    </span>
                  )}
                </div>

                <div className="border-t border-white/10 pt-6 space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Selected Wash</span>
                    <span className="text-slate-200 font-semibold">
                      {servicesList.find((s) => s.id === selectedServices[0])?.name}
                    </span>
                  </div>
                  {selectedDetailing.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-white/5">
                      <span className="text-slate-400 text-xs block">Detailing Add-ons ({selectedDetailing.length}):</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedDetailing.map((id) => {
                          const option = detailingOptions.find((d) => d.id === id);
                          return (
                            <span key={id} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/5 text-gold-400 text-[10px] font-medium">
                              {option?.name}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-start space-x-3">
                  <ShieldCheck className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-white block">Price Guarantee</span>
                    <p className="text-[10px] text-slate-400 leading-normal">
                      We use top-tier Gtechniq & KochChemie products. No hidden charges. Satisfaction guaranteed.
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleBookEstimate}
                  className="w-full py-4 rounded-2xl text-xs font-bold tracking-wide transition-all bg-gold-500 text-slate-950 hover:bg-gold-600 active:scale-98 flex items-center justify-center space-x-2"
                >
                  <span>Book this Estimate</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-6 border flex items-center space-x-4">
              <div className="p-3 bg-slate-900/5 dark:bg-white/5 text-slate-500 rounded-2xl shrink-0">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Need Custom Paint Correction?</span>
                <p className="text-[10px] text-slate-500 leading-tight">
                  Ceramic coatings or multi-stage corrections depend heavily on paint health. Contact our pros for a manual estimate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
