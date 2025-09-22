"use client";

import React, { useEffect, useState } from "react";
import CardNav, { CardNavItem } from "./CardNav";

const SiteHeader: React.FC = () => {
  const items: CardNavItem[] = [
    {
      label: "About",
      bgColor: "#3c5ba3",
      textColor: "#fff",
      links: [
        { label: "Home", href: "/", ariaLabel: "Home" },
        { label: "About", href: "/about", ariaLabel: "About Company" },
        { label: "Contact", href: "/contact", ariaLabel: "Contact" },
      ],
    },
    {
      label: "Forwarding",
      bgColor: "#50a848",
      textColor: "#fff",
      links: [
        { label: "Ocean Freight", href: "/services/ocean-freight", ariaLabel: "Ocean Freight" },
        { label: "Air Freight", href: "/services/air-freight", ariaLabel: "Air Freight" },
        { label: "Customs Clearance", href: "/services/customs-clearance", ariaLabel: "Customs Clearance" },
      ],
    },
    {
      label: "Logistics",
      bgColor: "#0D0716",
      textColor: "#fff",
      links: [
        { label: "Warehousing", href: "/services/warehousing", ariaLabel: "Warehousing" },
        { label: "Transportation", href: "/services/transportation", ariaLabel: "Transportation" },
        { label: "Project Logistics", href: "/services/project-logistics", ariaLabel: "Project Logistics" },
      ],
    },
  ];

  const [glass, setGlass] = useState(false);

  useEffect(() => {
    const onScroll = () => setGlass(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <CardNav
        logo="/logo.png"
        logoAlt="Damco Logistics"
        items={items}
        baseColor="#ffffff"
        menuColor="#000"
        buttonBgColor="#3c5ba3"
        buttonTextColor="#fff"
        ease="power3.out"
        isSticky
        isGlass={glass}
      />
    </header>
  );
};

export default SiteHeader;


