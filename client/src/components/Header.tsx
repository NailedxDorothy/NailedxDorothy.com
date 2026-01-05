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
    <header className="absolute top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-serif text-sm md:text-base tracking-wider drop-shadow-md"
                  style={{
                    background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 20%, #ffffff 40%, #d0d0d0 60%, #ffffff 80%, #c0c0c0 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text"
                  }}>
              Dorothy Marchics Your Trusted Artist
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#about" className="text-gray-500 hover:text-gray-700 transition-colors text-xs uppercase tracking-widest" data-testid="link-about">
              About
            </a>
            <a href="#contact" className="text-gray-500 hover:text-gray-700 transition-colors text-xs uppercase tracking-widest" data-testid="link-contact">
              Contact
            </a>
            <a href="#booking" className="text-gray-500 hover:text-gray-700 transition-colors text-xs uppercase tracking-widest" data-testid="link-booking">
              Book
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {isAdmin && (
              <Button variant="outline" size="sm" onClick={onAdminClick} data-testid="button-admin">
                Admin
              </Button>
            )}
            <Button 
              size="sm" 
              onClick={onBookNow} 
              data-testid="button-book-now"
              className="bg-gray-800 hover:bg-gray-700 text-white"
            >
              Book Now
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 space-y-3 bg-white/95 backdrop-blur rounded-lg mt-2 p-4 shadow-lg">
            <a href="#about" className="block py-2 text-gray-600 hover:text-gray-800 text-sm" data-testid="link-about-mobile">
              About
            </a>
            <a href="#contact" className="block py-2 text-gray-600 hover:text-gray-800 text-sm" data-testid="link-contact-mobile">
              Contact
            </a>
            <a href="#booking" className="block py-2 text-gray-600 hover:text-gray-800 text-sm" data-testid="link-booking-mobile">
              Book
            </a>
            {isAdmin && (
              <Button variant="outline" className="w-full" onClick={onAdminClick} data-testid="button-admin-mobile">
                Admin Dashboard
              </Button>
            )}
            <Button className="w-full mt-2 bg-gray-800 hover:bg-gray-700" onClick={onBookNow} data-testid="button-book-now-mobile">
              Book Now
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
