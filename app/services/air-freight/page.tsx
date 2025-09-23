"use client";

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollFloat from '../../components/ScrollFloat';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AirFreightPage() {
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
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-sm" style={{ backgroundImage: "url('/air-freight.png')" }} />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />
        
        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl h-full flex flex-col items-center justify-center text-center px-6">
          <div className="max-w-4xl">
            <ScrollFloat 
              containerClassName="!my-4" 
              textClassName="text-white drop-shadow-lg"
            >
              Air Freight
            </ScrollFloat>
            <h2 className="text-2xl md:text-4xl font-bold text-white/90 mt-8 mb-8">
              Get your products moving, fast!
            </h2>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-12">
              Air Freight ensures time-critical supply chains keep moving. Combined with other transportation modes, we&apos;re able to design and operate highly optimized operations, balancing speed and cost.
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
              Choose the air freight solution that best fits your shipping needs
            </p>
          </div>

          <div ref={servicesRef} className="grid lg:grid-cols-3 gap-8">
            {/* Direct and Express Freight */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-[#3c5ba3] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Direct and Express Freight</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Using Air Freight services, you&apos;re able to keep inventory costs to a minimum, while ensuring quick replenishment if your stock starts depleting.
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-8">
                  <div className="bg-gradient-to-r from-[#3c5ba3]/10 to-[#50a848]/10 rounded-xl p-6">
                    <h5 className="font-semibold text-gray-900 mb-2">Key Benefits:</h5>
                    <ul className="space-y-2 text-gray-600 text-sm">
                      <li>• Minimum inventory costs</li>
                      <li>• Quick stock replenishment</li>
                      <li>• Fast and efficient service</li>
                      <li>• Trusted global partners</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Combined Sea / Air Service */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-[#50a848] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Combined Sea / Air Service</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Our ability to orchestrate and operate complex supply chains gives clients the best balance of time versus costs.
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-8">
                  <div className="bg-gradient-to-r from-[#50a848]/10 to-[#3c5ba3]/10 rounded-xl p-6">
                    <h5 className="font-semibold text-gray-900 mb-2">Perfect for:</h5>
                    <ul className="space-y-2 text-gray-600 text-sm">
                      <li>• Complex supply chains</li>
                      <li>• Time vs cost optimization</li>
                      <li>• Multi-modal transportation</li>
                      <li>• Strategic logistics planning</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Door to Door */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-[#3c5ba3] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Door to Door</h3>
                  <p className="text-gray-600 leading-relaxed">
                    We partner with carriers around the globe to offer our clients a complete tool-set of services. We&apos;re able to handle door to port and port to door services using trusted inland transportation providers.
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-8">
                  <div className="bg-gradient-to-r from-[#3c5ba3]/10 to-[#50a848]/10 rounded-xl p-6">
                    <h5 className="font-semibold text-gray-900 mb-2">Complete Service:</h5>
                    <ul className="space-y-2 text-gray-600 text-sm">
                      <li>• Door to port delivery</li>
                      <li>• Port to door service</li>
                      <li>• Global carrier partnerships</li>
                      <li>• Trusted inland providers</li>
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



