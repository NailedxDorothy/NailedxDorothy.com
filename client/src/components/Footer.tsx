import { SiInstagram } from "react-icons/si";

export default function Footer() {
  return (
    <footer 
      className="py-10 px-6"
      style={{ background: "#f5f0ec", borderTop: "1px solid #d4c4b4" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-center gap-4">
          <p className="text-xs" style={{ color: "#8a7a6a" }}>MON-FRI 9AM-9PM | 786-580-0250</p>
          
          <div className="text-center">
            <span className="font-serif text-xl tracking-wider" style={{ color: "#b8967a" }}>
              NailedxDorothy
            </span>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-6">
            <a href="#about" className="text-xs uppercase tracking-wider transition-opacity hover:opacity-70" style={{ color: "#8a7a6a" }}>
              About
            </a>
            <a href="#contact" className="text-xs uppercase tracking-wider transition-opacity hover:opacity-70" style={{ color: "#8a7a6a" }}>
              Contact
            </a>
            <a href="#booking" className="text-xs uppercase tracking-wider transition-opacity hover:opacity-70" style={{ color: "#8a7a6a" }}>
              Book
            </a>
          </nav>

          <div className="flex items-center gap-6">
            <a 
              href="https://instagram.com/NailedxDorothy" 
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-70"
              aria-label="Instagram"
              style={{ color: "#b8967a" }}
            >
              <SiInstagram className="w-5 h-5" />
            </a>
          </div>

          <p className="text-xs" style={{ color: "#8a7a6a" }}>
            {new Date().getFullYear()} NailedxDorothy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
