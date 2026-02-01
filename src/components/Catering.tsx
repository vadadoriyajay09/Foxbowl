import imgSection6 from "figma:asset/fadc5dc4013956e6b6132731abde4830514f0fc1.png";

export function Catering() {
  return (
    <section className="relative w-full h-[600px] md:h-[700px] overflow-hidden">
      <img 
        src={imgSection6} 
        alt="Catering Background" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Overlay to ensure text legibility if needed, though design relies on placement */}
      {/* We mimic the placement using flex/grid and container */}
      
      <div className="absolute inset-0 flex items-center justify-start md:justify-center px-6 md:px-12">
        <div className="max-w-[1440px] w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="md:col-start-1 md:pl-16 pt-20 md:pt-0">
               <div className="bg-white/0 md:max-w-lg">
                 <h2 className="font-['Lexend'] text-[#4d2b1c] text-4xl md:text-[61px] font-semibold leading-tight mb-6 drop-shadow-sm">
                   Catering and Events
                 </h2>
                 <p className="font-['Golos_Text'] text-[#685039] text-lg md:text-[19px] font-medium leading-relaxed mb-8 drop-shadow-sm">
                   Whether you're planning a corporate event, a family gathering, or a special celebration, 
                   FoxBowl's catering services can provide the perfect culinary solution.
                 </p>
                 <button className="bg-[#dd6b26] hover:bg-[#c2581d] text-[#faddc7] font-semibold text-xl px-12 py-4 rounded-full transition-colors shadow-lg">
                   Contact Us
                 </button>
               </div>
            </div>
        </div>
      </div>
    </section>
  );
}
