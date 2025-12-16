import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import { Check, CalendarDays, Clock } from "lucide-react";

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
];

interface BookingFormProps {
  bookedSlots?: { date: string; time: string }[];
  blockedDates?: Date[];
  onBookingComplete?: (booking: { name: string; phone: string; date: Date; time: string }) => void;
}

export default function BookingForm({ 
  bookedSlots = [], 
  blockedDates = [],
  onBookingComplete 
}: BookingFormProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [step, setStep] = useState<"select" | "confirm" | "success">("select");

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

  const handleConfirm = () => {
    if (selectedDate && selectedTime && name && phone) {
      onBookingComplete?.({ name, phone, date: selectedDate, time: selectedTime });
      setStep("success");
    }
  };

  const handleReset = () => {
    setSelectedDate(undefined);
    setSelectedTime("");
    setName("");
    setPhone("");
    setStep("select");
  };

  if (step === "success") {
    return (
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
          </div>
          <Button onClick={handleReset} data-testid="button-book-another">
            Book Another Appointment
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <section id="booking" className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl font-semibold text-foreground mb-4">
            Book Your Appointment
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Select your preferred date and time below. Available slots are shown in real-time.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarDays className="w-5 h-5" />
                Select Date
              </CardTitle>
              <CardDescription>Choose your preferred appointment date</CardDescription>
            </CardHeader>
            <CardContent>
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
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Select Time
                </CardTitle>
                <CardDescription>
                  {selectedDate 
                    ? `Available times for ${selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
                    : "Please select a date first"
                  }
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((time) => {
                    const booked = isSlotBooked(time);
                    const isSelected = selectedTime === time;
                    return (
                      <Button
                        key={time}
                        variant={isSelected ? "default" : "outline"}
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
              </CardContent>
            </Card>

            {step === "select" && selectedDate && selectedTime && (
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
                    onClick={handleConfirm}
                    disabled={!name || !phone}
                    data-testid="button-confirm-booking"
                  >
                    Confirm Booking
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
