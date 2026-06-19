import React from "react";
import { Shield, Sparkles, Award, Zap, Heart, Check, Users, Star, ClipboardCheck } from "lucide-react";

export default function WhyChooseUs() {
  const stats = [
    { value: "500+", label: "Vehicles Detailed" },
    { value: "4.9", label: "Google Rating", sub: "180+ Reviews" },
    { value: "100%", label: "Satisfaction rate" },
    { value: "8+", label: "Years Experience" },
  ];

  const features = [
    {
      icon: Award,
      title: "Certified Professionals",
      desc: "Our detailing team consists of IDA (International Detailing Association) certified detailers who master surface chemistry.",
    },
    {
      icon: Sparkles,
      title: "Premium Detailing Products",
      desc: "We exclusively import high-end hydrophobic sealants, compounds, and waxes from Gtechniq, Meguiar's, and KochChemie.",
    },
    {
      icon: ClipboardCheck,
      title: "Attention To Detail",
      desc: "We inspect surfaces under specialized LED array lights to correct paint swirls and treat complex panel joints.",
    },
    {
      icon: Shield,
      title: "Fully Insured Service",
      desc: "Rest easy knowing your vehicle is fully insured and safely secured while in our premium Salt Lake detailing studio.",
    },
    {
      icon: Heart,
      title: "Customer Satisfaction Focus",
      desc: "We perform a thorough 40-point post-detailing checklist with you to ensure every crease is spotless.",
    },
    {
      icon: Zap,
      title: "Modern Equipment",
      desc: "Equipped with high-pressure steam extractors, dual-action rotary buffers, and infrared curing lamps for ceramic application.",
    },
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-white dark:bg-black transition-colors duration-300 relative overflow-hidden">
      {/* Background grids */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">
            Why Choose Us
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Uncompromising Standards
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg">
            We don't just wash cars; we restore engineering masterpieces. Discover how our professional standards elevate Le Car Wash.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="flex flex-col p-8 rounded-3xl glass-panel border transition-all duration-300 hover:scale-102 hover:shadow-xl hover:border-gold-500/30"
              >
                <div className="p-3.5 w-fit rounded-2xl bg-gold-500/10 text-gold-600 dark:bg-gold-500/5 dark:text-gold-400 mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2.5">
                  {feature.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats Strip */}
        <div className="glass-panel-dark border border-white/10 rounded-3xl p-8 sm:p-10 max-w-5xl mx-auto shadow-2xl relative">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-white/5">
            {stats.map((stat, sIdx) => (
              <div key={sIdx} className="space-y-1.5 pt-6 lg:pt-0 first:pt-0">
                <span className="font-display font-extrabold text-3xl sm:text-4xl text-gradient-gold text-glow-gold block">
                  {stat.value}
                </span>
                <span className="text-2xs uppercase tracking-widest text-slate-400 font-bold block">
                  {stat.label}
                </span>
                {stat.sub && (
                  <span className="text-[10px] text-slate-500 block">
                    {stat.sub}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
