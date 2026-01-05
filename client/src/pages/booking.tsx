import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import BookingForm from "@/components/BookingForm";
import { queryClient } from "@/lib/queryClient";
import type { Appointment, BlockedSlot } from "@shared/schema";

export default function BookingPage() {
  const { data: appointments = [] } = useQuery<Appointment[]>({
    queryKey: ["/api/appointments"],
  });

  const { data: blockedSlots = [] } = useQuery<BlockedSlot[]>({
    queryKey: ["/api/blocked-slots"],
  });

  const handleBookingComplete = () => {
    queryClient.invalidateQueries({ queryKey: ["/api/appointments"] });
  };

  const bookedSlots = appointments.map(a => ({ date: a.date, time: a.time }));
  
  const allBlockedSlots = blockedSlots.map(s => ({ date: s.date, time: s.time }));
  const uniqueDates = Array.from(new Set(allBlockedSlots.map(s => s.date)));
  const blockedDates = uniqueDates
    .filter(date => {
      const slotsForDate = allBlockedSlots.filter(s => s.date === date);
      return slotsForDate.length >= 7;
    })
    .map(date => new Date(date));

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Link href="/">
          <a className="inline-flex items-center gap-2 text-white hover:text-white/70 transition-colors mb-6" data-testid="link-back-home">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Home</span>
          </a>
        </Link>
        
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-white mb-2">
            Book Your Appointment
          </h1>
          <p className="text-white/80 text-sm">
            Select your services and choose a time that works for you
          </p>
        </div>
        
        <BookingForm 
          bookedSlots={bookedSlots}
          blockedDates={blockedDates}
          onBookingComplete={handleBookingComplete}
        />
      </div>
    </div>
  );
}
