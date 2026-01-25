import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

interface HeaderProps {
  onBookNow?: () => void;
  onAdminClick?: () => void;
  isAdmin?: boolean;
}

export default function Header({ onBookNow, onAdminClick, isAdmin = false }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50" style={{ background: "#fdf8f9" }}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-serif text-lg tracking-wider" style={{ color: "#b8967a" }}>
              NailedxDorothy
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#about" className="text-xs uppercase tracking-widest transition-colors hover:opacity-70" style={{ color: "#8a7a6a" }} data-testid="link-about">
              About
            </a>
            <a href="#contact" className="text-xs uppercase tracking-widest transition-colors hover:opacity-70" style={{ color: "#8a7a6a" }} data-testid="link-contact">
              Contact
            </a>
            <button onClick={onBookNow} className="text-xs uppercase tracking-widest transition-colors hover:opacity-70" style={{ color: "#8a7a6a" }} data-testid="link-booking">
              Book
            </button>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {isAdmin && (
              <Button variant="outline" size="sm" onClick={onAdminClick} data-testid="button-admin"
                      style={{ borderColor: "#d4c4b4", color: "#8a7a6a" }}>
                Admin
              </Button>
            )}
            <button 
              onClick={onBookNow} 
              data-testid="button-book-now"
              className="px-6 py-2 text-xs tracking-wider font-medium transition-transform hover:scale-[1.02]"
              style={{
                background: "#b8967a",
                color: "#fff"
              }}
            >
              BOOK NOW
            </button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            style={{ color: "#8a7a6a" }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 space-y-3 mt-2 p-4" style={{ background: "#fdfcfb", border: "1px solid #d4c4b4" }}>
            <a href="#about" className="block py-2 text-sm" style={{ color: "#8a7a6a" }} data-testid="link-about-mobile">
              About
            </a>
            <a href="#contact" className="block py-2 text-sm" style={{ color: "#8a7a6a" }} data-testid="link-contact-mobile">
              Contact
            </a>
            <button onClick={onBookNow} className="block py-2 text-sm w-full text-left" style={{ color: "#8a7a6a" }} data-testid="link-booking-mobile">
              Book
            </button>
            {isAdmin && (
              <Button variant="outline" className="w-full" onClick={onAdminClick} style={{ borderColor: "#d4c4b4", color: "#8a7a6a" }} data-testid="button-admin-mobile">
                Admin Dashboard
              </Button>
            )}
            <button 
              className="w-full mt-2 py-2 text-sm tracking-wider"
              onClick={onBookNow} 
              data-testid="button-book-now-mobile"
              style={{ background: "#b8967a", color: "#fff" }}
            >
              BOOK NOW
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
