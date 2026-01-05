import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MeetDorothy from "@/components/MeetDorothy";
import DorothysWork from "@/components/DorothysWork";
import BookingForm from "@/components/BookingForm";
import Contact from "@/components/Contact";
import Policies from "@/components/Policies";
import AdminDashboard from "@/components/AdminDashboard";
import Footer from "@/components/Footer";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Appointment, BlockedSlot } from "@shared/schema";

export default function Home() {
  const [showAdmin, setShowAdmin] = useState(false);

  const { data: appointments = [] } = useQuery<Appointment[]>({
    queryKey: ["/api/appointments"],
  });

  const { data: blockedSlots = [] } = useQuery<BlockedSlot[]>({
    queryKey: ["/api/blocked-slots"],
  });

  const createAppointmentMutation = useMutation({
    mutationFn: async (data: {
      name: string;
      phone: string;
      date: string;
      time: string;
      services: string[];
      total: number;
      deposit: number;
    }) => {
      const res = await apiRequest("POST", "/api/appointments", {
        ...data,
        depositPaid: false,
      });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/appointments"] });
    },
  });

  const deleteAppointmentMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/appointments/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/appointments"] });
    },
  });

  const blockSlotMutation = useMutation({
    mutationFn: async (data: { date: string; time: string }) => {
      const res = await apiRequest("POST", "/api/blocked-slots", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/blocked-slots"] });
    },
  });

  const unblockSlotMutation = useMutation({
    mutationFn: async (data: { date: string; time: string }) => {
      await apiRequest("DELETE", "/api/blocked-slots", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/blocked-slots"] });
    },
  });

  const handleBooking = (booking: { 
    name: string; 
    phone: string; 
    date: Date; 
    time: string;
    services: string[];
    total: number;
    deposit: number;
  }) => {
    createAppointmentMutation.mutate({
      name: booking.name,
      phone: booking.phone,
      date: booking.date.toISOString().split('T')[0],
      time: booking.time,
      services: booking.services,
      total: booking.total,
      deposit: booking.deposit,
    });
  };

  const handleBlockSlot = (date: string, time: string) => {
    blockSlotMutation.mutate({ date, time });
  };

  const handleUnblockSlot = (date: string, time: string) => {
    unblockSlotMutation.mutate({ date, time });
  };

  const handleCancelAppointment = (id: string) => {
    deleteAppointmentMutation.mutate(id);
  };

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (showAdmin) {
    const adminAppointments = appointments.map(apt => ({
      id: apt.id,
      name: apt.name,
      phone: apt.phone,
      date: apt.date,
      time: apt.time,
    }));

    const adminBlockedSlots = blockedSlots.map(slot => ({
      date: slot.date,
      time: slot.time,
    }));

    return (
      <AdminDashboard
        appointments={adminAppointments}
        blockedSlots={adminBlockedSlots}
        onBack={() => setShowAdmin(false)}
        onBlockSlot={handleBlockSlot}
        onUnblockSlot={handleUnblockSlot}
        onCancelAppointment={handleCancelAppointment}
      />
    );
  }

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
    <div className="min-h-screen bg-background">
      <Header 
        onBookNow={scrollToBooking} 
        onAdminClick={() => setShowAdmin(true)}
        isAdmin={true}
      />
      <Hero onBookNow={scrollToBooking} />
      <section id="about">
        <MeetDorothy />
      </section>
      <section id="work">
        <DorothysWork />
      </section>
      <BookingForm 
        bookedSlots={bookedSlots}
        blockedDates={blockedDates}
        onBookingComplete={handleBooking}
      />
      <section id="contact">
        <Contact />
      </section>
      <Policies />
      <Footer />
    </div>
  );
}
