import dorothyProfile from "@assets/IMG_1807_1767600860811.jpeg";
import luminaryImg from "@assets/IMG_1802_1767602841881.png";
import apresImg from "@assets/IMG_1804_1767602841881.png";
import acrylicImg from "@assets/IMG_1803_1767602841881.png";
import pedicureImg from "@assets/IMG_4477_1767602841882.jpeg";

const serviceCategories = [
  { image: luminaryImg, name: "LUMINARY" },
  { image: apresImg, name: "APRES" },
  { image: acrylicImg, name: "ACRYLIC" },
  { image: pedicureImg, name: "PEDICURE" },
];

export default function MeetDorothy() {
  return (
    <section className="py-12 px-4" style={{ background: "linear-gradient(to bottom, #fdf8f9 0%, #fff 100%)" }}>
      <div className="max-w-4xl mx-auto">
        <div 
          className="relative rounded-[50px] overflow-hidden py-10 px-6 md:px-10"
          style={{
            background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)",
            boxShadow: "0 0 0 4px transparent, inset 0 0 0 1px rgba(255,255,255,0.3)"
          }}
        >
          <div 
            className="absolute inset-0 rounded-[50px] pointer-events-none"
            style={{
              background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
              padding: "4px",
              WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude"
            }}
          />
          
          <div className="relative z-10">
            <p className="text-center text-white text-xs tracking-[0.25em] uppercase mb-1 font-light">
              Meet Your Nail Artist
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-center mb-3 font-bold text-white">
              DOROTHY MARCHICS
            </h2>
            <div 
              className="w-32 md:w-48 h-[2px] mx-auto mb-8"
              style={{
                background: "linear-gradient(90deg, transparent 0%, #a8a8a8 10%, #e8e8e8 25%, #ffffff 50%, #e8e8e8 75%, #a8a8a8 90%, transparent 100%)",
                boxShadow: "0 0 8px rgba(255,255,255,0.5)"
              }}
            />
            
            <div className="flex flex-col md:flex-row items-center gap-6 mb-10">
              <div className="relative flex-shrink-0">
                <div 
                  className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden relative"
                  style={{
                    background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                    padding: "4px",
                    boxShadow: "0 4px 15px rgba(192, 192, 192, 0.4)"
                  }}
                >
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <img 
                      src={dorothyProfile} 
                      alt="Dorothy Marchics"
                      className="w-full h-full object-cover"
                      style={{ objectPosition: "center 0%" }}
                      data-testid="img-dorothy-profile"
                    />
                  </div>
                </div>
              </div>
              
              <div className="text-center md:text-left flex-1">
                <p className="text-white text-sm leading-relaxed">
                  Welcome to my nail studio! I'm Dorothy Marchics, a passionate nail artist dedicated to transforming your nails into stunning works of art. With years of experience in the latest nail techniques including Luminary, Apres, and Acrylic applications, I pride myself on creating beautiful, long-lasting designs that express your unique style. Whether you're looking for elegant simplicity or bold artistic statements, I'm here to bring your nail vision to life.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-3 md:gap-6">
              {serviceCategories.map((service, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div 
                    className="w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden relative"
                    style={{
                      background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                      padding: "3px",
                      boxShadow: "0 2px 10px rgba(192, 192, 192, 0.4)"
                    }}
                  >
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img 
                        src={service.image} 
                        alt={service.name}
                        className="w-full h-full object-cover"
                        data-testid={`img-service-${service.name.toLowerCase()}`}
                      />
                    </div>
                  </div>
                  <p className="text-white text-[10px] md:text-xs tracking-wider uppercase font-medium mt-2 text-center">
                    {service.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
