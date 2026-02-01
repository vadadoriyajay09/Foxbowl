import imgContainer8 from "figma:asset/8f189f1d3fd69b306ee76531e38b71ea429cc272.png";


export function Seasonal() {
  return (
    <section className="bg-[#fbf2e7] py-20 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-12">
        {/* Image Side */}
        <div className="flex-1 w-full">
           <div className="relative rounded-2xl overflow-hidden transform hover:scale-[1.02] transition-transform duration-500">
             <img 
               src={imgContainer8} 
               alt="Seasonal Specialties" 
               className="w-full h-auto object-cover"
             />
           </div>
        </div>

        {/* Content Side */}
        <div className="flex-1 text-center lg:text-left">
          <h2 className="font-['Lexend'] text-[#664d3a] text-4xl md:text-5xl lg:text-[44px] font-semibold mb-6 leading-tight">
            Seasonal Specialties at FoxBowl
          </h2>
          <p className="font-['Golos_Text'] text-[#a19384] text-lg md:text-[21px] font-medium leading-relaxed mb-10">
            From our signature makhana-based bowls to our selection of seasonal specialties, 
            we take pride in crafting each dish with the utmost care and attention to detail. 
            Our team of skilled chefs constantly innovates to bring you the best of what nature has to offer.
          </p>
          <button className="bg-[#eb6b1d] hover:bg-[#d55a15] text-[#ffe4ce] font-semibold text-xl px-10 py-4 rounded-full transition-colors shadow-lg">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
