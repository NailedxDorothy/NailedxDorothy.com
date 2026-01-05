import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, CalendarDays, Clock, DollarSign, Layers } from "lucide-react";
import PaymentForm from "./PaymentForm";

const timeSlots = [
  "9:00 AM", "11:00 AM", "1:00 PM", "3:00 PM", "5:00 PM", "7:00 PM", "9:00 PM"
];

interface Service {
  id: string;
  name: string;
  price: number;
  description?: string;
}

const manicureServices: Service[] = [
  { id: "regular-mani", name: "Regular Mani", price: 20 },
  { id: "gel-mani-basic", name: "Gel Mani (One Color/French)", price: 30 },
  { id: "gel-mani-design", name: "Gel Mani (Any Design)", price: 35 },
  { id: "luminary-basic", name: "Luminary (One Color/French)", price: 50 },
  { id: "luminary-design", name: "Luminary (Any Design)", price: 55 },
  { id: "apres-basic", name: "Apres S-L (One Color/French)", price: 55 },
  { id: "apres-design", name: "Apres S-L (Any Design)", price: 65 },
  { id: "acrylic-basic", name: "Acrylic S-L (One Color/French)", price: 65 },
  { id: "acrylic-design", name: "Acrylic S-L (Any Design)", price: 75 },
];

const pedicureServices: Service[] = [
  { id: "regular-pedi", name: "Regular Pedi", price: 20 },
  { id: "gel-pedi", name: "Gel Pedi", price: 30 },
  { id: "gel-pedi-french", name: "Gel Pedi + French (+$5)", price: 35 },
  { id: "gel-pedi-extension", name: "Gel Pedi + 2 Gel Extensions (+$13)", price: 43 },
  { id: "gel-extension-pedi", name: "Gel Extension Pedi (All Toes)", price: 55 },
];

const addOnServices: Service[] = [
  { id: "xl-xxl", name: "XL-XXL Apres/Acrylic", price: 15 },
  { id: "cartoon", name: "Cartoon Designs", price: 15 },
  { id: "blinged", name: "Full Blinged Out Nails", price: 15 },
  { id: "3d-extreme", name: "Extreme 3D Nails", price: 15 },
  { id: "3d-pedi", name: "3D Flowers/Charms/Rhinestones (Pedi)", price: 10 },
  { id: "pedi-mask", name: "Pedi Mask", price: 5 },
  { id: "pedi-mask-towels", name: "Pedi Mask + Hot Towels", price: 15 },
  { id: "acrylic-removal", name: "Acrylic Removal", price: 10 },
  { id: "luminary-removal", name: "Luminary Removal", price: 0, description: "No Charge" },
  { id: "apres-removal", name: "Apres Removal", price: 0, description: "No Charge" },
];

type Category = "manicure" | "pedicure" | null;
type BookingStep = "category" | "services" | "datetime" | "details" | "payment" | "success";

interface BookingFormProps {
  bookedSlots?: { date: string; time: string }[];
  blockedDates?: Date[];
  onBookingComplete?: () => void;
}

