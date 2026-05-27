import React, { useState, useEffect } from "react";
// @ts-ignore - Vite handles image imports at runtime
import imgLogoNav from "../assets/11c8490849972ab430944aaec78275952ec2ee7b.png";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location, setLocation] = useLocation();
  const isHome = location === "/";
  const isShop = location === "/shop" || location.startsWith("/product/");
  const isRecipe = location === "/recipe";
  const isContact = location === "/contact";
  const navTextClass = (isActive: boolean) =>
    `hover:text-[#f7c59b] transition-colors ${isActive ? "text-[#f7c59b]" : ""}`;
  const mobileNavTextClass = (isActive: boolean) =>
    `text-left hover:text-[#f7c59b] hover:bg-white/5 px-8 py-3 transition-colors ${isActive ? "text-[#f7c59b] font-bold" : ""}`;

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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#4e2f1b]/95 backdrop-blur-sm shadow-md" : "bg-[#4e2f1b]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between w-full h-[97px]">
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer">
             <img src={imgLogoNav} alt="FoxBowl Logo" className="w-18 object-contain" />
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-white font-medium">
          <button onClick={() => handleNavClick('home')} className={navTextClass(isHome)}>Home</button>
          <button onClick={() => handleNavClick('about')} className={navTextClass(false)}>About</button>
          <button onClick={() => { setLocation('/shop'); setIsMobileMenuOpen(false); }} className={navTextClass(isShop)}>Shop</button>
          <button onClick={() => handleNavClick('products-section')} className={navTextClass(false)}>Menu</button>
          <button onClick={() => handleNavClick('recipe')} className={navTextClass(isRecipe)}>Recipe</button>
          <button onClick={() => handleNavClick('contact')} className={navTextClass(isContact)}>Contact</button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`md:hidden absolute top-[97px] left-0 w-full bg-[#4e2f1b]/95 backdrop-blur-md border-t border-white/10 flex flex-col font-medium text-white shadow-xl transition-all duration-300 origin-top overflow-hidden ${
          isMobileMenuOpen ? "max-h-[400px] py-4" : "max-h-0 py-0 border-transparent"
        }`}
      >
        <button className={mobileNavTextClass(isHome)} onClick={() => handleNavClick('home')}>Home</button>
        <button className={mobileNavTextClass(false)} onClick={() => handleNavClick('about')}>About</button>
        <button className={mobileNavTextClass(isShop)} onClick={() => { setLocation('/shop'); setIsMobileMenuOpen(false); }}>Shop</button>
        <button className={mobileNavTextClass(false)} onClick={() => handleNavClick('products-section')}>Menu</button>
        <button className={mobileNavTextClass(isRecipe)} onClick={() => handleNavClick('recipe')}>Recipe</button>
        <button className={mobileNavTextClass(isContact)} onClick={() => handleNavClick('contact')}>Contact</button>
      </div>
    </nav>
  );
}
