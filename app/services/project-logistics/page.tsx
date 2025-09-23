"use client";

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollFloat from '../../components/ScrollFloat';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ProjectLogisticsPage() {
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
          stagger: 0.2,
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
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-sm" style={{ backgroundImage: "url('/project.avif')" }} />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />
        
        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl h-full flex flex-col items-center justify-center text-center px-6">
          <div className="max-w-4xl">
            <ScrollFloat 
              containerClassName="!my-4" 
              textClassName="text-white drop-shadow-lg"
            >
              Project Logistics
            </ScrollFloat>
            <h2 className="text-2xl md:text-4xl font-bold text-white/90 mt-8 mb-8">
              We Get Things Done.
            </h2>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-12">
              At Damco we offer a turnkey logistics platform that&apos;s ready to accompany you from project conception till the very end.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="inline-block px-8 py-4 bg-white/20 backdrop-blur-md border border-white/30 rounded-full">
                <a 
                  href="#services" 
                  className="text-white font-semibold text-lg hover:text-white/80 transition-colors"
                >
                  What We Do →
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
              What We Do
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive project logistics solutions for complex undertakings
            </p>
          </div>

          <div ref={servicesRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* In Country Personnel */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-[#3c5ba3] rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">In Country Personnel</h3>
                </div>
                <p className="text-gray-600 text-center">Providing local expertise.</p>
              </div>
            </div>

            {/* Scalable Solutions */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-[#50a848] rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Scalable Solutions</h3>
                </div>
                <p className="text-gray-600 text-center">With specialized services.</p>
              </div>
            </div>

            {/* Streamlined Operations */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-[#3c5ba3] rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Streamlined Operations</h3>
                </div>
                <p className="text-gray-600 text-center">To navigate and comply with regulations.</p>
              </div>
            </div>

            {/* Proven Expertise */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-[#50a848] rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Proven Expertise</h3>
                </div>
                <p className="text-gray-600 text-center">Maintaining supply chain services in challenging environments.</p>
              </div>
            </div>

            {/* Expanded Reach */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-[#3c5ba3] rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Expanded Reach</h3>
                </div>
                <p className="text-gray-600 text-center">Through own employees and trusted partners.</p>
              </div>
            </div>

            {/* Dedicated Operations Teams */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-[#50a848] rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Dedicated Operations Teams</h3>
                </div>
                <p className="text-gray-600 text-center">For complex projects and reconstruction efforts.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}