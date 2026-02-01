import imgSection1 from "figma:asset/267dbfa9f78e84cd091f8e10c452ab28f66f52cc.png";

export function Hero() {
  return (
    <section className="relative w-full h-[750px] md:h-[800px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={imgSection1}
          alt="FoxBowl Hero"
          className="w-full h-full object-cover object-center"
        />
        {/* Overlay for better text readability if needed, though design doesn't explicitly show one, it helps */}
        <div className="absolute inset-0 bg-black/5 pointer-events-none" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 pt-20">
        <h2 className="font-['Lexend'] text-[#dc8958] text-2xl md:text-4xl font-semibold mb-4">
          Welcome to FoxBowl
        </h2>
        
        <h1 className="font-['Lexend'] text-[#462d1d] text-5xl md:text-7xl lg:text-[96px] font-semibold leading-tight mb-8">
          Delicious Meals Await
        </h1>
        
        <p className="font-['Golos_Text'] text-[#8c8379] text-lg md:text-xl font-medium max-w-xl mx-auto mb-10 leading-relaxed">
          Discover the finest selection of healthy and flavorful food options at FoxBowl, 
          where we combine the best ingredients to create a culinary experience that will delight your senses
        </p>

        <button className="bg-[#df6f29] hover:bg-[#c65e1e] text-[#f7c59b] font-semibold text-lg px-8 py-4 rounded-full transition-all transform hover:scale-105 shadow-lg">
          Explore Our Menu
        </button>
      </div>
    </section>
  );
}
