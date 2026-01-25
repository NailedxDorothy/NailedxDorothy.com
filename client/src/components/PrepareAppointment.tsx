const rules = [
  "NO EXTRA GUESTS",
  "NO KIDS",
  "NO PETS",
  "BOOK YOUR SOAK OFF IF NEEDED"
];

export default function PrepareAppointment() {
  return (
    <section className="py-16 px-6" style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}>
      <div className="max-w-2xl mx-auto">
        <h2 className="font-serif text-2xl md:text-3xl tracking-wide text-center mb-10 text-white"
            style={{ textShadow: "0 2px 8px rgba(0,0,0,0.2)" }}>
          PREPARE FOR YOUR APPOINTMENT
        </h2>
        <div 
          className="w-32 md:w-48 h-[2px] mx-auto mb-10"
          style={{
            background: "linear-gradient(90deg, transparent 0%, #a8a8a8 10%, #e8e8e8 25%, #ffffff 50%, #e8e8e8 75%, #a8a8a8 90%, transparent 100%)",
            boxShadow: "0 0 8px rgba(255,255,255,0.5)"
          }}
        />
        
        <div className="flex flex-col gap-3">
          {rules.map((rule, index) => (
            <div 
              key={index}
              className="py-3 px-6 text-center"
              style={{
                background: "linear-gradient(135deg, #a8a8a8 0%, #e8e8e8 15%, #ffffff 30%, #f0f0f0 45%, #d0d0d0 55%, #ffffff 70%, #c0c0c0 85%, #a8a8a8 100%)",
                boxShadow: "0 2px 8px rgba(192, 192, 192, 0.4)"
              }}
            >
              <p className="text-sm tracking-wider font-medium"
                 style={{ color: "#d4a5c4" }}>
                {rule}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
