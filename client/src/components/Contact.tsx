import { Phone, MapPin, Mail } from "lucide-react";
import { SiInstagram, SiTiktok } from "react-icons/si";

interface ContactProps {
  onBookNow?: () => void;
}

export default function Contact({ onBookNow }: ContactProps) {
  return (
    <section 
      className="py-16 px-6 relative"
      style={{
        background: "linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)"
      }}
    >
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-12"
            style={{
              background: "linear-gradient(135deg, #d0d0d0 0%, #ffffff 30%, #e8e8e8 50%, #c0c0c0 70%, #b0b0b0 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text"
            }}>
          CONTACT
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          <div className="flex flex-col items-center gap-2">
            <Phone className="w-5 h-5 text-gray-400" />
            <span className="text-gray-300 text-sm">123-456-7890</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Mail className="w-5 h-5 text-gray-400" />
            <span className="text-gray-300 text-sm">info@dorothy.com</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <SiInstagram className="w-5 h-5 text-gray-400" />
            <span className="text-gray-300 text-sm">@nailedbydorothy</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <SiTiktok className="w-5 h-5 text-gray-400" />
            <span className="text-gray-300 text-sm">@nailedbydorothy</span>
          </div>
        </div>
        
        <div className="flex items-center justify-center gap-2 mb-10 text-gray-400 text-sm">
          <MapPin className="w-4 h-4" />
          <span>Los Angeles, CA</span>
        </div>
        
        <div 
          className="inline-block rounded-full cursor-pointer transform hover:scale-[1.02] transition-transform duration-300"
          onClick={onBookNow}
          style={{
            background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
            boxShadow: "0 4px 20px rgba(192, 192, 192, 0.5), inset 0 1px 0 rgba(255,255,255,0.9)"
          }}
          data-testid="button-reserve-appointment"
        >
          <div className="py-3 px-10">
            <p className="font-serif text-xs md:text-sm tracking-[0.2em] uppercase text-gray-800 font-semibold">
              Reserve Your Appointment
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
