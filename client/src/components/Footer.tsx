import { SiInstagram, SiTiktok } from "react-icons/si";

export default function Footer() {
  return (
    <footer 
      className="py-10 px-6"
      style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-center gap-4">
          <p className="text-xs text-white/80">MON-FRI 9AM-9PM | 123-456-7890</p>
          
          <div className="text-center">
            <span className="font-serif text-xl tracking-wider"
                  style={{
                    background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 20%, #ffffff 40%, #d0d0d0 60%, #ffffff 80%, #c0c0c0 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text"
                  }}>
              NailedxDorothy
            </span>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-6">
            <a href="#about" className="text-white hover:text-white/70 transition-colors text-xs uppercase tracking-wider">
              About
            </a>
            <a href="#contact" className="text-white hover:text-white/70 transition-colors text-xs uppercase tracking-wider">
              Contact
            </a>
            <a href="#booking" className="text-white hover:text-white/70 transition-colors text-xs uppercase tracking-wider">
              Book
            </a>
          </nav>

          <div className="flex items-center gap-6">
            <a 
              href="#" 
              className="text-white hover:text-white/70 transition-colors"
              aria-label="Instagram"
            >
              <SiInstagram className="w-4 h-4" />
            </a>
            <a 
              href="#" 
              className="text-white hover:text-white/70 transition-colors"
              aria-label="TikTok"
            >
              <SiTiktok className="w-4 h-4" />
            </a>
          </div>

          <p className="text-xs text-white/80">
            {new Date().getFullYear()} NailedxDorothy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
