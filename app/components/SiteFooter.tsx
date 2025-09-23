import React from "react";
import Link from "next/link";

const SiteFooter: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-black/10 bg-[#3c5ba3] text-white relative z-20">
      <div className="mx-auto w-full max-w-6xl px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
        <div>
          <h3 className="font-semibold mb-3">Follow us</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" aria-label="Twitter" className="hover:underline">Twitter</a>
            </li>
            <li>
              <a href="#" aria-label="LinkedIn" className="hover:underline">LinkedIn</a>
            </li>
            <li>
              <a href="#" aria-label="Facebook" className="hover:underline">Facebook</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">General</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:underline">Home</Link></li>
            <li><a href="/about" className="hover:underline">About</a></li>
            <li><a href="/contact" className="hover:underline">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Forwarding Services</h3>
          <ul className="space-y-2">
            <li><a href="/services/ocean-freight" className="hover:underline">Ocean Freight</a></li>
            <li><a href="/services/air-freight" className="hover:underline">Air Freight</a></li>
            <li><a href="/services/customs-clearance" className="hover:underline">Customs Clearance</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Logistics Services</h3>
          <ul className="space-y-2">
            <li><a href="/services/warehousing" className="hover:underline">Warehousing</a></li>
            <li><a href="/services/transportation" className="hover:underline">Transportation</a></li>
            <li><a href="/services/project-logistics" className="hover:underline">Project Logistics</a></li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-white/80 py-6">
        © 2025 Damco. All rights reserved. Powered by Qwerty.
      </div>
      <img src="/footer-illustration.png" alt="" className="w-full block" />
    </footer>
  );
};

export default SiteFooter;


