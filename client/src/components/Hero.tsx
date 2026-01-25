import dorothyHeroPhoto from "@assets/IMG_1808_1767604676453.jpeg";
import dorothyProfile from "@assets/IMG_1807_1767600860811.jpeg";

interface HeroProps {
  onBookNow?: () => void;
}

export default function Hero({ onBookNow }: HeroProps) {
  return (
    <section className="relative py-16 px-6" style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 text-center md:text-left">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide mb-4 text-white"
                style={{ textShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
              NailedxDorothy
            </h1>
            <p className="text-sm tracking-[0.2em] uppercase mb-6 text-white/80">
              Nail Artist
            </p>
            <p className="font-serif text-2xl md:text-3xl tracking-wide text-white"
               style={{ textShadow: "0 1px 4px rgba(0,0,0,0.2)" }}>
              Miami, Florida
            </p>
          </div>
          
          <div className="flex-shrink-0 flex items-center">
            <div 
              className="w-32 h-44 md:w-36 md:h-48 overflow-hidden transform -rotate-6 shadow-lg"
              style={{
                background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                padding: "6px",
                marginRight: "-8px"
              }}
            >
              <img 
                src={dorothyProfile} 
                alt="Dorothy Marchics"
                className="w-full h-full object-cover"
                style={{ objectPosition: "center 20%" }}
              />
            </div>
            <div 
              className="w-32 h-44 md:w-36 md:h-48 overflow-hidden transform rotate-6 shadow-lg"
              style={{
                background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                padding: "6px",
                marginLeft: "-8px"
              }}
            >
              <img 
                src={dorothyHeroPhoto} 
                alt="Dorothy at work"
                className="w-full h-full object-cover"
                style={{ objectPosition: "center 15%" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
