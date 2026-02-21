import { Route, Switch } from "wouter";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Products } from "./components/Products";
import { Seasonal } from "./components/Seasonal";
import { Favorites } from "./components/Favorites";
import { Catering } from "./components/Catering";
import { Dining } from "./components/Dining";
import { Footer } from "./components/Footer";
import { ProductDetails } from "./components/ProductDetails";
import { Contact } from "./components/Contact";
import { Recipe } from "./components/Recipe";

function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Seasonal />
      {/* <Favorites /> */}
      <Catering />
      {/* <Dining /> */}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen w-full bg-white font-['Golos_Text'] text-[#4e2f1b] overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;500;600&family=Lexend:wght@600&display=swap');
      `}</style>
      
      <Switch>
        <Route path="/" component={LandingPage} />
        <Route path="/contact" component={Contact} />
        <Route path="/recipe" component={Recipe} />
        <Route path="/product/:id" component={ProductDetails} />
        {/* Fallback */}
        <Route component={LandingPage} />
      </Switch>
    </div>
  );
}
