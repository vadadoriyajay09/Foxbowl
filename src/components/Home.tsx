import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { About } from "./About";
import { Seasonal } from "./Seasonal";
import { Favorites } from "./Favorites";
import { Products } from "./Products";
import { Catering } from "./Catering";
import { Dining } from "./Dining";
import { Footer } from "./Footer";

export function Home() {
  return (
    <div className="min-h-screen w-full bg-white font-['Golos_Text'] text-[#4e2f1b] overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;500;600&family=Lexend:wght@600&display=swap');
      `}</style>
      <Navbar />
      <Hero />
      <About />
      <Seasonal />
      <Products />
      <Favorites />
      <Catering />
      <Dining />
      <Footer />
    </div>
  );
}

