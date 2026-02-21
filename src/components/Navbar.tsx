import React, { useState, useEffect } from "react";
// @ts-ignore - Vite handles image imports at runtime
import imgLogoNav from "../assets/11c8490849972ab430944aaec78275952ec2ee7b.png";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    if (sectionId === "contact") {
      setLocation("/contact");
      return;
    }
    if (sectionId === "recipe") {
      setLocation("/recipe");
      return;
    }
    if (sectionId === "home" || sectionId === "#") {
      if (location !== "/") setLocation("/");
      setTimeout(() => document.documentElement.scrollTo({ top: 0, behavior: "smooth" }), location !== "/" ? 100 : 0);
      return;
    }
    const scrollToSection = () => {
      const element = document.querySelector(`[data-section="${sectionId}"]`);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    };
    if (location !== "/") {
      setLocation("/");
      setTimeout(scrollToSection, 100);
    } else {
      scrollToSection();
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-[97px] flex items-center transition-all duration-300 ${
        isScrolled ? "bg-[#4e2f1b]/95 backdrop-blur-sm shadow-md" : "bg-[#4e2f1b]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between w-full">
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer">
             <img src={imgLogoNav} alt="FoxBowl Logo" className="w-18 object-contain" />
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-white">
          <button onClick={() => handleNavClick('home')} className="hover:text-[#f7c59b] transition-colors">Home</button>
          <button onClick={() => handleNavClick('about')} className="hover:text-[#f7c59b] transition-colors">About</button>
          <button onClick={() => handleNavClick('products-section')} className="hover:text-[#f7c59b] transition-colors">Menu</button>
          <button onClick={() => handleNavClick('recipe')} className="hover:text-[#f7c59b] transition-colors">Recipe</button>
          <button onClick={() => handleNavClick('contact')} className="hover:text-[#f7c59b] transition-colors">Contact</button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#4e2f1b] border-t border-white/10 px-6 py-6 flex flex-col gap-4 text-white">
          <button className="text-left hover:text-[#f7c59b]" onClick={() => handleNavClick('home')}>Home</button>
          <button className="text-left hover:text-[#f7c59b]" onClick={() => handleNavClick('about')}>About</button>
          <button className="text-left hover:text-[#f7c59b]" onClick={() => handleNavClick('products-section')}>Menu</button>
          <button className="text-left hover:text-[#f7c59b]" onClick={() => handleNavClick('recipe')}>Recipe</button>
          <button className="text-left hover:text-[#f7c59b]" onClick={() => handleNavClick('contact')}>Contact</button>
        </div>
      )}
    </nav>
  );
}
