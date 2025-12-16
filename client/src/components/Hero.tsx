import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import nailImage from "@assets/generated_images/pink_white_french_tip_nails.png";

interface HeroProps {
  onBookNow?: () => void;
}

export default function Hero({ onBookNow }: HeroProps) {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${nailImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      
      <div className="relative z-10 text-center px-6 py-20 max-w-3xl mx-auto">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles className="h-8 w-8 text-pink-300" />
        </div>
        
        <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-4">
          NailedxDorothy
        </h1>
        
        <p className="text-xl md:text-2xl text-pink-100 mb-8 font-light">
          Beautiful nails, crafted with love
        </p>
        
        <p className="text-white/80 mb-10 max-w-lg mx-auto">
          Experience the art of nail care. From elegant French tips to stunning nail art, 
          every appointment is a masterpiece waiting to happen.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            onClick={onBookNow}
            className="bg-white text-pink-600 hover:bg-pink-50 border-white"
            data-testid="button-hero-book"
          >
            Book Your Appointment
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="bg-white/10 backdrop-blur text-white border-white/30 hover:bg-white/20"
            data-testid="button-hero-gallery"
          >
            View Gallery
          </Button>
        </div>
      </div>
    </section>
  );
}
