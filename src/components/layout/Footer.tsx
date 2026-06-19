import React from "react";
import { Droplets, Phone, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const serviceAreas = [
    "Salt Lake City (Sector 1 to 5)",
    "New Town & Rajarhat",
    "Lake Town & Bangur",
    "Kankurgachi & Phoolbagan",
    "Ultadanga & Belgachia",
    "Baguiati & Keshtopur",
  ];

  const socialLinks = [
    { name: "Google Maps", href: "https://maps.app.goo.gl/5Lfu7nwMVN8pwpPt6" },
    { name: "Instagram", href: "https://instagram.com" },
    { name: "Facebook", href: "https://facebook.com" },
    { name: "YouTube", href: "https://youtube.com" },
  ];

  return (
    <footer className="relative bg-slate-950 text-slate-400 border-t border-white/5 pt-16 pb-12 overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <a href="#" className="flex items-center space-x-2 group">
              <div className="p-2 rounded-xl bg-white/10 text-gold-400">
                <Droplets className="w-5 h-5" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                Le Car<span className="text-gold-500">Wash</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed text-slate-400">
              Kolkata's premier vehicle detailing and paint protection studio. We restore, protect, and elevate your vehicle to a showroom standard with state-of-the-art equipment and certified experts.
            </p>
            <div className="pt-2">
              <div className="flex items-center space-x-2 text-sm text-slate-300">
                <Clock className="w-4 h-4 text-gold-400 shrink-0" />
                <span className="font-semibold">Tue - Sun:</span>
                <span>8:30 AM - 8:00 PM</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-slate-500 mt-1 pl-6">
                <span>Monday: Closed (By Appointment Only)</span>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-white tracking-wide text-sm uppercase">
              Get in Touch
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-gold-400 mt-0.5 shrink-0" />
                <span className="leading-relaxed">
                  DD 32, Sector 1, Bidhannagar (Salt Lake), near City Centre petrol pump, Kolkata - 700064
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="tel:+919330903246" className="hover:text-white transition-colors">
                  +91 93309 03246
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="mailto:info@lecarwash.in" className="hover:text-white transition-colors">
                  info@lecarwash.in
                </a>
              </li>
            </ul>
          </div>

          {/* Service Coverage Areas */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-white tracking-wide text-sm uppercase">
              Coverage Areas
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              {serviceAreas.map((area, index) => (
                <li key={index} className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold-500/60" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Maps */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-white tracking-wide text-sm uppercase">
              Follow Us
            </h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 group hover:text-white transition-colors"
                >
                  <span>{social.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-gold-400 transition-colors" />
                </a>
              ))}
            </div>
            <div className="pt-4 border-t border-white/5">
              <a
                href="https://maps.app.goo.gl/5Lfu7nwMVN8pwpPt6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full px-4 py-2.5 rounded-xl border border-white/10 hover:border-gold-500/50 hover:bg-white/5 hover:text-white text-xs font-semibold tracking-wide transition-all"
              >
                View on Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-12 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-500">
            &copy; {currentYear} Le Car Wash. All rights reserved.
          </p>
          <div className="flex space-x-6 text-slate-500">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#faq" className="hover:text-slate-300">FAQs</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
