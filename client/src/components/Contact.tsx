import { Phone, MapPin } from "lucide-react";
import { SiInstagram } from "react-icons/si";

interface ContactProps {
  onBookNow?: () => void;
}

export default function Contact({ onBookNow }: ContactProps) {
  return (
    <section 
      className="py-16 px-6"
      style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-3xl md:text-4xl tracking-wide mb-4 text-white"
            style={{ textShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
          CONTACT
        </h2>
        <div 
          className="w-32 md:w-48 h-[2px] mx-auto mb-8"
          style={{
            background: "linear-gradient(90deg, transparent 0%, #a8a8a8 10%, #e8e8e8 25%, #ffffff 50%, #e8e8e8 75%, #a8a8a8 90%, transparent 100%)",
            boxShadow: "0 0 8px rgba(255,255,255,0.5)"
          }}
        />
        
        <div className="flex justify-center gap-12 mb-8">
          <a href="tel:786-580-0250" className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                boxShadow: "0 2px 8px rgba(192, 192, 192, 0.4)"
              }}
            >
              <Phone className="w-5 h-5" style={{ color: "#d4a5c4" }} />
            </div>
            <span className="text-sm text-white">786-580-0250</span>
          </a>
          <a href="https://instagram.com/NailedxDorothy" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                boxShadow: "0 2px 8px rgba(192, 192, 192, 0.4)"
              }}
            >
              <SiInstagram className="w-5 h-5" style={{ color: "#d4a5c4" }} />
            </div>
            <span className="text-sm text-white">@NailedxDorothy</span>
          </a>
        </div>
        
        <div className="flex items-center justify-center gap-2 mb-8 text-white">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">Miami, Florida</span>
        </div>
        
        <button
          onClick={onBookNow}
          className="px-10 py-3 text-sm tracking-wider font-medium transition-transform hover:scale-[1.02]"
          style={{
            background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
            color: "#d4a5c4",
            boxShadow: "0 4px 15px rgba(192, 192, 192, 0.4)"
          }}
          data-testid="button-reserve-appointment"
        >
          RESERVE YOUR APPOINTMENT
        </button>
      </div>
    </section>
  );
}
