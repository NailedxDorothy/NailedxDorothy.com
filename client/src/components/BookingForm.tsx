import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Check, CalendarDays, Clock, DollarSign } from "lucide-react";
import PaymentForm from "./PaymentForm";

const timeSlots = [
  "9:00 AM", "11:00 AM", "1:00 PM", "3:00 PM", "5:00 PM", "7:00 PM", "9:00 PM"
];

interface Service {
  id: string;
  name: string;
  price: number;
  category: string;
}

const services: Service[] = [
  { id: "regular-mani", name: "Regular Mani", price: 20, category: "Manicure" },
  { id: "gel-mani-basic", name: "Gel Mani (One Color/French)", price: 30, category: "Manicure" },
  { id: "gel-mani-design", name: "Gel Mani (Any Design)", price: 35, category: "Manicure" },
  { id: "luminary-basic", name: "Luminary (One Color/French)", price: 50, category: "Manicure" },
  { id: "luminary-design", name: "Luminary (Any Design)", price: 55, category: "Manicure" },
  { id: "apres-basic", name: "Apres S-L (One Color/French)", price: 55, category: "Manicure" },
  { id: "apres-design", name: "Apres S-L (Any Design)", price: 65, category: "Manicure" },
  { id: "acrylic-basic", name: "Acrylic S-L (One Color/French)", price: 65, category: "Manicure" },
  { id: "acrylic-design", name: "Acrylic S-L (Any Design)", price: 75, category: "Manicure" },
  { id: "regular-pedi", name: "Regular Pedi", price: 20, category: "Pedicure" },
  { id: "gel-pedi", name: "Gel Pedi", price: 30, category: "Pedicure" },
  { id: "gel-pedi-french", name: "Gel Pedi + French", price: 35, category: "Pedicure" },
  { id: "gel-extension-pedi", name: "Gel Extension Pedi (All Toes)", price: 55, category: "Pedicure" },
  { id: "xl-xxl", name: "XL-XXL Apres/Acrylic", price: 15, category: "Add-Ons" },
  { id: "cartoon", name: "Cartoon Designs", price: 15, category: "Add-Ons" },
  { id: "blinged", name: "Full Blinged Out Nails", price: 15, category: "Add-Ons" },
  { id: "3d-extreme", name: "Extreme 3D Nails", price: 15, category: "Add-Ons" },
  { id: "3d-pedi", name: "3D Flowers/Charms/Rhinestones on Pedi", price: 10, category: "Add-Ons" },
  { id: "pedi-mask", name: "Pedi Mask", price: 5, category: "Add-Ons" },
  { id: "pedi-mask-towels", name: "Pedi Mask + Hot Towels", price: 15, category: "Add-Ons" },
  { id: "acrylic-removal", name: "Acrylic Removal", price: 10, category: "Add-Ons" },
  { id: "luminary-removal", name: "Luminary Removal", price: 0, category: "Add-Ons" },
  { id: "apres-removal", name: "Apres Removal", price: 0, category: "Add-Ons" },
];

interface BookingFormProps {
  bookedSlots?: { date: string; time: string }[];
  blockedDates?: Date[];
  onBookingComplete?: (booking: { 
    name: string; 
    phone: string; 
    date: Date; 
    time: string;
    services: string[];
    total: number;
    deposit: number;
  }) => void;
}

