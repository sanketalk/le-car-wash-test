import React from "react";
import { MapPin, Phone, Compass, Landmark, ShieldAlert } from "lucide-react";

export default function ServiceArea() {
  const coverageAreas = [
    "Salt Lake City (Sectors 1, 2, 3, 4, 5)",
    "New Town & Rajarhat",
    "Lake Town & Bangur Avenue",
    "Kankurgachi & Phoolbagan",
    "Ultadanga & Belgachia",
    "Phoolbagan & Kadapara",
  ];

  return (
    <section id="location" className="py-24 bg-white dark:bg-black transition-colors duration-300 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-bold">
            Studio Location
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
            Visit Our Detailing Center
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg">
            Located in the heart of Salt Lake City, our state-of-the-art detailing studio is equipped to handle premium automotive treatments.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch max-w-6xl mx-auto">
          {/* Info & Coverage Column (Left) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border space-y-6">
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white flex items-center space-x-2.5">
                <Landmark className="w-5 h-5 text-gold-500" />
                <span>Workshop Info</span>
              </h3>

              <div className="space-y-4">
                <div className="flex items-start space-x-3.5">
                  <MapPin className="w-5 h-5 text-gold-500 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">Address</span>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                      DD 32, Sector 1, Bidhannagar (Salt Lake), near City Centre petrol pump, Kolkata - 700064
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Phone className="w-5 h-5 text-gold-500 mt-0.5 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">Contact Desk</span>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      +91 93309 03246 (Booking desk)
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200/50 dark:border-white/5">
                <a
                  href="https://maps.app.goo.gl/5Lfu7nwMVN8pwpPt6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 py-3 rounded-2xl text-xs font-bold bg-slate-950 text-white dark:bg-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
                >
                  <Compass className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>
                <a
                  href="tel:+919330903246"
                  className="flex items-center justify-center space-x-2 py-3 rounded-2xl text-xs font-bold border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Studio</span>
                </a>
              </div>
            </div>

            {/* Coverage Areas */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border space-y-5">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-sm uppercase tracking-wider text-slate-400">
                  Detailing Coverage
                </h3>
                <p className="text-[10px] text-slate-500">
                  Providing professional pick-up and delivery services across:
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {coverageAreas.map((area, index) => (
                  <span
                    key={index}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-white/5 border border-slate-200/50 dark:border-white/5 text-slate-700 dark:text-slate-300"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Embedded Google Map (Right) */}
          <div className="lg:col-span-7 h-[400px] lg:h-auto rounded-3xl overflow-hidden shadow-xl border border-slate-200 dark:border-white/10 bg-slate-950">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.094589255677!2d88.40934521124443!3d22.585868832842065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02753ddf9bd315%3A0xc8bc369bf32c1ca3!2sle%20Car%20wash%2C%20DD%20Block%2C%20Sector%201%2C%20Bidhannagar%2C%20Kolkata%2C%20West%20Bengal%20700064!5e0!3m2!1sen!2sin!4v1718816999999!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Le Car Wash Google Maps Location"
              className="grayscale-[20%] dark:grayscale-[80%] invert-0 dark:invert-[90%] contrast-[110%] transition-all duration-300"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
