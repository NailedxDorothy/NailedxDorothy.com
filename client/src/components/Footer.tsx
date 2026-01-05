import { SiInstagram, SiTiktok } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-pink-50 dark:bg-pink-950/20 border-t border-pink-200 dark:border-pink-800 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center gap-6">
          <div className="text-center">
            <span className="font-serif text-2xl font-semibold text-foreground tracking-wider">
              NAILED BY DOROTHY
            </span>
            <p className="text-sm text-muted-foreground italic mt-1">
              Nail Artistry by Dorothy
            </p>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-6">
            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors text-sm uppercase tracking-wide">
              About
            </a>
            <a href="#work" className="text-muted-foreground hover:text-foreground transition-colors text-sm uppercase tracking-wide">
              Work
            </a>
            <a href="#booking" className="text-muted-foreground hover:text-foreground transition-colors text-sm uppercase tracking-wide">
              Book
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors text-sm uppercase tracking-wide">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-6">
            <a 
              href="#" 
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Instagram"
            >
              <SiInstagram className="w-5 h-5" />
            </a>
            <a 
              href="#" 
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="TikTok"
            >
              <SiTiktok className="w-5 h-5" />
            </a>
          </div>

          <p className="text-sm text-muted-foreground">
            {new Date().getFullYear()} Nailed by Dorothy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
