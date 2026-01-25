import { X, CreditCard, Calendar, Clock } from "lucide-react";

const policies = [
  {
    icon: X,
    title: "CANCELLATION",
    lines: [
      "Cancellations/No-shows less than 24 hours prior to appointment will result in losing your deposit.",
      "No show = will automatically be charged 100% for the full service."
    ]
  },
  {
    icon: CreditCard,
    title: "PAYMENTS",
    lines: [
      "All deposits for appointments are non-refundable.",
      "You can only reschedule with the same deposit once.",
      "We accept Cash, Card, or Zelle."
    ]
  },
  {
    icon: Calendar,
    title: "APPOINTMENTS",
    lines: [
      "I open the booking link at the end of the month, then close it once it's fully booked.",
      "Don't forget to book your nail art level and soak off as an add on."
    ]
  },
  {
    icon: Clock,
    title: "LATE ARRIVALS",
    lines: [
      "If you are running late, please contact me. We offer a 15 min grace period for late arrivals.",
      "Late Fee: $30 after 5 mins if I can still take you."
    ]
  }
];

export default function Policies() {
  return (
    <section className="py-16 px-6" style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl tracking-wide mb-2 italic text-white"
              style={{ fontFamily: "'Georgia', 'Times New Roman', cursive", textShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
            Booking Policies
          </h2>
          <div 
            className="w-32 md:w-48 h-[2px] mx-auto mt-4"
            style={{
              background: "linear-gradient(90deg, transparent 0%, #a8a8a8 10%, #e8e8e8 25%, #ffffff 50%, #e8e8e8 75%, #a8a8a8 90%, transparent 100%)",
              boxShadow: "0 0 8px rgba(255,255,255,0.5)"
            }}
          />
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {policies.map((policy, index) => (
            <div 
              key={index}
              className="text-center"
            >
              <div 
                className="w-16 h-16 md:w-20 md:h-20 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                  boxShadow: "0 2px 8px rgba(192, 192, 192, 0.4)"
                }}
              >
                <policy.icon className="w-6 h-6 md:w-8 md:h-8 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xs font-semibold mb-3 tracking-wider text-white">
                {policy.title}
              </h3>
              {policy.lines.map((line, lineIndex) => (
                <p key={lineIndex} className="text-[10px] md:text-xs leading-relaxed mb-2 text-white/90">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
