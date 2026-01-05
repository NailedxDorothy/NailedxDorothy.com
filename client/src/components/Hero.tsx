import { Button } from "@/components/ui/button";
import dorothyHeroPhoto from "@assets/IMG_1808_1767600834524.jpeg";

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
           style={{ background: "linear-gradient(to bottom, #fdf8f9 0%, #fff 50%, #fdf8f9 100%)" }}>
        
        <div className="text-center mb-6">
          <p className="font-serif text-pink-300 italic text-2xl md:text-3xl mb-2">The</p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider"
              style={{ 
                background: "linear-gradient(135deg, #d4a5c4 0%, #f0c4dc 25%, #e8b8d4 50%, #d4a5c4 75%, #c090b0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text"
              }}>
            NAIL STUDIO
          </h1>
          <p className="text-xs md:text-sm tracking-[0.3em] text-gray-500 mt-2 uppercase">
            Nail Artistry by Dorothy Marchics
          </p>
        </div>
        
        <div className="relative w-full max-w-sm mx-auto mt-4">
          <img 
            src={dorothyHeroPhoto} 
            alt="Dorothy Marchics - Nail Artist"
            className="w-full h-auto object-cover"
            style={{ 
              maskImage: "linear-gradient(to bottom, black 70%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent 100%)"
            }}
            data-testid="img-dorothy-hero"
          />
        </div>
        
        <div className="relative z-20 -mt-16 w-full max-w-2xl mx-auto">
          <div 
            className="rounded-full overflow-hidden cursor-pointer transform hover:scale-[1.02] transition-transform duration-300"
            onClick={onBookNow}
            data-testid="button-book-bar"
            style={{
              background: "linear-gradient(135deg, #e8e8e8 0%, #f5f5f5 20%, #ffffff 40%, #d0d0d0 60%, #c0c0c0 80%, #e8e8e8 100%)",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.8), inset 0 -1px 0 rgba(0,0,0,0.05)"
            }}
          >
            <div className="py-4 px-8 text-center">
              <p className="font-serif text-sm md:text-base tracking-[0.2em] uppercase"
                 style={{ 
                   background: "linear-gradient(135deg, #666 0%, #333 50%, #666 100%)",
                   WebkitBackgroundClip: "text",
                   WebkitTextFillColor: "transparent",
                   backgroundClip: "text"
                 }}>
                Reserve Your Appointment Below
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
