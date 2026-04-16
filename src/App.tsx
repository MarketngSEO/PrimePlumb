/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  MapPin, 
  Star, 
  Droplets, 
  Wrench, 
  Zap, 
  Waves,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect } from "react";

// SEO Metadata and Schema
const SEO_DATA = {
  title: "Emergency Plumber in Mohammadpur | 24/7 Plumbing Service Dhaka",
  description: "Need a plumber in Mohammadpur? Fast, reliable & affordable plumbing service available 24/7 for pipe leaks, clogged drains, and bathroom fittings. Call 01756144670.",
  keywords: "Plumber in Mohammadpur, Emergency Plumbing Service Dhaka, Plumbing Mohammadpur, Drain Cleaning Dhaka",
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "PlumbingService",
  "name": "Mohammadpur Emergency Plumbing",
  "image": "https://picsum.photos/seed/plumbing-repair/800/600",
  "@id": "",
  "url": "https://ais-dev-4qymaprzzc7atzk3f5easp-798601490180.run.app",
  "telephone": "01756144670",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Mohammadpur",
    "addressLocality": "Dhaka",
    "addressRegion": "Dhaka",
    "postalCode": "1207",
    "addressCountry": "BD"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 23.7658,
    "longitude": 90.3584
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday"
    ],
    "opens": "00:00",
    "closes": "23:59"
  },
  "areaServed": ["Mohammadpur", "Dhanmondi", "Adabor"]
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.title = SEO_DATA.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", SEO_DATA.description);
  }, []);

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-dark-blue flex items-center justify-center p-0 lg:p-3 selection:bg-electric-blue selection:text-white">
      {/* JSON-LD for SEO */}
      <script type="application/ld+json">
        {JSON.stringify(JSON_LD)}
      </script>

      <div className="w-full max-w-[1024px] lg:h-[768px] grid grid-cols-1 lg:grid-cols-[320px_1fr_300px] lg:grid-rows-[auto_1fr_auto] gap-3 p-3 lg:p-0">
        
        {/* Top Bar */}
        <header className="col-span-1 lg:col-span-3 top-bar-bg px-4 py-2 rounded-lg flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-electric-blue rounded flex items-center justify-center">
              <Droplets className="text-white w-5 h-5" />
            </div>
            <span className="text-lg font-bold tracking-tighter">
              <span className="text-electric-blue">DHAKA</span> PLUMBING
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            <a href="tel:01756144670" className="btn-immersive bg-electric-blue text-white">
              <Phone size={14} /> 01756144670
            </a>
            <a href="https://wa.me/8801756144670" target="_blank" rel="noopener noreferrer" className="btn-immersive bg-[#25D366] text-white hidden sm:inline-flex">
              WhatsApp Help
            </a>
          </div>
        </header>

        {/* 1️⃣ HERO SECTION (Left Sidebar) */}
        <section className="immersive-card hero relative overflow-hidden justify-center min-h-[300px] lg:min-h-0">
          <div className="relative z-10">
            <h2 className="text-[14px] text-electric-blue mb-2 flex items-center gap-2">
              <Zap size={14} /> EMERGENCY DISPATCH
            </h2>
            <h1 className="text-2xl mb-3">Emergency Plumbing Service in Mohammadpur</h1>
            <p className="text-sm text-white/80 mb-5 leading-relaxed">
              Available 24/7 for pipe leaks, clogged drains, and bathroom fittings. Get a pro plumber at your doorstep fast with guaranteed satisfaction.
            </p>
            <div className="flex gap-2">
              <a href="tel:01756144670" className="btn-immersive bg-electric-blue text-white flex-1">CALL NOW</a>
              <a href="https://wa.me/8801756144670" target="_blank" rel="noopener noreferrer" className="btn-immersive bg-[#25D366] text-white flex-1">WHATSAPP</a>
            </div>
          </div>
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg width="100%" height="100%" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 50 Q50 20 80 50" stroke="#007BFF" fill="none" strokeWidth="2"/>
            </svg>
          </div>
        </section>

        {/* 2️⃣ SERVICES SECTION (Center) */}
        <section id="services" className="grid grid-cols-1 sm:grid-cols-2 gap-2 lg:overflow-y-auto lg:pr-1">
          {[
            { title: "Pipe Leak Repair", desc: "Leaking pipe repair and burst control experts.", icon: "🚰" },
            { title: "Drain Cleaning", desc: "High-pressure unclogging for sinks and toilets.", icon: "🚿" },
            { title: "Bathroom Fittings", desc: "Professional installation of shower, sink, and taps.", icon: "🛁" },
            { title: "Water Pressure Fix", desc: "Fixing low pressure and pump issues immediately.", icon: "⚡" },
            { 
              title: "Emergency 24/7 Service", 
              desc: "Urgent repair situation? We arrive within 30-45 minutes in Mohammadpur area.", 
              icon: "🚨",
              span: true 
            }
          ].map((service, idx) => (
            <div 
              key={idx} 
              className={`bg-white/5 border border-white/5 p-3 rounded-lg flex gap-3 items-start ${service.span ? 'sm:col-span-2' : ''}`}
            >
              <div className="w-12 h-12 bg-black rounded flex items-center justify-center text-2xl flex-shrink-0">
                {service.icon}
              </div>
              <div className="service-text">
                <h3 className="text-[12px] text-electric-blue mb-0.5">{service.title}</h3>
                <p className="text-[11px] text-white/70 leading-tight">{service.desc}</p>
              </div>
            </div>
          ))}
        </section>

        {/* 3 & 4. Right Side: Why Us & Reviews */}
        <div className="flex flex-col gap-3">
          <section className="immersive-card why-us">
            <h2 className="text-[14px] text-electric-blue mb-2 flex items-center gap-2">
              <CheckCircle2 size={14} /> WHY CHOOSE US
            </h2>
            <ul className="text-[12px] space-y-1.5">
              {[
                "Fast response within Mohammadpur",
                "Experienced local plumbers",
                "Affordable and transparent pricing",
                "24/7 availability",
                "Satisfaction guarantee"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="text-electric-blue font-bold">✓</span> {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="immersive-card reviews flex-1">
            <h2 className="text-[14px] text-electric-blue mb-2 flex items-center gap-2">
              <Star size={14} /> TESTIMONIALS
            </h2>
            <div className="space-y-3 overflow-y-auto max-h-[200px] lg:max-h-none">
              {[
                { name: "Rahim Ahmed", text: "Fixed my burst pipe in 20 mins! Very professional." },
                { name: "Sonia Khan", text: "The best drain cleaning service in Mohammadpur. Highly recommend." },
                { name: "Abir Hasan", text: "Very affordable prices and clean work. Best experience." }
              ].map((review, idx) => (
                <div key={idx} className="text-[11px] pb-2 border-b border-white/10 last:border-0">
                  <div className="text-[#FFD700] mb-1">★★★★★</div>
                  <strong>{review.name}:</strong> "{review.text}"
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* 9. Trust Elements & Areas (Bottom Left) */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between p-2 bg-white/5 rounded border border-white/5 text-[12px]">
            <span>500+ Jobs Completed</span>
            <span className="text-electric-blue font-bold flex items-center gap-1">
              <ShieldCheck size={12} /> Verified
            </span>
          </div>
          <div className="bg-electric-blue/20 p-2 rounded border border-electric-blue/20 text-[11px] text-center">
            <strong>SERVICE AREAS:</strong> Mohammadpur • Dhanmondi • Adabor
          </div>
        </div>

        {/* 6. Map Section (Bottom Center) */}
        <div className="map-container h-[140px] lg:h-full rounded-lg overflow-hidden border border-electric-blue bg-black relative">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14607.602956511454!2d90.3508493!3d23.750985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755bf4d54448c4d%3A0x26906c769ad1007!2sMohammadpur%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1713240000000!5m2!1sen!2sbd" 
            className="w-full h-full border-none map-filter pointer-events-none opacity-40"
            title="Service Location Map"
          ></iframe>
          <div className="absolute inset-0 flex items-center justify-center bg-dark-blue/40">
            <div className="text-center">
              <div className="text-3xl mb-1">📍</div>
              <div className="text-[14px] font-bold text-white">Mohammadpur, Dhaka</div>
              <div className="text-[10px] text-electric-blue uppercase font-bold tracking-widest">Our Service Location</div>
            </div>
          </div>
          <div className="absolute bottom-2 left-2 bg-dark-blue px-2 py-1 rounded text-[10px] font-bold border border-white/10">
            CENTRAL OPERATIONAL HUB
          </div>
        </div>

        {/* 8. Contact Form & Footer CTA (Bottom Right) */}
        <div className="flex flex-col justify-between gap-2">
          <section className="bg-electric-blue p-3 rounded-lg text-white">
            <h3 className="text-[12px] mb-2">BOOK A PLUMBER</h3>
            <form className="space-y-2" onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder="Your Name" className="w-full p-1.5 rounded bg-white text-dark-blue text-[12px] placeholder:text-dark-blue/50" />
              <input type="text" placeholder="Phone Number" className="w-full p-1.5 rounded bg-white text-dark-blue text-[12px] placeholder:text-dark-blue/50" />
              <textarea rows={2} placeholder="Describe Problem" className="w-full p-1.5 rounded bg-white text-dark-blue text-[12px] placeholder:text-dark-blue/50 resize-none"></textarea>
              <button className="w-full bg-dark-blue text-white py-2 font-bold rounded text-[12px] active:scale-95 transition-transform">SUBMIT REQUEST</button>
            </form>
          </section>
          <div className="text-center p-2 text-[11px] bg-white/10 rounded border border-white/10">
            Need a Plumber Right Now? <br/>
            <strong className="text-electric-blue">Call: 01756144670</strong>
          </div>
        </div>

      </div>

      {/* Mobile Floating WhatsApp (Only visible on small screens when not using fixed layout) */}
      <a 
        href="https://wa.me/8801756144670" 
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-3 rounded-full shadow-2xl lg:hidden"
      >
        <MessageSquare size={24} />
      </a>
    </div>
  );
}
