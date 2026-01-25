import { SiInstagram } from "react-icons/si";

export default function Footer() {
  return (
    <footer 
      className="py-10 px-6"
      style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-center gap-4">
          <p className="text-xs text-white/80">MON-FRI 9AM-9PM | 786-580-0250</p>
          
          <div className="text-center">
            <span className="font-serif text-xl tracking-wider text-white"
                  style={{ textShadow: "0 1px 4px rgba(0,0,0,0.2)" }}>
              NailedxDorothy
            </span>
          </div>
          <div 
            className="w-24 h-[1px]"
            style={{
              background: "linear-gradient(90deg, transparent 0%, #a8a8a8 10%, #e8e8e8 25%, #ffffff 50%, #e8e8e8 75%, #a8a8a8 90%, transparent 100%)"
            }}
          />
          
          <nav className="flex flex-wrap justify-center gap-6">
            <a href="#about" className="text-xs uppercase tracking-wider transition-opacity text-white hover:text-white/70">
              About
            </a>
            <a href="#contact" className="text-xs uppercase tracking-wider transition-opacity text-white hover:text-white/70">
              Contact
            </a>
            <a href="#booking" className="text-xs uppercase tracking-wider transition-opacity text-white hover:text-white/70">
              Book
            </a>
          </nav>

          <div className="flex items-center gap-6">
            <a 
              href="https://instagram.com/NailedxDorothy" 
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity text-white hover:text-white/70"
              aria-label="Instagram"
            >
              <SiInstagram className="w-5 h-5" />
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
