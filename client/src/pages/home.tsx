import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Policies from "@/components/Policies";
import MeetDorothy from "@/components/MeetDorothy";
import PrepareAppointment from "@/components/PrepareAppointment";
import NailArtLevels from "@/components/NailArtLevels";
import TagUs from "@/components/TagUs";
import BookAppointment from "@/components/BookAppointment";
import Contact from "@/components/Contact";
import AdminDashboard from "@/components/AdminDashboard";
import Footer from "@/components/Footer";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Appointment, BlockedSlot } from "@shared/schema";

export default function Home() {
  const [showAdmin, setShowAdmin] = useState(false);
  const [, setLocation] = useLocation();

  const { data: appointments = [] } = useQuery<Appointment[]>({
    queryKey: ["/api/appointments"],
  });

  const { data: blockedSlots = [] } = useQuery<BlockedSlot[]>({
    queryKey: ["/api/blocked-slots"],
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

  const handleBlockSlot = (date: string, time: string) => {
    blockSlotMutation.mutate({ date, time });
  };

  const handleUnblockSlot = (date: string, time: string) => {
    unblockSlotMutation.mutate({ date, time });
  };

  const handleCancelAppointment = (id: string) => {
    deleteAppointmentMutation.mutate(id);
  };

  const goToBooking = () => {
    window.open('https://NailedxDorothy.as.me/', '_blank');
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

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(180deg, #f8c8d8 0%, #f0b8c8 100%)" }}>
      <Header 
        onBookNow={goToBooking} 
        onAdminClick={() => setShowAdmin(true)}
        isAdmin={true}
      />
      <Hero onBookNow={goToBooking} />
      <Policies />
      <section id="about">
        <MeetDorothy />
      </section>
      <PrepareAppointment />
      <NailArtLevels />
      <TagUs onBookNow={goToBooking} />
      <BookAppointment />
      <section id="contact">
        <Contact onBookNow={goToBooking} />
      </section>
      <Footer />
    </div>
  );
}
