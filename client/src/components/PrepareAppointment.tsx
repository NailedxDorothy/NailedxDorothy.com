const rules = [
  "NO EXTRA GUESTS",
  "NO KIDS",
  "NO PETS",
  "NAIL ART IS REQUIRED",
  "BOOK YOUR SOAK OFF IF NEEDED"
];

export default function PrepareAppointment() {
  return (
    <section className="py-16 px-6" style={{ background: "#fdf8f9" }}>
      <div className="max-w-2xl mx-auto">
        <h2 className="font-serif text-2xl md:text-3xl tracking-wide text-center mb-10"
            style={{ color: "#2a2a2a" }}>
          PREPARE FOR YOUR APPOINTMENT
        </h2>
        
        <div className="flex flex-col gap-3">
          {rules.map((rule, index) => (
            <div 
              key={index}
              className="py-3 px-6 text-center"
              style={{
                border: "1px solid #d4c4b4",
                background: "#fdfcfb"
              }}
            >
              <p className="text-sm tracking-wider font-medium"
                 style={{ color: "#2a2a2a" }}>
                {rule}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
