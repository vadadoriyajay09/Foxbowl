import imgRectangle1 from "figma:asset/ab9aedc97fefdb693047f9096ed349d6d75d008d.png";
import imgImage1 from "figma:asset/c76c0f34c6cef4e0738b117668eecc87c5054001.png";

export function About() {
  return (
    <section className="relative bg-[#4e321e] py-24 md:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: `url(${imgRectangle1})`, backgroundSize: '980px auto', backgroundRepeat: 'repeat' }}
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 relative z-10 flex flex-col md:flex-row items-center gap-16 md:gap-24">
        {/* Text Content - Order 2 on mobile, Order 1 on desktop */}
        <div className="flex-1 text-center md:text-left order-2 md:order-1">
          <h2 className="font-['Lexend'] text-[#fffdf5] text-4xl md:text-6xl font-semibold mb-8">
            About FoxBowl
          </h2>
          <p className="font-['Golos_Text'] text-[#c1aa8f] text-lg md:text-[18px] font-medium leading-loose mb-10">
            FoxBowl is a premium food and drink company that prides itself on using only the freshest, 
            high-quality ingredients to create a wide variety of delectable dishes and beverages. 
            Our mission is to provide our customers with a truly exceptional dining experience that 
            nourishes both the body and the soul.
          </p>
          <button className="bg-[#fff6e2] hover:bg-white text-[#817360] font-semibold text-lg px-10 py-4 rounded-full transition-colors shadow-lg">
            Order Now
          </button>
        </div>

        {/* Image - Order 1 on mobile, Order 2 on desktop */}
        <div className="flex-1 order-1 md:order-2">
          <img 
            src={imgImage1} 
            alt="About FoxBowl Bowl" 
            className="w-full max-w-[500px] mx-auto object-contain transform hover:rotate-6 transition-transform duration-700 ease-in-out" 
          />
        </div>
      </div>
    </section>
  );
}
