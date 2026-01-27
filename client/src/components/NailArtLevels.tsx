import luminaryImg from "@assets/IMG_1802_1767602841881.png";
import apresImg from "@assets/IMG_1804_1767602841881.png";
import acrylicImg from "@assets/IMG_1803_1767602841881.png";
import pedicureImg from "@assets/IMG_4477_1767602841882.jpeg";
import tier1Img1 from "@assets/IMG_2598_1769494703614.jpeg";
import tier1Img2 from "@assets/IMG_2599_1769494703614.jpeg";
import tier1Img3 from "@assets/IMG_2600_1769494703614.jpeg";
import tier2Img1 from "@assets/IMG_2601_1769494887157.jpeg";
import tier2Img2 from "@assets/IMG_2602_1769494887157.jpeg";
import tier2Img3 from "@assets/IMG_2603_1769494887157.jpeg";
import tier3Img1 from "@assets/IMG_2604_1769494981792.jpeg";
import tier3Img2 from "@assets/IMG_2605_1769494981793.jpeg";
import tier3Img3 from "@assets/IMG_2606_1769494981793.jpeg";
import tier4Img1 from "@assets/IMG_2607_1769495073980.jpeg";
import tier4Img2 from "@assets/IMG_2608_1769495073980.jpeg";
import tier4Img3 from "@assets/IMG_2609_1769495073980.jpeg";

const levels = [
  {
    title: "TIER 1- CLASSIC BADDIE",
    description: "Simple designs - French tips, solid colors, minimal art",
    images: [tier1Img1, tier1Img2, tier1Img3]
  },
  {
    title: "TIER 2- STUNNING BADDIE",
    description: "Medium complexity - Ombre, marble, basic nail art",
    images: [tier2Img1, tier2Img2, tier2Img3]
  },
  {
    title: "TIER 3- PROMINENT BADDIE",
    description: "Detailed designs - Hand-painted art, chrome, 3D elements",
    images: [tier3Img1, tier3Img2, tier3Img3]
  },
  {
    title: "TIER 4- ELITE BADDIE",
    description: "Complex art - Intricate designs, multiple techniques",
    images: [tier4Img1, tier4Img2, tier4Img3]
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
                  <h3 className="font-serif text-lg tracking-wider text-white text-center whitespace-nowrap"
                      style={{ textShadow: "0 1px 4px rgba(0,0,0,0.2)" }}>
                    {level.title}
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
                          alt={`${level.title} example ${imgIndex + 1}`}
                          className="w-full h-full object-cover"
                          data-testid={`img-nail-tier-${index + 1}-${imgIndex}`}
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
