import React from "react";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import Services from "@/components/sections/Services";
import QuoteCalculator from "@/components/sections/QuoteCalculator";
import Gallery from "@/components/sections/Gallery";
import Portfolio from "@/components/sections/Portfolio";
import Reels from "@/components/sections/Reels";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Reviews from "@/components/sections/Reviews";
import ServiceArea from "@/components/sections/ServiceArea";
import BookingForm from "@/components/sections/BookingForm";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/ui/FloatingActions";


export default function Home() {
  return (
    <>
      {/* Glassmorphic Navigation Bar containing the stacked OffersBanner */}
      <Navbar />

      {/* Main Page Layout */}
      <main className="flex-grow">
        {/* Fullscreen Video Hero Section */}
        <Hero />

        {/* Core Value Pillars Grid */}
        <TrustBar />

        {/* regular Wash Packages & Special Detailing Treatments */}
        <Services />

        {/* AI-powered Quote Estimator */}
        <QuoteCalculator />

        {/* Interactive Image Comparison Slider Gallery */}
        <Gallery />

        {/* Real Customer Delivery Portfolio Showcase */}
        <Portfolio />

        {/* Instagram/Shorts Detailing Video Reels Grid */}
        <Reels />

        {/* Trust features & statistical counter cards */}
        <WhyChooseUs />

        {/* Google Scorecard & Customer reviews */}
        <Reviews />

        {/* Embedded Google Maps & coverage details */}
        <ServiceArea />

        {/* Premium Booking & Quote Request Form */}
        <BookingForm />

        {/* Frequently Asked Questions accordion */}
        <FAQ />
      </main>

      {/* Multi-layered Footer */}
      <Footer />

      {/* Floating dialers & WhatsApp buttons */}
      <FloatingActions />
    </>
  );
}


