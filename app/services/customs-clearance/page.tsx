"use client";

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollFloat from '../../components/ScrollFloat';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CustomsClearancePage() {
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
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-sm" style={{ backgroundImage: "url('/customs.webp')" }} />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />
        
        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl h-full flex flex-col items-center justify-center text-center px-6">
          <div className="max-w-4xl">
            <ScrollFloat 
              containerClassName="!my-4" 
              textClassName="text-white drop-shadow-lg"
            >
              Customs Clearance
            </ScrollFloat>
            <h2 className="text-2xl md:text-4xl font-bold text-white/90 mt-8 mb-8">
              When your product reaches its destination.
            </h2>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-12">
              We make sure that once your cargo arrives at destination, it gets out of transit zones as quickly as possible!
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
              Streamline your customs clearance process with our expert services
            </p>
          </div>

          <div ref={servicesRef} className="grid lg:grid-cols-2 gap-12">
            {/* International Service */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-[#3c5ba3] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">International Service</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Our global network ensures that whenever official authorities need to be dealt with, we contract with local partners to ensure your shipments move forward as fast as possible while keeping costs to a minimum.
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-8">
                  <div className="bg-gradient-to-r from-[#3c5ba3]/10 to-[#50a848]/10 rounded-xl p-6">
                    <h5 className="font-semibold text-gray-900 mb-2">Key Benefits:</h5>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Global network of local partners</li>
                      <li>• Fast customs processing</li>
                      <li>• Cost-effective solutions</li>
                      <li>• Expert handling of official authorities</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Bonded Warehousing */}
            <div className="service-card">
              <div className="bg-white rounded-2xl shadow-xl p-8 h-full border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-[#50a848] rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">Bonded Warehousing</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    We can arrange for bonded warehousing in transit zones, adding another link to your supply chain, ensuring flexibility and convenience for your cargo&apos;s movements.
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-8">
                  <div className="bg-gradient-to-r from-[#50a848]/10 to-[#3c5ba3]/10 rounded-xl p-6">
                    <h5 className="font-semibold text-gray-900 mb-2">Complete Service:</h5>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Transit zone warehousing</li>
                      <li>• Supply chain flexibility</li>
                      <li>• Convenient cargo handling</li>
                      <li>• Secure bonded facilities</li>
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