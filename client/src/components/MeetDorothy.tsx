import dorothyProfile from "@assets/IMG_1807_1767600860811.jpeg";
import nailWork1 from "@assets/IMG_1790_1767601087508.jpeg";
import nailWork2 from "@assets/IMG_1791_1767601087508.jpeg";
import nailWork3 from "@assets/IMG_1792_1767600992105.jpeg";
import nailWork4 from "@assets/IMG_1793_1767600992106.jpeg";

const serviceCategories = [
  { image: nailWork1, name: "LUMINARY" },
  { image: nailWork2, name: "APRES" },
  { image: nailWork3, name: "ACRYLIC" },
  { image: nailWork4, name: "PEDICURE" },
];

export default function MeetDorothy() {
  return (
    <section className="py-12 px-4" style={{ background: "linear-gradient(to bottom, #fdf8f9 0%, #fff 100%)" }}>
      <div className="max-w-4xl mx-auto">
        <div 
          className="relative rounded-[50px] overflow-hidden py-10 px-6 md:px-10"
          style={{
            background: "linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)",
            boxShadow: "0 0 0 4px transparent, inset 0 0 0 1px rgba(255,255,255,0.1)"
          }}
        >
          <div 
            className="absolute inset-0 rounded-[50px] pointer-events-none"
            style={{
              background: "linear-gradient(135deg, #e0e0e0 0%, #f8f8f8 25%, #d0d0d0 50%, #b8b8b8 75%, #c8c8c8 100%)",
              padding: "4px",
              WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude"
            }}
          />
          
          <div className="relative z-10">
            <p className="text-center text-gray-400 text-xs tracking-[0.25em] uppercase mb-1 font-light">
              Meet Your Nail Artist
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-center mb-8 font-bold"
                style={{
                  background: "linear-gradient(135deg, #d0d0d0 0%, #ffffff 30%, #e8e8e8 50%, #c0c0c0 70%, #b0b0b0 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text"
                }}>
              DOROTHY MARCHICS
            </h2>
            
            <div className="flex flex-col md:flex-row items-center gap-6 mb-10">
              <div className="relative flex-shrink-0">
                <div 
                  className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden relative"
                  style={{
                    background: "linear-gradient(135deg, #e0e0e0 0%, #f8f8f8 25%, #d0d0d0 50%, #b8b8b8 75%, #c8c8c8 100%)",
                    padding: "4px"
                  }}
                >
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <img 
                      src={dorothyProfile} 
                      alt="Dorothy Marchics"
                      className="w-full h-full object-cover"
                      data-testid="img-dorothy-profile"
                    />
                  </div>
                </div>
              </div>
              
              <div className="text-center md:text-left flex-1">
                <p className="text-gray-300 text-sm leading-relaxed">
                  Welcome to my nail studio! I'm Dorothy Marchics, a passionate nail artist dedicated to transforming your nails into stunning works of art. With years of experience in the latest nail techniques including Luminary, Apres, and Acrylic applications, I pride myself on creating beautiful, long-lasting designs that express your unique style. Whether you're looking for elegant simplicity or bold artistic statements, I'm here to bring your nail vision to life.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-2 md:gap-4">
              {serviceCategories.map((service, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div 
                    className="w-14 h-14 md:w-20 md:h-20 rounded-full overflow-hidden relative mb-2"
                    style={{
                      background: "linear-gradient(135deg, #e0e0e0 0%, #f8f8f8 25%, #d0d0d0 50%, #b8b8b8 75%, #c8c8c8 100%)",
                      padding: "3px"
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
                  <p className="text-gray-400 text-[9px] md:text-xs tracking-wider uppercase font-light">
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
