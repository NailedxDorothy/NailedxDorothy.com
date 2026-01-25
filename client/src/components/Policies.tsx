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
    <section className="py-16 px-6" style={{ background: "#fdf8f9" }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl tracking-wide mb-2">
            <span className="italic" style={{ color: "#c9a87a", fontFamily: "'Georgia', 'Times New Roman', cursive" }}>Booking </span>
            <span className="italic" style={{ color: "#c9a87a", fontFamily: "'Georgia', 'Times New Roman', cursive" }}>Policies</span>
          </h2>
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
                  background: "linear-gradient(180deg, #faf7f5 0%, #f0ebe7 100%)",
                  border: "2px solid #d4c4b4",
                  boxShadow: "0 2px 8px rgba(180, 160, 140, 0.15)"
                }}
              >
                <policy.icon className="w-6 h-6 md:w-8 md:h-8" style={{ color: "#b8967a" }} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xs font-semibold mb-3 tracking-wider"
                  style={{ color: "#b8967a" }}>
                {policy.title}
              </h3>
              {policy.lines.map((line, lineIndex) => (
                <p key={lineIndex} className="text-[10px] md:text-xs leading-relaxed mb-2"
                   style={{ color: "#8a7a6a" }}>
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
