import dorothyPhoto from "@assets/IMG_1807_1767600860811.jpeg";

export default function MeetDorothy() {
  return (
    <section className="py-20 px-6 bg-pink-100 dark:bg-pink-950/30">
      <div className="max-w-6xl mx-auto">
        <div className="relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full max-w-4xl h-[500px] rounded-full bg-gradient-to-br from-pink-200 via-pink-100 to-white dark:from-pink-900/50 dark:via-pink-950/30 dark:to-background" />
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 md:gap-16 py-12">
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-gray-300 dark:border-gray-500 shadow-xl flex-shrink-0">
              <img 
                src={dorothyPhoto}
                alt="Dorothy"
                className="w-full h-full object-cover"
                data-testid="img-dorothy-profile"
              />
            </div>
            
            <div className="text-center md:text-left max-w-lg">
              <p className="text-gray-400 dark:text-gray-500 italic font-serif text-lg mb-2">Meet Your Nail Artist</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
                DOROTHY
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                With years of experience in nail artistry, Dorothy specializes in creating stunning, 
                long-lasting nail designs that reflect your unique style. From classic French tips 
                to intricate nail art, every appointment is crafted with precision and care. 
                Your nails are her canvas, and beauty is her passion.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
