import nail1 from "@assets/IMG_1124_1765900145530.jpeg";
import nail2 from "@assets/IMG_1123_1765900145530.jpeg";
import nail3 from "@assets/IMG_1122_1765900145530.jpeg";
import nail4 from "@assets/IMG_1121_1765900145530.jpeg";

const galleryImages = [
  { src: nail1, alt: "Candy cane Christmas nail art with rhinestones" },
  { src: nail2, alt: "Elegant pink nails with gold bow charms" },
  { src: nail3, alt: "Betty Boop holiday nail art with bows" },
  { src: nail4, alt: "Burgundy and pink snowflake nail design" },
];

export default function NailGallery() {
  return (
    <section id="gallery" className="py-16 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl font-semibold text-foreground mb-4">
            My Work
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A showcase of beautiful nails created with care and precision. 
            Every set tells a story.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square rounded-lg overflow-hidden"
              data-testid={`gallery-image-${index}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
