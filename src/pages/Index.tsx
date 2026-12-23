import React, { useState, useEffect } from "react";
import { Phone } from "lucide-react";
import Navbar from "@/components/ui/navbar";
import Hero from "@/components/sections/Hero";
import StatsBand from "@/components/sections/StatsBand";
import About from "@/components/sections/About";
import IntegrationsMarquee from "@/components/sections/IntegrationsMarquee";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import WhyUs from "@/components/sections/WhyUs";
import Careers from "@/components/sections/Careers";
import FAQ from "@/components/sections/FAQ";
import ClosingCTA from "@/components/sections/ClosingCTA";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import ContactPopup from "@/components/ContactPopup";
import WhatsAppIcon from "@/components/ui/whatsapp-icon";
import { SmoothScroll } from "@/components/smooth-scroll";
import { smoothScrollTo } from "@/lib/scroll-utils";
import { CircleMaskTransition } from "@/components/ui/circle-mask-transition";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { useSeo } from "@/hooks/use-seo";

export const Index: React.FC = () => {
  useSeo({
    title: "IncarnetiX Tech | One Platform, Complete Business Automation",
    description:
      "IncarnetiX Tech Pvt. Ltd. is a New Delhi, India-based business automation and software integration company. Connect sales, billing, HR, and AI tools into one unified platform.",
    canonicalPath: "/",
  });

  const [selectedService, setSelectedService] = useState<string>("Business Automation");
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);

  // Gentle timed consultation popup (15 seconds, shown once per session)
  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem("incarnetix_popup_shown");
    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsPopupOpen(true);
        sessionStorage.setItem("incarnetix_popup_shown", "true");
      }, 15000);
      return () => clearTimeout(timer);
    }
  }, []);

  // Ensure page starts at the very top if no anchor hash is specified
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, []);

  // Handle URL hashes smoothly
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      setTimeout(() => {
        smoothScrollTo(hash, 80, 1.35);
      }, 200);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      {/* Precision Circular Custom Cursor (Desktop Only) */}
      <CustomCursor />

      {/* 60fps Smooth scroll controller */}
      <SmoothScroll />

      {/* Sticky Glass Navbar with Progress indicator & Scrollspy */}
      <Navbar />

      {/* Main Page Flow */}
      <main id="main-content">
        {/* 1. Outcome-led Hero with animated Automation Workflow & Orbit Mockup */}
        <Hero />

        {/* 2. Animated Count-up Stats Band */}
        <StatsBand />

        {/* 3. About IncarnetiX */}
        <About />

        {/* 4. Partner Software & Integrations Marquee (Wrapped in Scroll-Driven Circle Mask) */}
        <CircleMaskTransition>
          <IntegrationsMarquee />
        </CircleMaskTransition>

        {/* 5. Complete 9 Services Grid */}
        <Services onSelectService={(srv) => setSelectedService(srv)} />

        {/* 6. "How We Work" Numbered Methodology */}
        <Process />

        {/* 6. Why IncarnetiX / Differentiators Bento Grid */}
        <WhyUs />

        {/* 7. Clean Typographic Careers Section (Zero photos) */}
        <Careers />

        {/* 8. Accessible FAQ Accordion */}
        <FAQ />

        {/* 9. Closing High-Impact CTA Band (Wrapped in Circle Mask) */}
        <CircleMaskTransition>
          <ClosingCTA />
        </CircleMaskTransition>

        {/* 10. Modern Contact Form + Interactive Map */}
        <Contact selectedService={selectedService} />
      </main>

      {/* Structured Enterprise Footer */}
      <Footer />

      {/* Floating Action Button: WhatsApp (Bottom Right) */}
      <a
        href="https://wa.me/919773880816"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-12 h-12 sm:w-14 sm:h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-glow transition-all duration-300 hover:scale-110 active:scale-95 border-2 border-white/20"
        aria-label="Chat with IncarnetiX on WhatsApp"
        title="Chat on WhatsApp (+91-9773880816)"
      >
        <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
      </a>

      {/* Floating Action Button: Direct Phone Call (Bottom Left) */}
      <a
        href="tel:+919773880816"
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-tr from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-glow transition-all duration-300 hover:scale-110 active:scale-95 border-2 border-white/20"
        aria-label="Call IncarnetiX Tech"
        title="Call +91-9773880816"
      >
        <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
      </a>

      {/* Timed Consultation Popup */}
      <ContactPopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </div>
  );
};

export default Index;

