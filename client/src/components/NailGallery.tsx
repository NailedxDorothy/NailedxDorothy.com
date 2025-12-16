import nail1 from "@assets/generated_images/pink_white_french_tip_nails.png";
import nail2 from "@assets/generated_images/pink_ombre_glitter_nails.png";
import nail3 from "@assets/generated_images/floral_nail_art_pink_base.png";
import nail4 from "@assets/generated_images/rose_gold_chrome_nails.png";
import nail5 from "@assets/generated_images/classic_baby_pink_nails.png";
import nail6 from "@assets/generated_images/pink_marble_nail_art.png";

const galleryImages = [
  { src: nail1, alt: "Pink and white French tip nails" },
  { src: nail2, alt: "Pink ombre glitter nails" },
  { src: nail3, alt: "Floral nail art on pink base" },
  { src: nail4, alt: "Rose gold chrome nails" },
  { src: nail5, alt: "Classic baby pink nails" },
  { src: nail6, alt: "Pink marble nail art" },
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
