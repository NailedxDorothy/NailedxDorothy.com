import BookingForm from '../BookingForm';

export default function BookingFormExample() {
  // todo: remove mock functionality
  const mockBookedSlots = [
    { date: new Date().toISOString().split('T')[0], time: "10:00 AM" },
    { date: new Date().toISOString().split('T')[0], time: "2:00 PM" },
  ];

  return (
    <BookingForm 
      bookedSlots={mockBookedSlots}
      blockedDates={[]}
      onBookingComplete={(booking) => console.log('Booking complete:', booking)}
    />
  );
}
