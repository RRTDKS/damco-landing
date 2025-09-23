"use client";

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlassSurface from '../components/GlassSurface';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  company: 'damco' | 'maersk';
}

const timelineEvents: TimelineEvent[] = [
  {
    year: '1904',
    title: 'A.P. Møller Shipping Company Founded',
    description: 'A.P. Møller and his father P. Maersk Møller start a shipping company in Svendberg, Denmark.',
    company: 'maersk'
  },
  {
    year: '1905',
    title: 'C.W.H. van Dam & Co Founded',
    description: 'C.W.H. van Dam founds the freight forwarding company C.W.H. van Dam & Co in Rotterdam, The Netherlands.',
    company: 'damco'
  },
  {
    year: '1918',
    title: 'Rijnvaart Maatschappij Damco Emerges',
    description: 'The Rijnvaart Maatschappij Damco emerges out of C.W.H. van Dam & Co.',
    company: 'damco'
  },
  {
    year: '1977',
    title: 'Mercantile Services Established',
    description: 'The Maersk Group establishes consolidation services in the Far East under the name Mercantile.',
    company: 'maersk'
  },
  {
    year: '1988',
    title: 'Damco Maritime Created',
    description: 'Damco becomes part of the Royal Nedlloyd Group and is renamed Damco Maritime.',
    company: 'damco'
  },
  {
    year: '1996',
    title: 'P&O Nedlloyd Merger',
    description: 'Nedlloyd merges with the British P&O Containers Ltd. into P&O Nedlloyd; Damco Maritime is rebranded to Damco Sea & Air four years later.',
    company: 'damco'
  },
  {
    year: '1999',
    title: 'Sealand Acquisition',
    description: 'The Maersk Group acquires parts of the US shipping line Sealand, including Sealand Logistics.',
    company: 'maersk'
  },
  {
    year: '2000',
    title: 'Maersk Logistics Formed',
    description: 'Mercantile and Sealand Logistics merge under a new name: Maersk Logistics.',
    company: 'maersk'
  },
  {
    year: '2005',
    title: 'P&O Nedlloyd Acquisition',
    description: 'P&O Nedlloyd is acquired by the Maersk Group, including Damco Sea & Air.',
    company: 'maersk'
  },
  {
    year: '2009',
    title: 'Damco Brand Launched',
    description: 'Damco Sea & Air and Maersk Logistics merge under the current brand name Damco, HQ in Copenhagen.',
    company: 'damco'
  },
  {
    year: '2010',
    title: 'US Distribution Service Transfer',
    description: 'Maersk Distribution Service Inc in the USA is transferred into Damco and renamed Damco Distribution Service Inc.',
    company: 'damco'
  },
  {
    year: '2011',
    title: 'NTS Acquisition',
    description: 'Damco acquires the Chinese air freight forwarder New Times International Transport Service (NTS).',
    company: 'damco'
  },
  {
    year: '2012',
    title: 'PacNet Acquisition',
    description: 'Damco acquires the Australian forwarder Pacific Network Global Logistics (PacNet).',
    company: 'damco'
  },
  {
    year: '2013',
    title: 'Headquarters Relocation',
    description: 'The Damco headquarters relocate from Copenhagen to its current location in The Hague, The Netherlands.',
    company: 'damco'
  }
];

export default function AboutPage() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Timeline animations
    const timelineElements = timelineRef.current?.querySelectorAll('.timeline-item');
    if (timelineElements) {
      gsap.fromTo(timelineElements, 
        { 
          opacity: 0, 
          y: 80,
          scale: 0.8,
          rotationX: 45
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationX: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 85%",
            end: "bottom 15%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }

    // Title animation
    const title = document.querySelector('.timeline-title');
    if (title) {
      gsap.fromTo(title, 
        { 
          opacity: 0, 
          y: 50,
          scale: 0.9
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: title,
            start: "top 90%",
            end: "bottom 10%",
          }
        }
      );
    }

    // Summary animation
    const summary = document.querySelector('.timeline-summary');
    if (summary) {
      gsap.fromTo(summary, 
        { 
          opacity: 0, 
          y: 60,
          scale: 0.9
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: summary,
            start: "top 85%",
            end: "bottom 15%",
          }
        }
      );
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 relative">
      {/* Full Website Background Logos */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {/* Damco Logo - Left Side Background */}
        <div className="absolute left-0 top-1/2 w-1/2 h-[200%] transform -translate-y-1/2">
          <img 
            src="/logo.png" 
            alt="Damco Logo" 
            className="w-full h-full object-contain filter grayscale opacity-15 md:opacity-25 hidden sm:block transform rotate-90"
          />
        </div>
        
        {/* Maersk Logo - Right Side Background */}
        <div className="absolute right-0 top-1/2 w-1/2 h-[200%] transform -translate-y-1/2">
          <img 
            src="/logos/7.png" 
            alt="Maersk Logo" 
            className="w-full h-full object-contain filter grayscale opacity-15 md:opacity-25 hidden sm:block transform rotate-90"
          />
        </div>
      </div>

      {/* Timeline Section */}
      <section className="pt-32 pb-24 px-6 relative z-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16 timeline-title">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Our Journey Through Time
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Over a century of innovation, growth, and partnership in global logistics. 
              From humble beginnings to becoming a global leader in freight forwarding and supply chain solutions.
            </p>
          </div>

          <div ref={timelineRef} className="relative">

            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#3c5ba3] to-[#50a848] rounded-full z-10"></div>

            {timelineEvents.map((event, index) => (
              <div 
                key={index}
                className={`timeline-item relative flex flex-col sm:flex-row items-center mb-16 ${
                  index % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className={`absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full border-4 border-white shadow-lg z-20 ${
                  event.company === 'damco' ? 'bg-[#50a848]' : 'bg-[#3c5ba3]'
                }`}></div>

                {/* Content Card */}
                <div className={`w-full sm:w-5/12 relative z-10 ${index % 2 === 0 ? 'sm:pr-12 pr-4 text-right' : 'sm:pl-12 pl-4 text-left'}`}>
                  <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                    <div className={index % 2 === 0 ? 'text-right' : 'text-left'}>
                      <div className={`inline-block px-4 py-2 rounded-full text-sm font-bold mb-4 ${
                        event.company === 'damco' 
                          ? 'bg-[#50a848] text-white' 
                          : 'bg-[#3c5ba3] text-white'
                      }`}>
                        {event.year}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-4 leading-tight">{event.title}</h3>
                      <p className="text-gray-700 leading-relaxed">{event.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Timeline Summary */}
          <div className="mt-20 text-center timeline-summary">
            <div className="bg-white rounded-2xl shadow-lg p-12 max-w-4xl mx-auto border border-gray-100">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                A Legacy of Excellence
              </h2>
              <p className="text-xl text-gray-700 leading-relaxed">
                From the founding of C.W.H. van Dam & Co in 1905 to today's global Damco network, 
                we have continuously evolved to meet the changing needs of international trade. 
                Our journey reflects a commitment to innovation, reliability, and customer success 
                that spans over a century of logistics expertise.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}



