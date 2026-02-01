import imgLogoFooter from "figma:asset/88e70dffd1185c6204f153c06c5c609ce26d9ffa.png";

function FooterColumn({ title, links }: { title?: string; links: string[] }) {
  return (
    <div className="flex flex-col gap-5">
      {title && (
        <h4 className="font-['Golos_Text'] font-semibold text-[15px] text-[#837a76]">
          {title}
        </h4>
      )}
      <div className="flex flex-col gap-4">
        {links.map((link) => (
          <a
            key={link}
            href="#"
            className="font-['Golos_Text'] font-normal text-[16px] text-[#837a76] hover:text-[#4e2f1b] transition-colors"
          >
            {link}
          </a>
        ))}
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#fef2e1] pt-24 pb-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
        
        {/* Logo Column */}
        <div className="flex flex-col gap-10 shrink-0">
          <div className="w-24 h-24 relative">
             <img 
                src={imgLogoFooter} 
                alt="FoxBowl Footer Logo" 
                className="w-full h-full object-contain"
             />
          </div>
          <div className="font-['Golos_Text'] text-[#837a76] text-[16px] leading-tight">
            <p className="mb-1">© 2026 FoxBowl, Inc.</p>
            <p>All rights reserved.</p>
          </div>
        </div>

        {/* Links Group */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
           <FooterColumn 
             title="Quick Links"
             links={["Home", "About", "Menu", "Contact"]}
           />
           <FooterColumn 
             title="Explore More"
             links={["Catering", "Events", "Recipes", "Blog"]}
           />
           <FooterColumn 
             title="Stay Connected"
             links={["Facebook", "Instagram", "Twitter", "LinkedIn"]}
           />
        </div>

      </div>
    </footer>
  );
}