export default function BookingForm({ 
  bookedSlots = [], 
  blockedDates = [],
  onBookingComplete 
}: BookingFormProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [step, setStep] = useState<"select" | "payment" | "success">("select");
  const [appointmentId, setAppointmentId] = useState<string | null>(null);

  const isSlotBooked = (time: string) => {
    if (!selectedDate) return false;
    const dateStr = selectedDate.toISOString().split('T')[0];
    return bookedSlots.some(slot => slot.date === dateStr && slot.time === time);
  };

  const isDateBlocked = (date: Date) => {
    return blockedDates.some(blocked => 
      blocked.toDateString() === date.toDateString()
    ) || date < new Date(new Date().setHours(0, 0, 0, 0));
  };

  const toggleService = (serviceId: string) => {
    setSelectedServices(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const calculateTotal = () => {
    return selectedServices.reduce((total, serviceId) => {
      const service = services.find(s => s.id === serviceId);
      return total + (service?.price || 0);
    }, 0);
  };

  const calculateDeposit = () => {
    return Math.ceil(calculateTotal() * 0.25);
  };

  const handleProceedToPayment = async () => {
    if (selectedDate && selectedTime && name && phone && selectedServices.length > 0) {
      try {
        const res = await fetch("/api/appointments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            phone,
            date: selectedDate.toISOString().split('T')[0],
            time: selectedTime,
            services: selectedServices,
            total: calculateTotal(),
            deposit: calculateDeposit(),
            depositPaid: false,
          }),
        });
        const appointment = await res.json();
        setAppointmentId(appointment.id);
        setStep("payment");
      } catch (error) {
        console.error("Failed to create appointment", error);
      }
    }
  };

  const handlePaymentSuccess = () => {
    onBookingComplete?.({ 
      name, 
      phone, 
      date: selectedDate!, 
      time: selectedTime,
      services: selectedServices,
      total: calculateTotal(),
      deposit: calculateDeposit()
    });
    setStep("success");
  };

  const handleReset = () => {
    setSelectedDate(undefined);
    setSelectedTime("");
    setSelectedServices([]);
    setName("");
    setPhone("");
    setStep("select");
  };

  const groupedServices = services.reduce((acc, service) => {
    if (!acc[service.category]) {
      acc[service.category] = [];
    }
    acc[service.category].push(service);
    return acc;
  }, {} as Record<string, Service[]>);

  if (step === "payment" && appointmentId) {
    return (
      <section id="booking" className="py-16 px-6">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-serif text-3xl font-semibold text-foreground mb-2">
              Complete Your Booking
            </h2>
            <p className="text-muted-foreground">
              Pay your 25% deposit to confirm your appointment
            </p>
          </div>
          <PaymentForm
            amount={calculateDeposit()}
            appointmentId={appointmentId}
            onSuccess={handlePaymentSuccess}
            onCancel={() => setStep("select")}
          />
        </div>
      </section>
    );
  }

  if (step === "success") {
    return (
      <section id="booking" className="py-16 px-6">
        <Card className="max-w-md mx-auto">
          <CardContent className="pt-8 pb-8 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-serif text-2xl font-semibold mb-2">Booking Confirmed!</h3>
            <p className="text-muted-foreground mb-6">
              Your appointment has been scheduled.
            </p>
            <div className="bg-muted/50 rounded-lg p-4 mb-6 text-left space-y-2">
              <div className="flex items-center gap-2">
                <CalendarDays className="w-4 h-4 text-muted-foreground" />
                <span>{selectedDate?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span>{selectedTime}</span>
              </div>
              <Separator className="my-2" />
              <div className="flex items-center justify-between">
                <span className="font-medium">Total:</span>
                <span>${calculateTotal()}</span>
              </div>
              <div className="flex items-center justify-between text-primary font-semibold">
                <span>Deposit Paid (25%):</span>
                <span>${calculateDeposit()}</span>
              </div>
            </div>
            <Button onClick={handleReset} data-testid="button-book-another">
              Book Another Appointment
            </Button>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section id="booking" className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl font-semibold text-foreground mb-4">
            Book Your Appointment
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Select your services, date and time below. A 25% deposit is required to confirm your booking.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Select Services</CardTitle>
              <CardDescription>Choose the services you'd like</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {Object.entries(groupedServices).map(([category, categoryServices]) => (
                <div key={category}>
                  <h4 className="font-semibold text-sm text-muted-foreground mb-3">{category}</h4>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {categoryServices.map((service) => (
                      <div
                        key={service.id}
                        className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                          selectedServices.includes(service.id) 
                            ? 'border-primary bg-primary/5' 
                            : 'hover:bg-muted/50'
                        }`}
                        onClick={() => toggleService(service.id)}
                        data-testid={`service-${service.id}`}
                      >
                        <div className="flex items-center gap-3">
                          <Checkbox 
                            checked={selectedServices.includes(service.id)}
                            onCheckedChange={() => toggleService(service.id)}
                            data-testid={`checkbox-${service.id}`}
                          />
                          <span className="text-sm">{service.name}</span>
                        </div>
                        <span className="text-sm font-medium text-primary">
                          {service.price === 0 ? "No Charge" : `$${service.price}`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <p className="text-xs text-muted-foreground">
                Note: Apres/Luminary Removal - No Charge
              </p>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarDays className="w-5 h-5" />
                  Date & Time
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => {
                    setSelectedDate(date);
                    setSelectedTime("");
                  }}
                  disabled={isDateBlocked}
                  className="rounded-md border"
                  data-testid="calendar-date-picker"
                />
                
                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {selectedDate 
                      ? `Available times for ${selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
                      : "Select a date first"
                    }
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {timeSlots.map((time) => {
                      const booked = isSlotBooked(time);
                      const isSelected = selectedTime === time;
                      return (
                        <Button
                          key={time}
                          variant={isSelected ? "default" : "outline"}
                          size="sm"
                          disabled={!selectedDate || booked}
                          onClick={() => setSelectedTime(time)}
                          className={`${booked ? "opacity-50 line-through" : ""}`}
                          data-testid={`button-time-${time.replace(/\s/g, '-')}`}
                        >
                          {time}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>

            {selectedServices.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="w-5 h-5" />
                    Order Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {selectedServices.map(serviceId => {
                    const service = services.find(s => s.id === serviceId);
                    return service ? (
                      <div key={serviceId} className="flex justify-between text-sm">
                        <span>{service.name}</span>
                        <span>${service.price}</span>
                      </div>
                    ) : null;
                  })}
                  <Separator />
                  <div className="flex justify-between font-medium">
                    <span>Total</span>
                    <span>${calculateTotal()}</span>
                  </div>
                  <div className="flex justify-between text-primary font-semibold">
                    <span>Deposit Required (25%)</span>
                    <span>${calculateDeposit()}</span>
                  </div>
                </CardContent>
              </Card>
            )}

            {selectedDate && selectedTime && selectedServices.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Your Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      data-testid="input-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      placeholder="Your phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      data-testid="input-phone"
                    />
                  </div>
                  <Button 
                    className="w-full" 
                    onClick={handleProceedToPayment}
                    disabled={!name || !phone}
                    data-testid="button-confirm-booking"
                  >
                    Pay ${calculateDeposit()} Deposit & Book
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    Remaining ${calculateTotal() - calculateDeposit()} due at appointment
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
