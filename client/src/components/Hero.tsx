import { Button } from "@/components/ui/button";
import dorothyPhoto from "@assets/IMG_1808_1767600834524.jpeg";

interface HeroProps {
  onBookNow?: () => void;
}

export default function Hero({ onBookNow }: HeroProps) {
  return (
    <section className="relative min-h-[85vh] flex flex-col overflow-hidden bg-gradient-to-b from-pink-50 to-white dark:from-pink-950/20 dark:to-background">
      <div className="absolute top-0 left-0 right-0 bg-pink-100/50 dark:bg-pink-900/20 py-2 text-center text-sm text-muted-foreground overflow-hidden whitespace-nowrap">
        <span className="inline-block animate-pulse">
          NAILED BY DOROTHY &nbsp;&nbsp;|&nbsp;&nbsp; Nail Artistry by Dorothy &nbsp;&nbsp;|&nbsp;&nbsp; MON-FRI 9AM-9PM &nbsp;&nbsp;|&nbsp;&nbsp; 123-456-7890
        </span>
      </div>
      
      <div className="flex-1 flex flex-col items-center justify-center pt-16 pb-8 px-6">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-center mb-2 tracking-wide">
          <span className="block text-pink-300 dark:text-pink-400 italic font-light text-3xl md:text-4xl mb-2">The</span>
          <span className="block font-bold bg-gradient-to-r from-pink-400 via-pink-300 to-pink-400 bg-clip-text text-transparent">
            NAIL STUDIO
          </span>
        </h1>
        <p className="text-muted-foreground text-lg md:text-xl mb-8 tracking-widest uppercase">
          Nail Artistry by Dorothy
        </p>
        
        <div className="relative w-full max-w-md mx-auto">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-pink-100/80 dark:to-pink-950/50 z-10" />
          <img 
            src={dorothyPhoto} 
            alt="Dorothy - Nail Artist"
            className="w-full h-auto object-cover rounded-t-full"
            data-testid="img-dorothy-hero"
          />
        </div>
      </div>
      
      <div 
        className="relative z-20 -mt-20 mx-4 md:mx-auto md:max-w-3xl rounded-full overflow-hidden shadow-xl cursor-pointer hover-elevate"
        onClick={onBookNow}
        data-testid="button-book-bar"
      >
        <div className="bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 dark:from-gray-600 dark:via-gray-500 dark:to-gray-600 py-4 px-8 text-center">
          <p className="text-gray-700 dark:text-gray-200 font-serif text-lg md:text-xl tracking-widest uppercase">
            Reserve Your Appointment Below
          </p>
        </div>
      </div>
    </section>
  );
}
