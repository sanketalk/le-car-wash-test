import React from "react";
import { Sparkles, ShieldCheck, Award, MapPin } from "lucide-react";

export default function TrustBar() {
  const trustItems = [
    {
      icon: Award,
      title: "Professional Detailing",
      desc: "IDA Certified experts",
    },
    {
      icon: Sparkles,
      title: "Premium Products",
      desc: "Gtechniq & KochChemie",
    },
    {
      icon: ShieldCheck,
      title: "Satisfaction Guaranteed",
      desc: "100% Quality checklist",
    },
    {
      icon: MapPin,
      title: "Local Care Experts",
      desc: "Salt Lake & nearby Kolkata",
    },
  ];

  return (
    <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl border backdrop-blur-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-slate-200 dark:divide-white/10">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className={`flex items-start space-x-4 pt-6 sm:pt-0 first:pt-0 lg:px-6 first:pl-0 last:pr-0`}
              >
                <div className="p-3 rounded-2xl bg-gold-500/10 text-gold-600 dark:bg-gold-500/5 dark:text-gold-400 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 dark:text-white text-base">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
