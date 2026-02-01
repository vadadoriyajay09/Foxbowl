import imgImage4 from "figma:asset/bdd791807c4b389b7d69339c8ca524badda133c2.png";
import imgImage3 from "figma:asset/235fe0f4d33a99a1c3b19578f44a09d4ea9a4ba2.png";
import imgImage2 from "figma:asset/6acdc89d2137c44691c3c9a1072bc89aba1bfc97.png";

function FavoriteCard({ 
  img, 
  title, 
  desc, 
  btnText, 
  btnLink 
}: { 
  img: string; 
  title: string; 
  desc: string; 
  btnText: string; 
  btnLink?: string 
}) {
  return (
    <div className="flex flex-col items-center text-center p-4 border border-transparent hover:border-black transition-colors duration-300 rounded-lg">
      <div className="h-[132px] w-[132px] mb-8 relative flex items-center justify-center">
        <img src={img} alt={title} className="w-full h-full object-contain" />
      </div>
      <h3 className="font-['Golos_Text'] font-semibold text-[#f0decd] text-2xl mb-4">
        {title}
      </h3>
      <p className="font-['Golos_Text'] text-[#e8ccb7] text-[15px] leading-relaxed mb-8 max-w-xs">
        {desc}
      </p>
      <button className="bg-[#945634] border border-[#e2c8b3] text-[#e2c8b3] font-semibold text-base px-8 py-3 rounded-full hover:bg-[#e2c8b3] hover:text-[#945634] transition-colors">
        {btnText}
      </button>
    </div>
  );
}

export function Favorites() {
  return (
    <section className="bg-[#945634] py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="text-center mb-20">
          <p className="font-['Lexend'] text-[#fcf5e8] text-5xl md:text-[82px] font-semibold mb-4">
            Customer Favorites
          </p>
          <p className="font-['Golos_Text'] text-[#f1d9c3] text-lg md:text-[17px]">
            Explore Our Selections
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <FavoriteCard
            img={imgImage2}
            title="Illuminating Ambiance"
            desc="Step into the warm glow of FoxBowl, where our carefully curated lighting and elegant decor create a cozy and inviting atmosphere."
            btnText="Book a Table"
          />
          <FavoriteCard
            img={imgImage3}
            title="Flavors of the Season"
            desc="Discover the vibrant flavors of the season at FoxBowl, where our team of passionate chefs expertly combines the finest ingredients."
            btnText="Indulge Now"
          />
          <FavoriteCard
            img={imgImage4}
            title="Healthy Options"
            desc="At FoxBowl, we believe that eating well shouldn't mean sacrificing taste. That's why we offer a variety of nutritious menu items."
            btnText="Try It Today"
          />
        </div>
      </div>
    </section>
  );
}
