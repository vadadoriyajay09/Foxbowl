import React from "react";
import { useLocation } from "wouter";
// @ts-ignore - Vite handles image imports at runtime
import imgLogoFooter from "../assets/11c8490849972ab430944aaec78275952ec2ee7b.png";

type FooterLink = { label: string; sectionId?: string };

function FooterColumn({
  title,
  links,
  onNavClick,
}: {
  title?: string;
  links: FooterLink[];
  onNavClick: (sectionId: string) => void;
}) {
  return (
    <div className="flex flex-col gap-5">
      {title && (
        <h4 className="font-['Golos_Text'] font-semibold text-[15px] text-white">
          {title}
        </h4>
      )}
      <div className="flex flex-col gap-4">
        {links.map((link) =>
          link.sectionId != null ? (
            <button
              key={link.label}
              type="button"
              onClick={() => onNavClick(link.sectionId!)}
              className="font-['Golos_Text'] font-normal text-[16px] text-[#f1d9c3] hover:text-[#f7c59b] transition-colors text-left"
            >
              {link.label}
            </button>
          ) : (
            <span
              key={link.label}
              className="font-['Golos_Text'] font-normal text-[16px] text-[#f1d9c3]/70"
            >
              {link.label}
            </span>
          )
        )}
      </div>
    </div>
  );
}

export function Footer() {
  const [location, setLocation] = useLocation();

  const handleNavClick = (sectionId: string) => {
    if (sectionId.startsWith("http://") || sectionId.startsWith("https://")) {
      window.location.assign(sectionId);
      return;
    }
    if (sectionId === "contact") {
      setLocation("/contact");
      return;
    }
    if (sectionId === "recipe") {
      setLocation("/recipe");
      return;
    }
    if (sectionId === "home") {
      if (location !== "/") {
        setLocation("/");
        setTimeout(() => document.documentElement.scrollTo({ top: 0, behavior: "smooth" }), 100);
      } else {
        document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const scrollToSection = () => {
      const el = document.querySelector(`[data-section="${sectionId}"]`);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    };
    if (location !== "/") {
      setLocation("/");
      setTimeout(scrollToSection, 100);
    } else {
      scrollToSection();
    }
  };

  return (
    <footer className="bg-[#4e2f1b] pt-24 pb-16 px-6 md:px-12 lg:px-24" data-section="contact">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* Logo Column */}
        <div className="flex flex-col gap-10 shrink-0">
          <div className="w-24 h-24 relative">
             <img 
                src={imgLogoFooter} 
                alt="FoxBowl Footer Logo" 
                className="w-full h-full object-contain"
             />
          </div>
          <div className="font-['Golos_Text'] text-[#f1d9c3] text-[16px] leading-tight">
            <p className="mb-1">© 2026 FoxBowl, Inc.</p>
            <p>All rights reserved.</p>
          </div>
        </div>

        {/* Links Group */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
           <FooterColumn
             title="Quick Links"
             onNavClick={handleNavClick}
             links={[
               { label: "Home", sectionId: "home" },
               { label: "About", sectionId: "about" },
               { label: "Menu", sectionId: "products-section" },
               { label: "Contact", sectionId: "contact" },
             ]}
           />
           <FooterColumn
             title="Explore More"
             onNavClick={handleNavClick}
             links={[
               { label: "Catering", sectionId: "catering" },
               { label: "Events", sectionId: "catering" },
               { label: "Recipes", sectionId: "recipe" },
             ]}
           />
           <FooterColumn
             title="Stay Connected"
             onNavClick={handleNavClick}
             links={[
               { label: "Facebook", sectionId: "https://www.facebook.com/Foxbowlfood" },
               { label: "Instagram", sectionId : "https://www.instagram.com/foxbowlfood?igsh=MTZ5eHdrOGtkcWZieg==" },
               { label: "youtube" , sectionId:"https://youtube.com/@foxbowlfood?si=VbrN-d_-_8Oq9b_h" },
             ]}
           />
        </div>

      </div>
    </footer>
  );
}
