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
    <header className="sticky top-0 z-50" style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-serif text-lg tracking-wider text-white"
                  style={{ textShadow: "0 1px 4px rgba(0,0,0,0.2)" }}>
              NailedxDorothy
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#about" className="text-xs uppercase tracking-widest transition-colors text-white hover:text-white/70" data-testid="link-about">
              About
            </a>
            <a href="#contact" className="text-xs uppercase tracking-widest transition-colors text-white hover:text-white/70" data-testid="link-contact">
              Contact
            </a>
            <button onClick={onBookNow} className="text-xs uppercase tracking-widest transition-colors text-white hover:text-white/70" data-testid="link-booking">
              Book
            </button>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {isAdmin && (
              <Button variant="outline" size="sm" onClick={onAdminClick} data-testid="button-admin"
                      className="border-white/50 text-white hover:bg-white/10">
                Admin
              </Button>
            )}
            <button 
              onClick={onBookNow} 
              data-testid="button-book-now"
              className="px-6 py-2 text-xs tracking-wider font-medium transition-transform hover:scale-[1.02]"
              style={{
                background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                color: "#d4a5c4",
                boxShadow: "0 2px 10px rgba(192, 192, 192, 0.4)"
              }}
            >
              BOOK NOW
            </button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-white hover:text-white/70"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 space-y-3 mt-2 p-4 rounded-lg"
               style={{ background: "rgba(255,255,255,0.95)" }}>
            <a href="#about" className="block py-2 text-sm text-gray-600" data-testid="link-about-mobile">
              About
            </a>
            <a href="#contact" className="block py-2 text-sm text-gray-600" data-testid="link-contact-mobile">
              Contact
            </a>
            <button onClick={onBookNow} className="block py-2 text-sm w-full text-left text-gray-600" data-testid="link-booking-mobile">
              Book
            </button>
            {isAdmin && (
              <Button variant="outline" className="w-full" onClick={onAdminClick} data-testid="button-admin-mobile">
                Admin Dashboard
              </Button>
            )}
            <button 
              className="w-full mt-2 py-2 text-sm tracking-wider"
              onClick={onBookNow} 
              data-testid="button-book-now-mobile"
              style={{ 
                background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                color: "#d4a5c4"
              }}
            >
              BOOK NOW
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
