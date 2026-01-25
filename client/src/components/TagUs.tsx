import studioPhoto from "@assets/IMG_2535_1769306325923.jpeg";
import clientPhoto from "@assets/IMG_2536_1769306325923.jpeg";

interface TagUsProps {
  onBookNow?: () => void;
}

export default function TagUs({ onBookNow }: TagUsProps) {
  return (
    <section className="py-16 px-6" style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}>
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-shrink-0 relative h-64 w-56">
            <div 
              className="absolute left-0 bottom-0 w-28 h-56 rounded-[2rem] overflow-hidden shadow-2xl transform -rotate-6"
              style={{ 
                background: "#1a1a1a",
                border: "6px solid #2a2a2a",
                boxShadow: "0 8px 32px rgba(0,0,0,0.4), inset 0 0 0 2px #3a3a3a"
              }}
            >
              <div className="w-full h-full overflow-hidden rounded-[1.5rem]">
                <img 
                  src={clientPhoto} 
                  alt="Client selfie"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-12 h-4 bg-[#1a1a1a] rounded-full" />
            </div>
            <div 
              className="absolute right-0 top-0 w-28 h-56 rounded-[2rem] overflow-hidden shadow-2xl transform rotate-6"
              style={{ 
                background: "#1a1a1a",
                border: "6px solid #2a2a2a",
                boxShadow: "0 8px 32px rgba(0,0,0,0.4), inset 0 0 0 2px #3a3a3a"
              }}
            >
              <div className="w-full h-full overflow-hidden rounded-[1.5rem]">
                <img 
                  src={studioPhoto} 
                  alt="Studio work"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "center 30%" }}
                />
              </div>
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-12 h-4 bg-[#1a1a1a] rounded-full" />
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
