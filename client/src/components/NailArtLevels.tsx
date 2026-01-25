import luminaryImg from "@assets/IMG_1802_1767602841881.png";
import apresImg from "@assets/IMG_1804_1767602841881.png";
import acrylicImg from "@assets/IMG_1803_1767602841881.png";
import pedicureImg from "@assets/IMG_4477_1767602841882.jpeg";

const levels = [
  {
    level: 1,
    description: "Simple designs - French tips, solid colors, minimal art",
    images: [luminaryImg, apresImg, acrylicImg]
  },
  {
    level: 2,
    description: "Medium complexity - Ombre, marble, basic nail art",
    images: [apresImg, acrylicImg, pedicureImg]
  },
  {
    level: 3,
    description: "Detailed designs - Hand-painted art, chrome, 3D elements",
    images: [acrylicImg, luminaryImg, apresImg]
  },
  {
    level: 4,
    description: "Complex art - Intricate designs, multiple techniques",
    images: [pedicureImg, luminaryImg, acrylicImg]
  }
];

export default function NailArtLevels() {
  return (
    <section className="py-16 px-6" style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}>
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col gap-8">
          {levels.map((level, index) => (
            <div 
              key={index}
              className="relative"
              style={{
                background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                padding: "3px"
              }}
            >
              <div style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}>
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4"
                     style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}>
                  <h3 className="font-serif text-lg tracking-wider text-white"
                      style={{ textShadow: "0 1px 4px rgba(0,0,0,0.2)" }}>
                    NAIL ART LEVEL {level.level}
                  </h3>
                  <div 
                    className="w-full h-[1px] mt-1"
                    style={{
                      background: "linear-gradient(90deg, transparent 0%, #a8a8a8 10%, #e8e8e8 25%, #ffffff 50%, #e8e8e8 75%, #a8a8a8 90%, transparent 100%)"
                    }}
                  />
                </div>
                
                <div className="p-6 pt-8">
                  <div className="grid grid-cols-3 gap-4">
                    {level.images.map((img, imgIndex) => (
                      <div 
                        key={imgIndex}
                        className="aspect-square overflow-hidden"
                        style={{ 
                          background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                          padding: "2px"
                        }}
                      >
                        <img 
                          src={img} 
                          alt={`Nail art level ${level.level} example ${imgIndex + 1}`}
                          className="w-full h-full object-cover"
                          data-testid={`img-nail-level-${level.level}-${imgIndex}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
