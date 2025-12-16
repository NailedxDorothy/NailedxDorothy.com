import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Heart, Gem } from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "Classic Manicure",
    description: "Clean, shape, and polish for a timeless elegant look",
  },
  {
    icon: Heart,
    title: "Gel Nails",
    description: "Long-lasting gel polish that stays perfect for weeks",
  },
  {
    icon: Gem,
    title: "Nail Art",
    description: "Custom designs from French tips to intricate patterns",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl font-semibold text-foreground mb-4">
            Services
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Professional nail care tailored to your style
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="text-center hover-elevate" data-testid={`service-card-${index}`}>
              <CardContent className="pt-8 pb-6">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
