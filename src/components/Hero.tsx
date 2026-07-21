import React from 'react';

interface HeroProps {
  onOpenGetStarted: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenGetStarted }) => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 border border-[#1A1A1A]/10 bg-[#F5F4F0] mb-8 mt-4 overflow-hidden rounded-sm shadow-sm">
      {/* Left Column: Typography & Intent */}
      <div className="p-8 sm:p-12 md:p-14 flex flex-col justify-center border-b md:border-b-0 md:border-r border-[#1A1A1A]/10">
        <span className="text-[10px] font-mono tracking-[0.25em] font-bold text-[#D14D28] uppercase mb-4">
          Monograph N°128 / Market Theory
        </span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif tracking-tight text-[#1A1A1A] leading-[0.95] mb-6 select-none">
          Look first. <br/>
          <span className="italic font-normal">Then leap.</span>
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-[#1A1A1A]/70 font-light max-w-sm mb-8">
          The best technical setups require meticulous research, then unflinching commitment. Engage with structured community ideation, interactive chart layouts, and institutional-grade telemetry.
        </p>
        <div>
          <button
            onClick={onOpenGetStarted}
            className="px-8 py-3.5 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#D14D28] transition-colors duration-300 rounded-sm cursor-pointer shadow-sm hover:shadow-md"
          >
            Join Community
          </button>
        </div>
      </div>

      {/* Right Column: Decorative Framed Image / Graph placeholder with Floating Badge */}
      <div className="relative bg-[#D9D7D2] p-8 sm:p-12 flex items-center justify-center min-h-[260px]">
        {/* Fine Frame */}
        <div className="w-full h-full border border-white/40 p-4 flex items-center justify-center">
          <div className="w-full h-full bg-[#BCB8B1] flex items-end p-6 grayscale relative group overflow-hidden transition-all duration-700 min-h-[200px]">
            {/* Cinematic background photo effect */}
            <div
              className="absolute inset-0 bg-cover bg-center opacity-70 group-hover:scale-105 transition-transform duration-10000"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDAWl7f0YsdKnZ8LzvuUMRzmPdrVgu54TmX2RSVpjXlgviLmoL_ZNt7Hkf-ZZuDE1ZY8yCLkAPxVk37pnSpTe-x90l5HO7RXd1lIlEvxi95S0bKcUl20EejUrpWxYxqq-IAn1Sy-XSP5EFIDHnf8KL5P7b829zswXWVNokFlj0ASOUNW7C_TCSCQUK9qlfecROCM1Z427DcGWTa1Uj1Ir0D9Zt_jIAPb7VupT095wIIsMoBuRCn8Zmyxzr6p7ffTalBf69Dz7EaJw')",
              }}
            />
            {/* Soft gradient to keep info legible */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            
            <div className="relative z-10 flex flex-col gap-1 text-white">
              <span className="text-[8px] uppercase tracking-widest font-mono font-bold opacity-80">Figure 4.12</span>
              <span className="text-lg font-serif italic leading-none">The Atrium of Capital</span>
            </div>
          </div>
        </div>

        {/* Floating Badge (Score or telemetry feedback indicator) */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-white flex flex-col items-center justify-center border-l border-b border-[#1A1A1A]/10 shadow-sm">
          <span className="text-2xl font-serif italic font-bold text-[#1A1A1A]">84</span>
          <span className="text-[7px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A]/50 mt-1">Trust Score</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
