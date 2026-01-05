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
    <section className="py-16 px-6" style={{ background: "linear-gradient(to bottom, #fdf8f9 0%, #fff 100%)" }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div 
            className="inline-block px-10 py-3 rounded-full mb-8"
            style={{
              background: "linear-gradient(135deg, #d8d8d8 0%, #f0f0f0 20%, #ffffff 40%, #c8c8c8 60%, #b0b0b0 80%, #d8d8d8 100%)",
              boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
            }}
          >
            <p className="font-serif text-lg tracking-[0.15em] text-gray-700 font-medium">
              NAILED BY DOROTHY MARCHICS
            </p>
            <p className="text-xs text-gray-500 italic mt-1">
              Nail Artistry by Dorothy Marchics
            </p>
          </div>
        </div>
        
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-800 text-center mb-4">
          POLICIES
        </h2>
        <div 
          className="w-24 h-1 mx-auto mb-12"
          style={{
            background: "linear-gradient(90deg, #c0c0c0 0%, #e0e0e0 50%, #c0c0c0 100%)"
          }}
        />
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {policies.map((policy, index) => (
            <div 
              key={index}
              className="text-center p-4"
            >
              <policy.icon className="w-6 h-6 mx-auto mb-3 text-gray-400" strokeWidth={1.5} />
              <h3 className="font-serif text-sm font-semibold text-gray-700 mb-2 tracking-wider">
                {policy.title}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                {policy.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12 pt-8 border-t border-gray-200">
          <p className="font-serif text-base text-gray-700 tracking-wider">NAILED BY DOROTHY MARCHICS</p>
          <p className="text-xs text-gray-500 italic mt-1">Nail Artistry by Dorothy Marchics</p>
          <p className="text-xs text-gray-400 mt-2">MON-FRI 9AM-9PM | 123-456-7890</p>
        </div>
      </div>
    </section>
  );
}
