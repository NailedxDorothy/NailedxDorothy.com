import dorothyPhoto from "@assets/IMG_2612_1769495564000.jpeg";
import nailBg1 from "@assets/IMG_7345_1769496206432.jpeg";
import nailBg2 from "@assets/IMG_7343_1769496206432.jpeg";
import nailBg3 from "@assets/IMG_7346_1769496206432.jpeg";
import nailBg4 from "@assets/IMG_7344_1769496206432.jpeg";

interface HeroProps {
  onBookNow?: () => void;
}

export default function Hero({ onBookNow }: HeroProps) {
  return (
    <section className="relative py-16 px-6 overflow-hidden" style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-0 w-1/2 h-1/2 opacity-15">
          <img 
            src={nailBg1} 
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute right-0 top-0 w-1/2 h-1/2 opacity-15">
          <img 
            src={nailBg2} 
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute left-0 bottom-0 w-1/2 h-1/2 opacity-15">
          <img 
            src={nailBg3} 
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute right-0 bottom-0 w-1/2 h-1/2 opacity-15">
          <img 
            src={nailBg4} 
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div 
          className="absolute inset-0"
          style={{ background: "radial-gradient(circle at center, rgba(248,200,216,0.7) 0%, rgba(240,184,200,0.4) 100%)" }}
        />
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 text-center md:text-left">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide mb-4 text-white"
                style={{ textShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>
              NailedxDorothy
            </h1>
            <p className="text-sm tracking-[0.2em] uppercase mb-6 text-white/90"
               style={{ textShadow: "0 1px 4px rgba(0,0,0,0.2)" }}>
              Nail Artist
            </p>
            <p className="font-serif text-2xl md:text-3xl tracking-wide text-white"
               style={{ textShadow: "0 1px 4px rgba(0,0,0,0.3)" }}>
              Miami, Florida
            </p>
          </div>
          
          <div className="flex-shrink-0">
            <div 
              className="w-48 h-64 md:w-56 md:h-72 overflow-hidden shadow-lg"
              style={{
                background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                padding: "6px"
              }}
            >
              <img 
                src={dorothyPhoto} 
                alt="Dorothy Marchics"
                className="w-full h-full object-cover"
                style={{ objectPosition: "center 20%" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
