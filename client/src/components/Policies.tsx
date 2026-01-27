import { X, CreditCard, Calendar, Clock } from "lucide-react";

const policies = [
  {
    icon: X,
    title: "CANCELLATION",
    lines: [
      "A 24 hour notice is required in order to reschedule with the same deposit."
    ]
  },
  {
    icon: Clock,
    title: "LATE ARRIVALS",
    lines: [
      "After 10 minutes depending on the schedule I would only be able to do 1 service if booked (mani + pedi) or both without designs"
    ]
  },
  {
    icon: Calendar,
    title: "APPOINTMENTS",
    lines: [
      "Bookings are opened 2 weeks at a time.",
      "Please be sure to include the desired tier level add on so I can ensure I am able to provide the requested service. Also foreign soak off add on if needed. (I do not work on foreign nails)",
      "Home based, 2 minutes from Zoo Miami",
      "1 guest is allowed with notice"
    ]
  },
  {
    icon: CreditCard,
    title: "PAYMENTS",
    lines: [
      "A $20 Deposit is required for every appointment Zelle/Apple Cash: 786-580-0250",
      "Please upload a screenshot of your deposit confirmation on the final booking page to secure your appointment. Appointments without proof of deposit will not be accepted.",
      "Remaining balance can be paid through cash/ zelle/ Apple Cash"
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
