import { Button } from "@/components/ui/button";
import dorothyHeroPhoto from "@assets/IMG_1808_1767604676453.jpeg";

interface HeroProps {
  onBookNow?: () => void;
}

export default function Hero({ onBookNow }: HeroProps) {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
        style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cpath d=\"M54.627 0l.83.828-1.415 1.415L51.8 0h2.827zM5.373 0l-.83.828L5.96 2.243 8.2 0H5.374zM48.97 0l3.657 3.657-1.414 1.414L46.143 0h2.828zM11.03 0L7.372 3.657 8.787 5.07 13.857 0H11.03zm32.284 0L49.8 6.485 48.384 7.9l-7.9-7.9h2.83zM16.686 0L10.2 6.485 11.616 7.9l7.9-7.9h-2.83zM22.344 0L13.858 8.485 15.272 9.9l9.9-9.9h-2.83zM32 0l-3.657 3.657 1.414 1.414L searching36.243 0H32zm-6.685 0L16.83 8.485 18.243 9.9 27.728 0h-2.413z\" fill=\"%23d4a5d1\" fill-opacity=\"0.1\" fill-rule=\"evenodd\"/%3E%3C/svg%3E')" }}
      />
      
      <div className="relative z-10 flex flex-col items-center justify-start pt-24 pb-8 px-6 min-h-screen" 
           style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}>
        
        <div className="text-center mb-6">
          <div 
            className="w-48 md:w-64 h-[2px] mx-auto mb-4"
            style={{
              background: "linear-gradient(90deg, transparent 0%, #a8a8a8 10%, #e8e8e8 25%, #ffffff 50%, #e8e8e8 75%, #a8a8a8 90%, transparent 100%)",
              boxShadow: "0 0 8px rgba(255,255,255,0.5)"
            }}
          />
          <div className="flex items-center justify-center gap-3">
            <div className="flex gap-1">
              <div 
                className="w-[2px] h-8 md:h-12"
                style={{
                  background: "linear-gradient(180deg, transparent 0%, #a8a8a8 20%, #e8e8e8 50%, #ffffff 80%, transparent 100%)",
                  boxShadow: "0 0 6px rgba(255,255,255,0.5)"
                }}
              />
              <div 
                className="w-[2px] h-8 md:h-12"
                style={{
                  background: "linear-gradient(180deg, transparent 0%, #a8a8a8 20%, #e8e8e8 50%, #ffffff 80%, transparent 100%)",
                  boxShadow: "0 0 6px rgba(255,255,255,0.5)"
                }}
              />
            </div>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider text-white"
                style={{ 
                  textShadow: "0 2px 8px rgba(0,0,0,0.2)"
                }}>
              NailedxDorothy
            </h1>
            <div className="flex gap-1">
              <div 
                className="w-[2px] h-8 md:h-12"
                style={{
                  background: "linear-gradient(180deg, transparent 0%, #a8a8a8 20%, #e8e8e8 50%, #ffffff 80%, transparent 100%)",
                  boxShadow: "0 0 6px rgba(255,255,255,0.5)"
                }}
              />
              <div 
                className="w-[2px] h-8 md:h-12"
                style={{
                  background: "linear-gradient(180deg, transparent 0%, #a8a8a8 20%, #e8e8e8 50%, #ffffff 80%, transparent 100%)",
                  boxShadow: "0 0 6px rgba(255,255,255,0.5)"
                }}
              />
            </div>
          </div>
          <div 
            className="w-48 md:w-64 h-[2px] mx-auto mt-4"
            style={{
              background: "linear-gradient(90deg, transparent 0%, #a8a8a8 10%, #e8e8e8 25%, #ffffff 50%, #e8e8e8 75%, #a8a8a8 90%, transparent 100%)",
              boxShadow: "0 0 8px rgba(255,255,255,0.5)"
            }}
          />
        </div>
        
        <div className="relative w-screen -mx-6 mt-4">
          <img 
            src={dorothyHeroPhoto} 
            alt="Dorothy Marchics - Nail Artist"
            className="w-full h-[500px] md:h-[700px] object-cover"
            style={{ 
              objectPosition: "center 15%",
              maskImage: "linear-gradient(to bottom, transparent 0%, black 5%, black 95%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 5%, black 95%, transparent 100%)"
            }}
            data-testid="img-dorothy-hero"
          />
        </div>
        
        <p className="text-white/90 text-sm md:text-base mt-4 italic text-center"
           style={{ 
             fontFamily: "'Georgia', 'Times New Roman', cursive",
             textShadow: "0 1px 3px rgba(0,0,0,0.2)"
           }}>
          Dorothy Marchics Your Trusted Artist
        </p>
        <div 
          className="w-32 md:w-48 h-[2px] mx-auto mt-3"
          style={{
            background: "linear-gradient(90deg, transparent 0%, #a8a8a8 10%, #e8e8e8 25%, #ffffff 50%, #e8e8e8 75%, #a8a8a8 90%, transparent 100%)",
            boxShadow: "0 0 8px rgba(255,255,255,0.5)"
          }}
        />
        
        <div className="relative z-20 mt-12 w-full max-w-2xl mx-auto">
          <div 
            className="rounded-full overflow-hidden cursor-pointer transform hover:scale-[1.02] transition-transform duration-300"
            onClick={onBookNow}
            data-testid="button-book-bar"
            style={{
              background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
              boxShadow: "0 4px 20px rgba(192, 192, 192, 0.5), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(0,0,0,0.1)"
            }}
          >
            <div className="py-4 px-8 text-center">
              <p className="font-serif text-sm md:text-base tracking-[0.2em] uppercase font-semibold"
                 style={{ color: "#d4a5c4" }}>
                Reserve Your Appointment
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