export default function BookingForm({ 
  bookedSlots = [], 
  blockedDates = [],
  onBookingComplete 
}: BookingFormProps) {
  const [step, setStep] = useState<BookingStep>("category");
  const [selectedCategory, setSelectedCategory] = useState<Category>(null);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [appointmentId, setAppointmentId] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<{
    date: string;
    time: string;
    total: number;
    deposit: number;
  } | null>(null);

  const allServices = [...manicureServices, ...pedicureServices, ...addOnServices];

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

  const toggleAddOn = (serviceId: string) => {
    setSelectedAddOns(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const calculateTotal = () => {
    const servicesTotal = selectedServices.reduce((total, serviceId) => {
      const service = allServices.find(s => s.id === serviceId);
      return total + (service?.price || 0);
    }, 0);
    const addOnsTotal = selectedAddOns.reduce((total, serviceId) => {
      const service = addOnServices.find(s => s.id === serviceId);
      return total + (service?.price || 0);
    }, 0);
    return servicesTotal + addOnsTotal;
  };

  const calculateDeposit = () => {
    return Math.ceil(calculateTotal() * 0.25);
  };

  const handleCategorySelect = (category: Category) => {
    setSelectedCategory(category);
    setSelectedServices([]);
    setStep("services");
  };

  const handleBack = () => {
    if (step === "services") {
      setStep("category");
      setSelectedCategory(null);
    } else if (step === "datetime") {
      setStep("services");
    } else if (step === "details") {
      setStep("datetime");
    }
  };

  const handleProceedToPayment = async () => {
    if (selectedDate && selectedTime && name && phone && selectedServices.length > 0) {
      try {
        const allSelectedServices = [...selectedServices, ...selectedAddOns];
        const total = calculateTotal();
        const deposit = calculateDeposit();
        const dateStr = selectedDate.toISOString().split('T')[0];
        
        const res = await fetch("/api/appointments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            phone,
            date: dateStr,
            time: selectedTime,
            services: allSelectedServices,
            total,
            deposit,
            depositPaid: false,
          }),
        });
        const appointment = await res.json();
        setAppointmentId(appointment.id);
        setConfirmedBooking({
          date: dateStr,
          time: selectedTime,
          total,
          deposit,
        });
        setStep("payment");
      } catch (error) {
        console.error("Failed to create appointment:", error);
      }
    }
  };

  const handlePaymentSuccess = async () => {
    if (appointmentId) {
      try {
        await fetch(`/api/appointments/${appointmentId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ depositPaid: true }),
        });
      } catch (error) {
        console.error("Failed to update deposit status:", error);
      }
    }
    if (onBookingComplete) {
      onBookingComplete();
    }
    setStep("success");
  };

  const handlePaymentSkip = () => {
    if (onBookingComplete) {
      onBookingComplete();
    }
    setStep("success");
  };

  const currentServices = selectedCategory === "manicure" ? manicureServices : pedicureServices;

  if (step === "payment" && appointmentId) {
    return (
      <section id="booking" className="py-16 px-6 bg-white dark:bg-background">
        <div className="max-w-md mx-auto">
          <PaymentForm
            appointmentId={appointmentId}
            amount={calculateDeposit()}
            onSuccess={handlePaymentSuccess}
            onCancel={handlePaymentSkip}
          />
        </div>
      </section>
    );
  }

  if (step === "success") {
    return (
      <section id="booking" className="py-16 px-6 bg-white dark:bg-background">
        <div className="max-w-md mx-auto text-center">
          <Card className="border-pink-200 dark:border-pink-800">
            <CardContent className="pt-8 pb-8">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-pink-100 dark:bg-pink-900/50 flex items-center justify-center">
                <svg className="w-8 h-8 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="font-serif text-2xl font-bold text-foreground mb-4">Appointment Confirmed!</h2>
              <p className="text-muted-foreground mb-6">
                Thank you for booking with Dorothy Marchics. You'll receive a confirmation shortly.
              </p>
              <div className="bg-pink-50 dark:bg-pink-900/20 rounded-lg p-4 text-left space-y-2">
                <p><span className="font-medium">Date:</span> {confirmedBooking ? new Date(confirmedBooking.date).toLocaleDateString() : ''}</p>
                <p><span className="font-medium">Time:</span> {confirmedBooking?.time}</p>
                <p><span className="font-medium">Total:</span> ${confirmedBooking?.total || 0}</p>
                <p><span className="font-medium">Deposit Paid:</span> ${confirmedBooking?.deposit || 0}</p>
              </div>
              <Button 
                className="mt-6" 
                onClick={() => {
                  setStep("category");
                  setSelectedCategory(null);
                  setSelectedServices([]);
                  setSelectedAddOns([]);
                  setSelectedDate(undefined);
                  setSelectedTime("");
                  setName("");
                  setPhone("");
                  setConfirmedBooking(null);
                  setAppointmentId(null);
                }}
                data-testid="button-book-another"
              >
                Book Another Appointment
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-16 px-6 bg-white dark:bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Layers className="w-5 h-5 text-gray-400" />
            <span className="text-muted-foreground">
              {step === "category" && "Select Category"}
              {step === "services" && "Select Appointment"}
              {step === "datetime" && "Select Date & Time"}
              {step === "details" && "Your Details"}
            </span>
          </div>
        </div>

        {step !== "category" && (
          <Button 
            variant="ghost" 
            onClick={handleBack} 
            className="mb-6"
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        )}

        {step === "category" && (
          <div className="max-w-lg mx-auto space-y-4">
            <Card 
              className="cursor-pointer hover-elevate border-2 hover:border-pink-300 transition-colors"
              onClick={() => handleCategorySelect("manicure")}
              data-testid="card-category-manicure"
            >
              <CardContent className="p-6 flex items-center justify-between">
                <h3 className="font-serif text-2xl font-semibold">Manicure</h3>
                <Button variant="default" className="bg-gray-900 hover:bg-gray-800 text-white dark:bg-gray-100 dark:text-gray-900">
                  SELECT
                </Button>
              </CardContent>
            </Card>
            
            <Card 
              className="cursor-pointer hover-elevate border-2 hover:border-pink-300 transition-colors"
              onClick={() => handleCategorySelect("pedicure")}
              data-testid="card-category-pedicure"
            >
              <CardContent className="p-6 flex items-center justify-between">
                <h3 className="font-serif text-2xl font-semibold">Pedicure</h3>
                <Button variant="default" className="bg-gray-900 hover:bg-gray-800 text-white dark:bg-gray-100 dark:text-gray-900">
                  SELECT
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {step === "services" && (
          <div className="max-w-lg mx-auto">
            <h3 className="font-serif text-xl font-semibold mb-6 capitalize">{selectedCategory}</h3>
            <div className="space-y-3">
              {currentServices.map(service => (
                <Card 
                  key={service.id}
                  className={`cursor-pointer hover-elevate border-2 transition-colors ${
                    selectedServices.includes(service.id) ? "border-pink-400 bg-pink-50 dark:bg-pink-900/20" : "hover:border-pink-300"
                  }`}
                  onClick={() => toggleService(service.id)}
                  data-testid={`card-service-${service.id}`}
                >
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-foreground">{service.name}</h4>
                      <p className="text-sm text-muted-foreground">${service.price}.00</p>
                    </div>
                    <Button 
                      variant={selectedServices.includes(service.id) ? "default" : "outline"}
                      size="sm"
                      className={selectedServices.includes(service.id) ? "bg-pink-500 hover:bg-pink-600" : ""}
                    >
                      {selectedServices.includes(service.id) ? "SELECTED" : "SELECT"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Separator className="my-8" />
            
            <h3 className="font-serif text-lg font-semibold mb-4">Add-Ons (Optional)</h3>
            <div className="space-y-2">
              {addOnServices.map(service => (
                <div 
                  key={service.id}
                  className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer hover-elevate ${
                    selectedAddOns.includes(service.id) ? "border-pink-400 bg-pink-50 dark:bg-pink-900/20" : "border-border"
                  }`}
                  onClick={() => toggleAddOn(service.id)}
                  data-testid={`addon-${service.id}`}
                >
                  <div className="flex items-center gap-3">
                    <Checkbox 
                      checked={selectedAddOns.includes(service.id)}
                      className="pointer-events-none"
                    />
                    <span className="text-sm">{service.name}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {service.description || `$${service.price}`}
                  </span>
                </div>
              ))}
            </div>

            {selectedServices.length > 0 && (
              <div className="mt-8 p-4 bg-pink-50 dark:bg-pink-900/20 rounded-lg">
                <div className="flex justify-between font-medium mb-2">
                  <span>Subtotal</span>
                  <span>${calculateTotal()}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground mb-4">
                  <span>Deposit Required (25%)</span>
                  <span>${calculateDeposit()}</span>
                </div>
                <Button 
                  className="w-full" 
                  onClick={() => setStep("datetime")}
                  data-testid="button-continue-datetime"
                >
                  Continue to Date & Time
                </Button>
              </div>
            )}
          </div>
        )}

        {step === "datetime" && (
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarDays className="w-5 h-5" />
                  Select Date
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={isDateBlocked}
                  className="rounded-md border"
                  data-testid="calendar-date"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Select Time
                </CardTitle>
              </CardHeader>
              <CardContent>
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
                
                {selectedDate && selectedTime && (
                  <Button 
                    className="w-full mt-6" 
                    onClick={() => setStep("details")}
                    data-testid="button-continue-details"
                  >
                    Continue to Details
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {step === "details" && (
          <div className="max-w-lg mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2 text-sm">
                  {selectedServices.map(serviceId => {
                    const service = allServices.find(s => s.id === serviceId);
                    return service ? (
                      <div key={serviceId} className="flex justify-between">
                        <span>{service.name}</span>
                        <span>${service.price}</span>
                      </div>
                    ) : null;
                  })}
                  {selectedAddOns.map(serviceId => {
                    const service = addOnServices.find(s => s.id === serviceId);
                    return service ? (
                      <div key={serviceId} className="flex justify-between text-muted-foreground">
                        <span>{service.name}</span>
                        <span>{service.description || `$${service.price}`}</span>
                      </div>
                    ) : null;
                  })}
                </div>
                <Separator />
                <div className="flex justify-between font-medium">
                  <span>Total</span>
                  <span>${calculateTotal()}</span>
                </div>
                <div className="flex justify-between text-pink-600 dark:text-pink-400 font-semibold">
                  <span>Deposit Required (25%)</span>
                  <span>${calculateDeposit()}</span>
                </div>
                <div className="bg-pink-50 dark:bg-pink-900/20 rounded-lg p-3 text-sm">
                  <p><span className="font-medium">Date:</span> {selectedDate?.toLocaleDateString()}</p>
                  <p><span className="font-medium">Time:</span> {selectedTime}</p>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-6">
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
          </div>
        )}
      </div>
    </section>
  );
}
