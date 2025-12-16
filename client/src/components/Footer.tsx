import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-muted/50 border-t py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="font-serif text-xl font-semibold">NailedxDorothy</span>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-6">
            <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              Services
            </a>
            <a href="#gallery" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              Gallery
            </a>
            <a href="#booking" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              Book Now
            </a>
          </nav>

          <p className="text-sm text-muted-foreground">
            {new Date().getFullYear()} NailedxDorothy
          </p>
        </div>
      </div>
    </footer>
  );
}
