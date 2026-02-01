import imgLogoNav from "figma:asset/11c8490849972ab430944aaec78275952ec2ee7b.png";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#4e2f1b]/95 backdrop-blur-sm shadow-md py-2" : "bg-[#4e2f1b] py-4"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
           <img src={imgLogoNav} alt="FoxBowl Logo" className="w-24 object-contain" />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-white">
          <a href="#" className="hover:text-[#f7c59b] transition-colors">Home</a>
          <a href="#" className="hover:text-[#f7c59b] transition-colors">About</a>
          <a href="#" className="hover:text-[#f7c59b] transition-colors">Menu</a>
          <a href="#" className="hover:text-[#f7c59b] transition-colors">Contact</a>
          <button className="bg-[#fbf2e5] text-[#4e2f1b] font-semibold px-6 py-2 rounded-[10px] hover:bg-white transition-colors">
            Order
          </button>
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
          <a href="#" className="hover:text-[#f7c59b]" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
          <a href="#" className="hover:text-[#f7c59b]" onClick={() => setIsMobileMenuOpen(false)}>About</a>
          <a href="#" className="hover:text-[#f7c59b]" onClick={() => setIsMobileMenuOpen(false)}>Menu</a>
          <a href="#" className="hover:text-[#f7c59b]" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
          <button className="bg-[#fbf2e5] text-[#4e2f1b] font-semibold px-6 py-2 rounded-[10px] w-full">
            Order
          </button>
        </div>
      )}
    </nav>
  );
}
