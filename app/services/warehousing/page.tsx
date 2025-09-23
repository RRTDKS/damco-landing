"use client";

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollFloat from '../../components/ScrollFloat';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function WarehousingPage() {
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Animate service cards
    const serviceCards = servicesRef.current?.querySelectorAll('.service-card');
    if (serviceCards) {
      gsap.fromTo(serviceCards, 
        { 
          opacity: 0, 
          y: 100,
          scale: 0.9
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          stagger: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: servicesRef.current,
            start: "top 80%",
            end: "bottom 20%",
          }
        }
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Blurred Background */}
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-sm" style={{ backgroundImage: "url('/warehouse.jpeg')" }} />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />
        
        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl h-full flex flex-col items-center justify-center text-center px-6">
          <div className="max-w-4xl">
            <ScrollFloat 
              containerClassName="!my-4" 
              textClassName="text-white drop-shadow-lg"
            >
              Warehousing
            </ScrollFloat>
            <h2 className="text-2xl md:text-4xl font-bold text-white/90 mt-8 mb-8">
              Safe storage, anytime, always!
            </h2>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-12">
              We offer complementary services to support and streamline our customers&apos; supply chain needs. We offer professional warehousing services to our Lebanese clients.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="inline-block px-8 py-4 bg-white/20 backdrop-blur-md border border-white/30 rounded-full">
                <a 
                  href="#services" 
                  className="text-white font-semibold text-lg hover:text-white/80 transition-colors"
                >
                  Service Overview →
                </a>
              </div>
              <div className="inline-block px-8 py-4 bg-white/20 backdrop-blur-md border border-white/30 rounded-full">
                <a 
                  href="/contact" 
                  className="text-white font-semibold text-lg hover:text-white/80 transition-colors"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="relative py-24 px-6 bg-gradient-to-br from-slate-50 to-blue-50 z-20 -mt-20">
        <div className="mx-auto max-w-7xl pt-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Service Overview
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional warehousing solutions tailored to your business needs
            </p>
          </div>

          <div ref={servicesRef} className="grid lg:grid-cols-3 gap-8">
            {/* Pay Per Use */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-[#3c5ba3] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Pay Per Use</h3>
                  <p className="text-lg text-gray-600 leading-relaxed mb-6">
                    We provide a comprehensive pricing model to our customers, ensuring their needs are met while keeping their costs exclusive to their usage.
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <div className="bg-gradient-to-r from-[#3c5ba3]/10 to-[#50a848]/10 rounded-xl p-6">
                    <h5 className="font-semibold text-gray-900 mb-2">Key Benefit:</h5>
                    <p className="text-gray-600 font-medium">You&apos;ll never be billed for unused space.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Long & Short Term Contracts */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-[#50a848] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Long & Short Term Contracts</h3>
                  <p className="text-lg text-gray-600 leading-relaxed mb-6">
                    Store your goods whenever you need it, whether for a month or for a year! Our warehouses combine a capacity of over 40,000 CBM, providing ample room for growth and ensuring availability of service to our clients.
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <div className="bg-gradient-to-r from-[#50a848]/10 to-[#3c5ba3]/10 rounded-xl p-6">
                    <h5 className="font-semibold text-gray-900 mb-2">Capacity:</h5>
                    <p className="text-gray-600 font-medium">Over 40,000 CBM combined capacity</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Strategic Location */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-[#3c5ba3] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Strategic Location</h3>
                  <p className="text-lg text-gray-600 leading-relaxed mb-6">
                    Our warehouses are strategically located in Beirut, in both the Beirut Port&apos;s Free Zone and Dekwaneh. This proximity to both the city and the main highways give us a competitive edge by allowing for quick distribution across Lebanon.
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <div className="bg-gradient-to-r from-[#3c5ba3]/10 to-[#50a848]/10 rounded-xl p-6">
                    <h5 className="font-semibold text-gray-900 mb-2">Locations:</h5>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Beirut Port&apos;s Free Zone</li>
                      <li>• Dekwaneh</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}