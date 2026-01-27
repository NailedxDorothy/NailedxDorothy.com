import dorothyPhoto from "@assets/IMG_2612_1769495564000.jpeg";
import nailBg1 from "@assets/IMG_7345_1769496640813.jpeg";
import nailBg2 from "@assets/IMG_7343_1769496640813.jpeg";

interface HeroProps {
  onBookNow?: () => void;
}

export default function Hero({ onBookNow }: HeroProps) {
  return (
    <section className="relative min-h-[500px] md:min-h-[600px] overflow-hidden" style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-0 w-1/2 h-full opacity-20">
          <img 
            src={nailBg1} 
            alt=""
            className="w-full h-full object-cover"
            style={{ transform: "scaleX(-1)" }}
          />
        </div>
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20">
          <img 
            src={nailBg2} 
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div 
          className="absolute inset-0"
          style={{ background: "linear-gradient(90deg, rgba(248,200,216,0.6) 0%, rgba(240,184,200,0.3) 50%, rgba(248,200,216,0.6) 100%)" }}
        />
      </div>
      
      <div className="relative z-10 h-full flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center">
          <div className="flex-1 text-center md:text-left md:pr-8 mb-8 md:mb-0">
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
          
          <div className="flex-shrink-0 md:mr-8">
            <div 
              className="w-64 h-72 md:w-72 md:h-80 overflow-hidden shadow-2xl"
              style={{
                background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                padding: "8px",
                borderRadius: "140px 140px 0 0 / 100px 100px 0 0"
              }}
            >
              <img 
                src={dorothyPhoto} 
                alt="Dorothy Marchics"
                className="w-full object-cover"
                style={{ 
                  height: "130%",
                  objectPosition: "center top",
                  borderRadius: "136px 136px 0 0 / 96px 96px 0 0"
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
