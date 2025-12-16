import AdminDashboard from '../AdminDashboard';

export default function AdminDashboardExample() {
  // todo: remove mock functionality
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  
  const mockAppointments = [
    { id: '1', name: 'Sarah Johnson', phone: '555-0123', date: today, time: '10:00 AM' },
    { id: '2', name: 'Emily Davis', phone: '555-0456', date: today, time: '2:00 PM' },
    { id: '3', name: 'Jessica Wilson', phone: '555-0789', date: tomorrow, time: '11:00 AM' },
  ];

  const mockBlockedSlots = [
    { date: today, time: '12:00 PM' },
    { date: today, time: '1:00 PM' },
  ];

  return (
    <AdminDashboard
      appointments={mockAppointments}
      blockedSlots={mockBlockedSlots}
      onBack={() => console.log('Back clicked')}
      onBlockSlot={(date, time) => console.log(`Block: ${date} ${time}`)}
      onUnblockSlot={(date, time) => console.log(`Unblock: ${date} ${time}`)}
      onCancelAppointment={(id) => console.log(`Cancel: ${id}`)}
    />
  );
}
