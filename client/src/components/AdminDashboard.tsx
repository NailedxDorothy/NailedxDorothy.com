import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ArrowLeft, CalendarDays, Clock, User, Phone, Trash2 } from "lucide-react";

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

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
];

interface AdminDashboardProps {
  appointments?: Appointment[];
  blockedSlots?: BlockedSlot[];
  onBack?: () => void;
  onBlockSlot?: (date: string, time: string) => void;
  onUnblockSlot?: (date: string, time: string) => void;
  onCancelAppointment?: (id: string) => void;
}

export default function AdminDashboard({
  appointments = [],
  blockedSlots = [],
  onBack,
  onBlockSlot,
  onUnblockSlot,
  onCancelAppointment,
}: AdminDashboardProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [blockEntireDay, setBlockEntireDay] = useState(false);

  const selectedDateStr = selectedDate?.toISOString().split('T')[0] || "";

  const isSlotBlocked = (time: string) => {
    return blockedSlots.some(slot => slot.date === selectedDateStr && slot.time === time);
  };

  const isSlotBooked = (time: string) => {
    return appointments.some(apt => apt.date === selectedDateStr && apt.time === time);
  };

  const handleToggleSlot = (time: string) => {
    if (isSlotBlocked(time)) {
      onUnblockSlot?.(selectedDateStr, time);
    } else {
      onBlockSlot?.(selectedDateStr, time);
    }
  };

  const handleBlockEntireDay = () => {
    if (blockEntireDay) {
      timeSlots.forEach(time => {
        if (!isSlotBooked(time)) {
          onBlockSlot?.(selectedDateStr, time);
        }
      });
    } else {
      timeSlots.forEach(time => {
        onUnblockSlot?.(selectedDateStr, time);
      });
    }
  };

  const todayAppointments = appointments.filter(apt => apt.date === selectedDateStr);

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} data-testid="button-admin-back">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="font-serif text-2xl font-semibold">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">Manage your appointments and availability</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CalendarDays className="w-5 h-5" />
                  Manage Availability
                </CardTitle>
                <CardDescription>Block or unblock time slots for appointments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      className="rounded-md border"
                      data-testid="admin-calendar"
                    />
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="block-day" className="flex items-center gap-2">
                        Block entire day
                      </Label>
                      <Switch
                        id="block-day"
                        checked={blockEntireDay}
                        onCheckedChange={(checked) => {
                          setBlockEntireDay(checked);
                          handleBlockEntireDay();
                        }}
                        data-testid="switch-block-day"
                      />
                    </div>
                    <div className="border-t pt-4">
                      <p className="text-sm text-muted-foreground mb-3">
                        {selectedDate?.toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {timeSlots.map((time) => {
                          const blocked = isSlotBlocked(time);
                          const booked = isSlotBooked(time);
                          return (
                            <Button
                              key={time}
                              variant={blocked ? "secondary" : booked ? "default" : "outline"}
                              size="sm"
                              disabled={booked}
                              onClick={() => handleToggleSlot(time)}
                              className={booked ? "cursor-not-allowed" : ""}
                              data-testid={`admin-slot-${time.replace(/\s/g, '-')}`}
                            >
                              {time}
                              {booked && <Badge variant="outline" className="ml-1 text-xs">Booked</Badge>}
                            </Button>
                          );
                        })}
                      </div>
                      <p className="text-xs text-muted-foreground mt-3">
                        Click to toggle blocked status. Gray = blocked.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Appointments for {selectedDate?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</CardTitle>
                <CardDescription>
                  {todayAppointments.length} appointment{todayAppointments.length !== 1 ? 's' : ''} scheduled
                </CardDescription>
              </CardHeader>
              <CardContent>
                {todayAppointments.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No appointments for this date
                  </p>
                ) : (
                  <div className="space-y-3">
                    {todayAppointments.map((apt) => (
                      <div
                        key={apt.id}
                        className="flex items-center justify-between p-4 rounded-lg border bg-card"
                        data-testid={`appointment-${apt.id}`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            <span className="font-medium">{apt.time}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <User className="w-3 h-3" />
                            <span>{apt.name}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Phone className="w-3 h-3" />
                            <span>{apt.phone}</span>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onCancelAppointment?.(apt.id)}
                          data-testid={`button-cancel-${apt.id}`}
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>All Upcoming</CardTitle>
                <CardDescription>All scheduled appointments</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[500px]">
                  {appointments.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">
                      No upcoming appointments
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {appointments
                        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                        .map((apt) => (
                          <div
                            key={apt.id}
                            className="p-3 rounded-lg border bg-muted/30"
                          >
                            <div className="flex items-center justify-between mb-2">
                              <Badge variant="outline">{apt.time}</Badge>
                              <span className="text-xs text-muted-foreground">
                                {new Date(apt.date).toLocaleDateString('en-US', { 
                                  month: 'short', 
                                  day: 'numeric' 
                                })}
                              </span>
                            </div>
                            <p className="font-medium text-sm">{apt.name}</p>
                            <p className="text-xs text-muted-foreground">{apt.phone}</p>
                          </div>
                        ))}
                    </div>
                  )}
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
