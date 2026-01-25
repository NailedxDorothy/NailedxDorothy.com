import { Phone, MapPin } from "lucide-react";
import { SiInstagram } from "react-icons/si";

interface ContactProps {
  onBookNow?: () => void;
}

export default function Contact({ onBookNow }: ContactProps) {
  return (
    <section 
      className="py-16 px-6"
      style={{ background: "#fdf8f9" }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-3xl md:text-4xl tracking-wide mb-8"
            style={{ color: "#b8967a" }}>
          CONTACT
        </h2>
        
        <div className="flex justify-center gap-12 mb-8">
          <a href="tel:786-580-0250" className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(180deg, #faf7f5 0%, #f0ebe7 100%)",
                border: "2px solid #d4c4b4"
              }}
            >
              <Phone className="w-5 h-5" style={{ color: "#b8967a" }} />
            </div>
            <span className="text-sm" style={{ color: "#8a7a6a" }}>786-580-0250</span>
          </a>
          <a href="https://instagram.com/NailedxDorothy" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(180deg, #faf7f5 0%, #f0ebe7 100%)",
                border: "2px solid #d4c4b4"
              }}
            >
              <SiInstagram className="w-5 h-5" style={{ color: "#b8967a" }} />
            </div>
            <span className="text-sm" style={{ color: "#8a7a6a" }}>@NailedxDorothy</span>
          </a>
        </div>
        
        <div className="flex items-center justify-center gap-2 mb-8"
             style={{ color: "#8a7a6a" }}>
          <MapPin className="w-4 h-4" />
          <span className="text-sm">Miami, Florida</span>
        </div>
        
        <button
          onClick={onBookNow}
          className="px-10 py-3 text-sm tracking-wider font-medium transition-transform hover:scale-[1.02]"
          style={{
            background: "#b8967a",
            color: "#fff"
          }}
          data-testid="button-reserve-appointment"
        >
          RESERVE YOUR APPOINTMENT
        </button>
      </div>
    </section>
  );
}
