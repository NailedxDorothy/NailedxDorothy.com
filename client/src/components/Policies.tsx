import { CreditCard, Clock, CalendarX, Users, RefreshCw, Calendar } from "lucide-react";

const policies = [
  {
    icon: CreditCard,
    title: "PAYMENTS",
    description: "A 25% deposit is required to secure your appointment. Remaining balance due at appointment."
  },
  {
    icon: Clock,
    title: "TARDINESS",
    description: "Please arrive on time. Late arrivals may result in shortened appointment time or rescheduling."
  },
  {
    icon: Users,
    title: "CLIENTS",
    description: "All clients welcome. Minors must be accompanied by a parent or guardian."
  },
  {
    icon: Calendar,
    title: "AVAILABILITY",
    description: "Appointments available Monday through Friday, 9AM to 9PM. Book in advance for best availability."
  },
  {
    icon: CalendarX,
    title: "CANCELLATIONS",
    description: "24-hour notice required for cancellations. Late cancellations forfeit the deposit."
  },
  {
    icon: RefreshCw,
    title: "REFUNDS",
    description: "Deposits are non-refundable for no-shows or late cancellations."
  }
];

export default function Policies() {
  return (
    <section className="py-20 px-6 bg-pink-100 dark:bg-pink-950/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 dark:from-gray-600 dark:via-gray-500 dark:to-gray-600 px-12 py-4 rounded-full mb-8">
            <p className="font-serif text-xl tracking-widest text-gray-700 dark:text-gray-200">
              NAILED BY DOROTHY
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-300 italic">
              Nail Artistry by Dorothy
            </p>
          </div>
          <p className="text-sm text-muted-foreground">MON-FRI 9AM-9PM | 123-456-7890</p>
        </div>
        
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground text-center mb-4">
          POLICIES
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-gray-300 via-gray-400 to-gray-300 mx-auto mb-12" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {policies.map((policy, index) => (
            <div 
              key={index}
              className="text-center p-6"
            >
              <policy.icon className="w-8 h-8 mx-auto mb-4 text-gray-500" />
              <h3 className="font-serif text-lg font-semibold text-foreground mb-3">
                {policy.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {policy.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16 pt-8 border-t border-gray-300/50">
          <p className="font-serif text-lg text-foreground mb-2">NAILED BY DOROTHY</p>
          <p className="text-sm text-muted-foreground italic">Nail Artistry by Dorothy</p>
          <p className="text-xs text-muted-foreground mt-2">MON-FRI 9AM-9PM | 123-456-7890</p>
        </div>
      </div>
    </section>
  );
}
