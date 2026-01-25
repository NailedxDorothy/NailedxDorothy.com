import studioPhoto from "@assets/IMG_2535_1769306325923.jpeg";
import clientPhoto from "@assets/IMG_2536_1769306325923.jpeg";

interface TagUsProps {
  onBookNow?: () => void;
}

function PhoneMockup({ image, alt, rotate, style }: { image: string; alt: string; rotate: string; style?: React.CSSProperties }) {
  return (
    <div 
      className={`w-32 h-64 overflow-hidden shadow-2xl transform ${rotate}`}
      style={{ 
        background: "linear-gradient(145deg, #3a3a3a 0%, #1a1a1a 50%, #0a0a0a 100%)",
        padding: "3px",
        borderRadius: "18px",
        boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.1)"
      }}
    >
      <div 
        className="w-full h-full overflow-hidden relative"
        style={{ 
          background: "#000",
          borderRadius: "15px"
        }}
      >
        <div 
          className="absolute top-2 left-1/2 transform -translate-x-1/2 z-20 flex items-center justify-center gap-2"
          style={{
            width: "80px",
            height: "24px",
            background: "#000",
            borderRadius: "12px"
          }}
        >
          <div className="w-2 h-2 rounded-full" style={{ background: "#1a1a1a" }} />
        </div>
        
        <img 
          src={image} 
          alt={alt}
          className="w-full h-full object-cover"
          style={style}
        />
        
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-white/40 rounded-full" />
      </div>
      
      <div 
        className="absolute right-0 top-24 w-[3px] h-8"
        style={{ background: "linear-gradient(180deg, #4a4a4a, #2a2a2a)" }}
      />
      <div 
        className="absolute left-0 top-16 w-[3px] h-6"
        style={{ background: "linear-gradient(180deg, #4a4a4a, #2a2a2a)" }}
      />
      <div 
        className="absolute left-0 top-28 w-[3px] h-10"
        style={{ background: "linear-gradient(180deg, #4a4a4a, #2a2a2a)" }}
      />
    </div>
  );
}

export default function TagUs({ onBookNow }: TagUsProps) {
  return (
    <section className="py-16 px-6" style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}>
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-shrink-0 relative h-72 w-64">
            <div className="absolute left-0 bottom-0">
              <PhoneMockup 
                image={clientPhoto} 
                alt="Client selfie" 
                rotate="-rotate-6"
              />
            </div>
            <div className="absolute right-0 top-0">
              <PhoneMockup 
                image={studioPhoto} 
                alt="Studio work" 
                rotate="rotate-6"
                style={{ objectPosition: "center 0%", objectFit: "cover", transform: "scale(0.85)", transformOrigin: "center top" }}
              />
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <p className="text-sm tracking-wider mb-2 text-white/80">
              THANK YOU FOR BOOKING WITH ME
            </p>
            <h2 className="font-serif text-2xl md:text-3xl tracking-wide mb-2 text-white"
                style={{ textShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
              TAG US TO BE FEATURED
            </h2>
            <p className="italic text-2xl md:text-3xl mb-4 text-white"
               style={{ fontFamily: "'Georgia', 'Times New Roman', cursive", textShadow: "0 1px 4px rgba(0,0,0,0.2)" }}>
              we love your selfies!
            </p>
            <p className="text-sm tracking-wider mb-6 text-white/80">
              PLEASE CHOOSE A SERVICE BELOW
            </p>
            
            <button
              onClick={onBookNow}
              className="px-8 py-3 text-sm tracking-wider font-medium transition-transform hover:scale-[1.02]"
              style={{
                background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                color: "#d4a5c4",
                boxShadow: "0 4px 15px rgba(192, 192, 192, 0.4)"
              }}
              data-testid="button-select-service"
            >
              SELECT SERVICE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
