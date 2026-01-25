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
    <section className="py-16 px-6" style={{ background: "#fdf8f9" }}>
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col gap-8">
          {levels.map((level, index) => (
            <div 
              key={index}
              className="relative"
              style={{
                border: "1px solid #c9b99a",
                background: "#fdfcfb"
              }}
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#fdf8f9] px-4">
                <h3 className="font-serif text-lg tracking-wider"
                    style={{ color: "#b8967a" }}>
                  NAIL ART LEVEL {level.level}
                </h3>
              </div>
              
              <div className="p-6 pt-8">
                <div className="grid grid-cols-3 gap-4">
                  {level.images.map((img, imgIndex) => (
                    <div 
                      key={imgIndex}
                      className="aspect-square overflow-hidden"
                      style={{ border: "1px solid #e8e0d8" }}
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
          ))}
        </div>
      </div>
    </section>
  );
}
