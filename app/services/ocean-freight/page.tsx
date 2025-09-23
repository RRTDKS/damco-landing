"use client";

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollFloat from '../../components/ScrollFloat';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function OceanFreightPage() {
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
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-sm" style={{ backgroundImage: "url('/ocean-freight.jpg')" }} />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />
        
        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl h-full flex flex-col items-center justify-center text-center px-6">
          <div className="max-w-4xl">
            <ScrollFloat 
              containerClassName="!my-4" 
              textClassName="text-white drop-shadow-lg"
            >
              Ocean Freight
            </ScrollFloat>
            <h2 className="text-2xl md:text-4xl font-bold text-white/90 mt-8 mb-8">
              Connecting Your Product to the World
            </h2>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-12">
              At Damco we love ocean freight and have over 100 years experience with shipping our customers products to their final destinations safely.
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
              Choose the ocean freight solution that best fits your shipping needs
            </p>
          </div>

          <div ref={servicesRef} className="grid lg:grid-cols-2 gap-12">
            {/* FCL Service */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-[#3c5ba3] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">FCL</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Our Full Container Load service involves shipping a full container as a single unit, and is most commonly used for larger shipments.
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-8">
                  <h4 className="text-xl font-semibold text-gray-900 mb-6">You would use our FCL service when:</h4>
                  <ul className="space-y-4">
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-[#50a848] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-gray-700 leading-relaxed">Cost is your main concern.</p>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-[#50a848] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-gray-700 leading-relaxed">Time is not a particular factor.</p>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-200">
                  <div className="bg-gradient-to-r from-[#3c5ba3]/10 to-[#50a848]/10 rounded-xl p-6">
                    <h5 className="font-semibold text-gray-900 mb-2">Perfect for:</h5>
                    <p className="text-gray-600">Large volume shipments, cost-effective shipping, businesses with flexible timelines</p>
                  </div>
                </div>
              </div>
            </div>

            {/* LCL Service */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-[#50a848] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">LCL</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Our Less than Container Load service involves consolidating multiple products from various customers in one single container.
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-8">
                  <h4 className="text-xl font-semibold text-gray-900 mb-6">You would use our LCL service when:</h4>
                  <ul className="space-y-4">
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-[#50a848] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-gray-700 leading-relaxed">You want to deliver smaller volumes fast</p>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-[#50a848] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-gray-700 leading-relaxed">You need to keep your costs as low as possible</p>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-200">
                  <div className="bg-gradient-to-r from-[#50a848]/10 to-[#3c5ba3]/10 rounded-xl p-6">
                    <h5 className="font-semibold text-gray-900 mb-2">Perfect for:</h5>
                    <p className="text-gray-600">Smaller shipments, fast delivery needs, cost-conscious businesses</p>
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



