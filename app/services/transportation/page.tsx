"use client";

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollFloat from '../../components/ScrollFloat';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function TransportationPage() {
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
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-sm" style={{ backgroundImage: "url('/transportation.jpg')" }} />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />
        
        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl h-full flex flex-col items-center justify-center text-center px-6">
          <div className="max-w-4xl">
            <ScrollFloat 
              containerClassName="!my-4" 
              textClassName="text-white drop-shadow-lg"
            >
              Transportation
            </ScrollFloat>
            <h2 className="text-2xl md:text-4xl font-bold text-white/90 mt-8 mb-8">
              All your inland transportation needs.
            </h2>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-12">
              Get transportation quotations fast! From LTL to multi-truckload movements, we&apos;ve got you covered.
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
              Comprehensive inland transportation solutions for all your cargo needs
            </p>
          </div>

          <div ref={servicesRef} className="grid lg:grid-cols-3 gap-8">
            {/* We Know Transportation */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-[#3c5ba3] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">We Know Transportation</h3>
                  <p className="text-lg text-gray-600 leading-relaxed mb-6">
                    Inland transportation is one of the key aspect of global supply chains. Our extensive experience in this field and with the help of key partners, we&apos;re able to complement our clients&apos; needs and provide a comprehensive set of tools to enable their products&apos; movements.
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <div className="bg-gradient-to-r from-[#3c5ba3]/10 to-[#50a848]/10 rounded-xl p-6">
                    <h5 className="font-semibold text-gray-900 mb-2">Our Expertise:</h5>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Extensive industry experience</li>
                      <li>• Key partner network</li>
                      <li>• Comprehensive tool set</li>
                      <li>• Global supply chain focus</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* To and From Anywhere in the World */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-[#50a848] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">To and From Anywhere in the World</h3>
                  <p className="text-lg text-gray-600 leading-relaxed mb-6">
                    Our experienced staff can quickly organize Door-To-Port and Port-To-Door movements.
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <div className="bg-gradient-to-r from-[#50a848]/10 to-[#3c5ba3]/10 rounded-xl p-6">
                    <h5 className="font-semibold text-gray-900 mb-2">Movement Types:</h5>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Door-To-Port</li>
                      <li>• Port-To-Door</li>
                      <li>• Global coverage</li>
                      <li>• Quick organization</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Cargo Agnostic */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-[#3c5ba3] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Cargo Agnostic</h3>
                  <p className="text-lg text-gray-600 leading-relaxed mb-6">
                    We&apos;ll select the best people to handle the job, depending on our customers&apos; needs.
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <div className="bg-gradient-to-r from-[#3c5ba3]/10 to-[#50a848]/10 rounded-xl p-6">
                    <h5 className="font-semibold text-gray-900 mb-2">Our Approach:</h5>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Specialized personnel selection</li>
                      <li>• Customer-specific solutions</li>
                      <li>• Flexible cargo handling</li>
                      <li>• Tailored service delivery</li>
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