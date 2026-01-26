import { useLocation } from "wouter";
import luminaryImg from "@assets/IMG_1802_1767602841881.png";
import pedicureImg from "@assets/IMG_4477_1767602841882.jpeg";

export default function BookAppointment() {
  const [, setLocation] = useLocation();

  const goToBooking = () => {
    setLocation('/booking');
  };

  return (
    <section className="py-16 px-6" style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}>
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl tracking-wide text-center mb-4 text-white"
            style={{ textShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
          BOOK APPOINTMENT
        </h2>
        <div 
          className="w-32 md:w-48 h-[2px] mx-auto mb-10"
          style={{
            background: "linear-gradient(90deg, transparent 0%, #a8a8a8 10%, #e8e8e8 25%, #ffffff 50%, #e8e8e8 75%, #a8a8a8 90%, transparent 100%)",
            boxShadow: "0 0 8px rgba(255,255,255,0.5)"
          }}
        />
        
        <p className="text-center text-white/80 text-sm mb-8">
          Select a category to get started
        </p>
        
        <div className="grid grid-cols-2 gap-8 max-w-2xl mx-auto">
          <div 
            className="cursor-pointer transform hover:scale-[1.02] transition-transform"
            onClick={goToBooking}
            data-testid="button-manicure-category"
          >
            <div 
              className="rounded-lg overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                padding: "3px",
                boxShadow: "0 4px 15px rgba(192, 192, 192, 0.4)"
              }}
            >
              <div className="aspect-square overflow-hidden rounded-md">
                <img 
                  src={luminaryImg} 
                  alt="Manicure"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div 
              className="mt-4 py-2 px-4 text-center"
              style={{
                background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                boxShadow: "0 2px 8px rgba(192, 192, 192, 0.4)"
              }}
            >
              <p className="font-serif text-lg tracking-wider" style={{ color: "#d4a5c4" }}>
                MANICURE
              </p>
            </div>
          </div>
          
          <div 
            className="cursor-pointer transform hover:scale-[1.02] transition-transform"
            onClick={goToBooking}
            data-testid="button-pedicure-category"
          >
            <div 
              className="rounded-lg overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                padding: "3px",
                boxShadow: "0 4px 15px rgba(192, 192, 192, 0.4)"
              }}
            >
              <div className="aspect-square overflow-hidden rounded-md">
                <img 
                  src={pedicureImg} 
                  alt="Pedicure"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div 
              className="mt-4 py-2 px-4 text-center"
              style={{
                background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                boxShadow: "0 2px 8px rgba(192, 192, 192, 0.4)"
              }}
            >
              <p className="font-serif text-lg tracking-wider" style={{ color: "#d4a5c4" }}>
                PEDICURE
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
