interface TagUsProps {
  onBookNow?: () => void;
}

export default function TagUs({ onBookNow }: TagUsProps) {
  return (
    <section className="py-16 px-6" style={{ background: "#fdf8f9" }}>
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-shrink-0 relative">
            <div 
              className="w-32 h-56 rounded-3xl overflow-hidden shadow-xl transform -rotate-6"
              style={{ background: "#1a1a1a" }}
            >
              <div className="w-full h-full flex items-center justify-center">
                <p className="text-white/30 text-xs text-center px-2">Client Photo</p>
              </div>
            </div>
            <div 
              className="absolute top-4 left-16 w-32 h-56 rounded-3xl overflow-hidden shadow-xl transform rotate-6"
              style={{ background: "#1a1a1a" }}
            >
              <div className="w-full h-full flex items-center justify-center">
                <p className="text-white/30 text-xs text-center px-2">Studio Photo</p>
              </div>
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <p className="text-sm tracking-wider mb-2"
               style={{ color: "#b8967a" }}>
              THANK YOU FOR BOOKING WITH ME
            </p>
            <h2 className="font-serif text-2xl md:text-3xl tracking-wide mb-2"
                style={{ color: "#b8967a" }}>
              TAG US TO BE FEATURED
            </h2>
            <p className="italic text-2xl md:text-3xl mb-4"
               style={{ color: "#c9a87a", fontFamily: "'Georgia', 'Times New Roman', cursive" }}>
              we love your selfies!
            </p>
            <p className="text-sm tracking-wider mb-6"
               style={{ color: "#8a7a6a" }}>
              PLEASE CHOOSE A SERVICE BELOW
            </p>
            
            <button
              onClick={onBookNow}
              className="px-8 py-3 text-sm tracking-wider font-medium transition-transform hover:scale-[1.02]"
              style={{
                background: "#b8967a",
                color: "#fff"
              }}
              data-testid="button-select-service"
            >
              SELECT SERVICE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
