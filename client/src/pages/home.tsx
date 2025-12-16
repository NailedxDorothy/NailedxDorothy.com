import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import NailGallery from "@/components/NailGallery";
import BookingForm from "@/components/BookingForm";
import AdminDashboard from "@/components/AdminDashboard";
import Footer from "@/components/Footer";

interface Appointment {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
}

interface BlockedSlot {
  date: string;
  time: string;
}

export default function Home() {
  const [showAdmin, setShowAdmin] = useState(false);
  // todo: remove mock functionality - replace with API calls
  const [appointments, setAppointments] = useState<Appointment[]>([
    { id: '1', name: 'Sarah Johnson', phone: '555-0123', date: new Date().toISOString().split('T')[0], time: '10:00 AM' },
    { id: '2', name: 'Emily Davis', phone: '555-0456', date: new Date().toISOString().split('T')[0], time: '2:00 PM' },
  ]);
  const [blockedSlots, setBlockedSlots] = useState<BlockedSlot[]>([]);

  const handleBooking = (booking: { name: string; phone: string; date: Date; time: string }) => {
    const newAppointment: Appointment = {
      id: Date.now().toString(),
      name: booking.name,
      phone: booking.phone,
      date: booking.date.toISOString().split('T')[0],
      time: booking.time,
    };
    setAppointments([...appointments, newAppointment]);
  };

  const handleBlockSlot = (date: string, time: string) => {
    if (!blockedSlots.some(s => s.date === date && s.time === time)) {
      setBlockedSlots([...blockedSlots, { date, time }]);
    }
  };

  const handleUnblockSlot = (date: string, time: string) => {
    setBlockedSlots(blockedSlots.filter(s => !(s.date === date && s.time === time)));
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments(appointments.filter(a => a.id !== id));
  };

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (showAdmin) {
    return (
      <AdminDashboard
        appointments={appointments}
        blockedSlots={blockedSlots}
        onBack={() => setShowAdmin(false)}
        onBlockSlot={handleBlockSlot}
        onUnblockSlot={handleUnblockSlot}
        onCancelAppointment={handleCancelAppointment}
      />
    );
  }

  const bookedSlots = appointments.map(a => ({ date: a.date, time: a.time }));
  const blockedDates = blockedSlots
    .filter((slot, index, self) => 
      self.filter(s => s.date === slot.date).length === 9
    )
    .map(slot => new Date(slot.date));

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onBookNow={scrollToBooking} 
        onAdminClick={() => setShowAdmin(true)}
        isAdmin={true}
      />
      <Hero onBookNow={scrollToBooking} />
      <Services />
      <BookingForm 
        bookedSlots={bookedSlots}
        blockedDates={blockedDates}
        onBookingComplete={handleBooking}
      />
      <NailGallery />
      <Footer />
    </div>
  );
}
