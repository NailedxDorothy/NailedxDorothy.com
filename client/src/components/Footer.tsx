import { SiInstagram, SiTiktok } from "react-icons/si";

export default function Footer() {
  return (
    <footer 
      className="py-10 px-6"
      style={{ background: "linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-center gap-4">
          <div className="text-center">
            <span className="font-serif text-xl tracking-wider"
                  style={{
                    background: "linear-gradient(135deg, #d0d0d0 0%, #ffffff 30%, #e8e8e8 50%, #c0c0c0 70%, #b0b0b0 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text"
                  }}>
              NAILED BY DOROTHY MARCHICS
            </span>
            <p className="text-xs text-gray-500 italic mt-1">
              Nail Artistry by Dorothy Marchics
            </p>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-6">
            <a href="#about" className="text-gray-500 hover:text-gray-300 transition-colors text-xs uppercase tracking-wider">
              About
            </a>
            <a href="#contact" className="text-gray-500 hover:text-gray-300 transition-colors text-xs uppercase tracking-wider">
              Contact
            </a>
            <a href="#booking" className="text-gray-500 hover:text-gray-300 transition-colors text-xs uppercase tracking-wider">
              Book
            </a>
          </nav>

          <div className="flex items-center gap-6">
            <a 
              href="#" 
              className="text-gray-500 hover:text-gray-300 transition-colors"
              aria-label="Instagram"
            >
              <SiInstagram className="w-4 h-4" />
            </a>
            <a 
              href="#" 
              className="text-gray-500 hover:text-gray-300 transition-colors"
              aria-label="TikTok"
            >
              <SiTiktok className="w-4 h-4" />
            </a>
          </div>

          <p className="text-xs text-gray-600">
            {new Date().getFullYear()} Nailed by Dorothy Marchics. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
