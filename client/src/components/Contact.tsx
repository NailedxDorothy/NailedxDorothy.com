import { Phone, MapPin, Mail, Clock } from "lucide-react";
import { SiInstagram, SiTiktok } from "react-icons/si";

export default function Contact() {
  return (
    <section className="py-20 px-6 bg-pink-200 dark:bg-pink-900/40">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-12">
          CONTACT
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="flex items-center justify-center gap-3">
            <Phone className="w-5 h-5 text-gray-500" />
            <span className="text-foreground">123-456-7890</span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <Mail className="w-5 h-5 text-gray-500" />
            <span className="text-foreground">info@nailedbydorothy.com</span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <MapPin className="w-5 h-5 text-gray-500" />
            <span className="text-foreground">Los Angeles, CA</span>
          </div>
          <div className="flex items-center justify-center gap-3">
            <Clock className="w-5 h-5 text-gray-500" />
            <span className="text-foreground">Mon-Fri 9AM-9PM</span>
          </div>
        </div>
        
        <div className="flex items-center justify-center gap-6 mb-12">
          <a 
            href="#" 
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-instagram"
          >
            <SiInstagram className="w-5 h-5" />
            <span>@nailedbydorothy</span>
          </a>
          <a 
            href="#" 
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-tiktok"
          >
            <SiTiktok className="w-5 h-5" />
            <span>@nailedbydorothy</span>
          </a>
        </div>
      </div>
    </section>
  );
}
