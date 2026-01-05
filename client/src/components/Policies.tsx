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
    <section className="py-16 px-6" style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div 
            className="inline-block px-10 py-3 rounded-full mb-8"
            style={{
              background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
              boxShadow: "0 4px 15px rgba(192, 192, 192, 0.4), inset 0 1px 0 rgba(255,255,255,0.9)"
            }}
          >
            <p className="font-serif text-lg tracking-[0.15em] font-semibold"
               style={{ color: "#d4a5c4" }}>
              NailedxDorothy
            </p>
          </div>
        </div>
        
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-white text-center mb-4">
          POLICIES
        </h2>
        <div 
          className="w-32 md:w-48 h-[2px] mx-auto mb-12"
          style={{
            background: "linear-gradient(90deg, transparent 0%, #a8a8a8 10%, #e8e8e8 25%, #ffffff 50%, #e8e8e8 75%, #a8a8a8 90%, transparent 100%)",
            boxShadow: "0 0 8px rgba(255,255,255,0.5)"
          }}
        />
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {policies.map((policy, index) => (
            <div 
              key={index}
              className="text-center p-4"
            >
              <policy.icon className="w-6 h-6 mx-auto mb-3 text-white" strokeWidth={1.5} />
              <h3 className="font-serif text-sm font-semibold text-white mb-2 tracking-wider">
                {policy.title}
              </h3>
              <div 
                className="w-16 h-[1px] mx-auto mb-3"
                style={{
                  background: "linear-gradient(90deg, transparent 0%, #a8a8a8 10%, #e8e8e8 25%, #ffffff 50%, #e8e8e8 75%, #a8a8a8 90%, transparent 100%)",
                  boxShadow: "0 0 4px rgba(255,255,255,0.4)"
                }}
              />
              <p className="text-xs text-white/90 leading-relaxed">
                {policy.description}
              </p>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
