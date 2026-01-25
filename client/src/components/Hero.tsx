import dorothyHeroPhoto from "@assets/IMG_1808_1767604676453.jpeg";
import dorothyProfile from "@assets/IMG_1807_1767600860811.jpeg";

interface HeroProps {
  onBookNow?: () => void;
}

export default function Hero({ onBookNow }: HeroProps) {
  return (
    <section className="relative py-16 px-6" style={{ background: "#fdf8f9" }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 text-center md:text-left">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide mb-4"
                style={{ color: "#b8967a" }}>
              NailedxDorothy
            </h1>
            <p className="text-sm tracking-[0.2em] uppercase mb-6"
               style={{ color: "#9a8a7a" }}>
              Nail Artist
            </p>
            <p className="font-serif text-2xl md:text-3xl tracking-wide"
               style={{ color: "#b8967a" }}>
              Miami, Florida
            </p>
          </div>
          
          <div className="relative flex-shrink-0">
            <div className="relative">
              <div 
                className="w-48 h-64 md:w-56 md:h-72 overflow-hidden transform rotate-6 shadow-lg"
                style={{
                  border: "8px solid #c9b99a"
                }}
              >
                <img 
                  src={dorothyHeroPhoto} 
                  alt="Dorothy at work"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "center 15%" }}
                />
              </div>
              <div 
                className="absolute -bottom-8 -left-12 w-44 h-56 md:w-52 md:h-64 overflow-hidden transform -rotate-6 shadow-lg"
                style={{
                  border: "8px solid #c9b99a"
                }}
              >
                <img 
                  src={dorothyProfile} 
                  alt="Dorothy Marchics"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "center 20%" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
