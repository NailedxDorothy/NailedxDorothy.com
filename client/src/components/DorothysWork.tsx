import nailWork1 from "@assets/IMG_1802_1767600950481.png";
import nailWork2 from "@assets/IMG_1801_1767600950481.jpeg";
import nailWork3 from "@assets/IMG_1804_1767600950481.png";
import nailWork4 from "@assets/IMG_4477_1767600950481.jpeg";

const nailImages = [
  { src: nailWork1, alt: "Black French Tips with Stars" },
  { src: nailWork2, alt: "Elegant Butterfly Design" },
  { src: nailWork3, alt: "Classic French Tips" },
  { src: nailWork4, alt: "French Pedicure" },
];

export default function DorothysWork() {
  return (
    <section className="py-20 px-6 bg-pink-50 dark:bg-pink-950/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-gray-400 dark:text-gray-500 italic font-serif text-lg mb-2">Explore</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Dorothy's Work
          </h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {nailImages.map((image, index) => (
            <div 
              key={index}
              className="relative group overflow-hidden rounded-full aspect-square border-4 border-gray-200 dark:border-gray-600 shadow-lg hover-elevate"
            >
              <img 
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                data-testid={`img-nail-work-${index}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                <span className="text-white text-sm font-medium text-center px-2">{image.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
