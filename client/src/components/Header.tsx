import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Sparkles } from "lucide-react";

interface HeaderProps {
  onBookNow?: () => void;
  onAdminClick?: () => void;
  isAdmin?: boolean;
}

export default function Header({ onBookNow, onAdminClick, isAdmin = false }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="font-serif text-2xl font-semibold text-foreground">
              NailedxDorothy
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-services">
              Services
            </a>
            <a href="#gallery" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-gallery">
              Gallery
            </a>
            <a href="#booking" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-booking">
              Book Now
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {isAdmin && (
              <Button variant="outline" onClick={onAdminClick} data-testid="button-admin">
                Admin Dashboard
              </Button>
            )}
            <Button onClick={onBookNow} data-testid="button-book-now">
              Book Appointment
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
          <div className="md:hidden pt-4 pb-2 space-y-3">
            <a href="#services" className="block py-2 text-muted-foreground hover:text-foreground" data-testid="link-services-mobile">
              Services
            </a>
            <a href="#gallery" className="block py-2 text-muted-foreground hover:text-foreground" data-testid="link-gallery-mobile">
              Gallery
            </a>
            <a href="#booking" className="block py-2 text-muted-foreground hover:text-foreground" data-testid="link-booking-mobile">
              Book Now
            </a>
            <Button className="w-full mt-2" onClick={onBookNow} data-testid="button-book-now-mobile">
              Book Appointment
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
