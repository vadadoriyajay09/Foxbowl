import imgSection7 from "figma:asset/12be3a828e728947aead52c9bea2b11d28d965d1.png";
import imgAboutBg from "figma:asset/427bb364a0bdc3d539b25fc2765cd3b17918564a.png";

export function Dining() {
  return (
    <section className="relative w-full h-[600px] md:h-[868px] overflow-hidden flex items-center">
      {/* Main Background Image */}
      <img 
        src={imgSection7} 
        alt="Dining Background" 
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Overlay Texture Image - with opacity as per figma */}
      <div className="absolute inset-0 z-10 opacity-40 pointer-events-none">
         <img 
            src={imgAboutBg} 
            alt="Texture Overlay" 
            className="w-full h-full object-cover"
         />
      </div>

      <div className="relative z-20 max-w-[1440px] mx-auto px-6 md:px-12 w-full">
         <div className="max-w-xl">
            <h2 className="font-['Lexend'] text-[#fdf6ec] text-5xl md:text-[69px] font-semibold mb-8 drop-shadow-md">
              Dine with Us
            </h2>
            <p className="font-['Golos_Text'] text-[#f8dcbf] text-lg md:text-[20px] font-medium leading-loose mb-10 drop-shadow-md">
              Join us at FoxBowl for a truly memorable dining experience, 
              where the flavors of the season and the warmth of our ambiance 
              come together to create a culinary haven.
            </p>
            <button className="bg-[#fef0db] hover:bg-white text-[#776958] font-semibold text-lg px-12 py-4 rounded-full transition-colors shadow-lg">
              Reserve
            </button>
         </div>
      </div>
    </section>
  );
}
