import nailArtBackground from "@assets/IMG_7342_1769494454960.jpeg";

export default function MeetDorothy() {
  return (
    <section className="py-16 px-6 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}>
      <div className="absolute left-0 top-0 w-1/3 h-full opacity-20 pointer-events-none">
        <img 
          src={nailArtBackground} 
          alt=""
          className="w-full h-full object-cover"
          style={{ transform: "scaleX(-1)" }}
        />
        <div 
          className="absolute inset-0"
          style={{ background: "linear-gradient(90deg, transparent 0%, #f0b8c8 100%)" }}
        />
      </div>
      <div className="absolute right-0 top-0 w-1/3 h-full opacity-20 pointer-events-none">
        <img 
          src={nailArtBackground} 
          alt=""
          className="w-full h-full object-cover"
        />
        <div 
          className="absolute inset-0"
          style={{ background: "linear-gradient(270deg, transparent 0%, #f0b8c8 100%)" }}
        />
      </div>
      
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <h2 className="italic text-4xl md:text-5xl mb-1 text-white"
            style={{ fontFamily: "'Georgia', 'Times New Roman', cursive", textShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
          Meet Your
        </h2>
        <h3 className="font-serif text-3xl md:text-4xl tracking-wide mb-4 text-white"
            style={{ textShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
          NAIL TECH
        </h3>
        <div 
          className="w-32 md:w-48 h-[2px] mx-auto mb-6"
          style={{
            background: "linear-gradient(90deg, transparent 0%, #a8a8a8 10%, #e8e8e8 25%, #ffffff 50%, #e8e8e8 75%, #a8a8a8 90%, transparent 100%)",
            boxShadow: "0 0 8px rgba(255,255,255,0.5)"
          }}
        />
        
        <p className="text-sm md:text-base leading-relaxed italic max-w-2xl mx-auto text-white/90 mb-4">
          Hi babe! I'm Dorothy Marchics, a licensed nail technician with 2 years of professional experience in the nail industry. I specialize in Gel-X, acrylic, hard gel, luxury pedicures, and detailed nail designs, delivering elevated services with precision and care.
        </p>
        <p className="text-sm md:text-base leading-relaxed italic max-w-2xl mx-auto text-white/90">
          My focus is on creating refined, long lasting sets while ensuring each client experiences comfort, confidence, and exceptional quality. Every appointment is approached with attention to detail and a commitment to luxury results.
        </p>
      </div>
    </section>
  );
}
