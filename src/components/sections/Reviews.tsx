import React from "react";
import { Star, ShieldCheck, Map } from "lucide-react";

export default function Reviews() {
  const reviewsList = [
    {
      name: "Anirban Sen",
      initials: "AS",
      rating: 5,
      date: "2 weeks ago",
      text: "Took my new Virtus for a ceramic coating and paint correction here. The finish is absolutely stunning, water beads off beautifully. Very professional staff in Salt Lake. Fully satisfied!",
      verified: true,
    },
    {
      name: "Sneha Chatterjee",
      initials: "SC",
      rating: 5,
      date: "1 month ago",
      text: "Best car detailing shop in Bidhannagar! The deep interior cleaning was incredibly thorough. They removed some very stubborn stains from the fabric upholstery. It smells brand new.",
      verified: true,
    },
    {
      name: "Rajesh Gupta",
      initials: "RG",
      rating: 5,
      date: "3 days ago",
      text: "Regular customer at Le Car Wash. Their basic hatchback package is great value for money and they pay attention to wheel arches and door joints. Extremely friendly crew.",
      verified: true,
    },
    {
      name: "Vikram Malhotra",
      initials: "VM",
      rating: 5,
      date: "3 weeks ago",
      text: "Outstanding experience. Got my Harrier detailed and polished. Removed all minor scratch marks and swirls under their detailing lamps. Showroom gloss restored!",
      verified: true,
    },
  ];

  return (
    <section id="reviews" className="py-24 bg-slate-50 dark:bg-dark-bg transition-colors duration-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">
            Customer Testimonials
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Trusted By Car Enthusiasts
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg">
            Read what our verified clients say about their detailing experiences at Le Car Wash Kolkata.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-6xl mx-auto">
          {/* Scorecard Column (Left) */}
          <div className="lg:col-span-4 glass-panel p-6 sm:p-8 rounded-3xl border space-y-6">
            <div className="flex items-center space-x-3">
              {/* Google G logo simulation */}
              <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center font-bold text-base text-slate-800 border select-none">
                <span className="text-blue-500">G</span>
                <span className="text-red-500">o</span>
                <span className="text-yellow-500">o</span>
                <span className="text-green-500">g</span>
              </div>
              <div>
                <h3 className="font-display font-bold text-slate-900 dark:text-white text-base leading-tight">
                  Google Reviews
                </h3>
                <span className="text-slate-400 text-2xs">Verified Local Listing</span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-baseline space-x-2">
                <span className="font-display font-extrabold text-5xl text-slate-900 dark:text-white">
                  4.9
                </span>
                <span className="text-slate-400 text-base">/ 5.0</span>
              </div>
              <div className="flex items-center space-x-1 text-gold-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-xs text-slate-500 block pt-1">
                Based on 180+ client reviews
              </span>
            </div>

            {/* Simulated bar ratings */}
            <div className="space-y-2.5 pt-4 border-t border-slate-200/50 dark:border-white/5">
              {[
                { stars: 5, pct: "94%" },
                { stars: 4, pct: "5%" },
                { stars: 3, pct: "1%" },
                { stars: 2, pct: "0%" },
                { stars: 1, pct: "0%" },
              ].map((row) => (
                <div key={row.stars} className="flex items-center text-xs">
                  <span className="w-3 text-slate-400 font-semibold">{row.stars}</span>
                  <Star className="w-3 h-3 text-slate-400 fill-current mx-1.5 shrink-0" />
                  <div className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-white/5 overflow-hidden">
                    <div
                      className="h-full bg-gold-500 rounded-full"
                      style={{ width: row.pct }}
                    />
                  </div>
                  <span className="w-8 text-right text-slate-400 text-3xs font-medium pl-2">{row.pct}</span>
                </div>
              ))}
            </div>

            <a
              href="https://maps.app.goo.gl/5Lfu7nwMVN8pwpPt6"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-2xl text-xs font-bold tracking-wide transition-all bg-slate-950 text-white dark:bg-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 flex items-center justify-center space-x-2"
            >
              <Map className="w-4 h-4" />
              <span>Write a Google Review</span>
            </a>
          </div>

          {/* Reviews List Column (Right) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reviewsList.map((rev, index) => (
              <div
                key={index}
                className="flex flex-col justify-between p-6 rounded-3xl glass-panel border shadow-sm transition-all hover:shadow-md"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-slate-950/5 dark:bg-white/5 text-gold-500 flex items-center justify-center font-display font-extrabold text-sm border border-slate-200/50 dark:border-white/5 select-none">
                        {rev.initials}
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-xs text-slate-900 dark:text-white leading-tight">
                          {rev.name}
                        </h4>
                        <span className="text-[10px] text-slate-400">{rev.date}</span>
                      </div>
                    </div>
                    {rev.verified && (
                      <div className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-500 text-[9px] font-bold">
                        <ShieldCheck className="w-3 h-3 shrink-0" />
                        <span>Verified</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-0.5 text-gold-500 mb-3">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>

                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 italic">
                    "{rev.text}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
