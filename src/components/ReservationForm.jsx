import { useState } from 'react';
import { supabase } from '../services/supabase';
import { useNavigate } from 'react-router-dom';

const ReservationForm = ({ eventId }) => {
  const [formData, setFormData] = useState({ full_name: '', email: '', phone: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 1. Insert reservation
    const { data: reservation, error: resError } = await supabase
      .from('reservations')
      .insert([{ event_id: eventId, ...formData }])
      .select()
      .single();

    if (resError) return alert('Reservation failed: ' + resError.message);

    // 2. Generate a "ticket" (code) for this reservation
    const ticketCode = `TKT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const { data: ticket, error: tickError } = await supabase
      .from('tickets')
      .insert([{ reservation_id: reservation.id, ticket_code: ticketCode }])
      .select()
      .single();

    if (tickError) return alert('Ticket generation failed: ' + tickError.message);

    // 3. Redirect to the Ticket Page
    navigate(`/tickets/${ticket.id}`);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-yellow-100  rounded shadow-sm space-y-3">
      <input type="text" placeholder="Full Name" className="w-full p-2 border" onChange={(e) => setFormData({...formData, full_name: e.target.value})} required />
      <input type="email" placeholder="Email" className="w-full p-2 border" onChange={(e) => setFormData({...formData, email: e.target.value})} required />
      <input type="tel" placeholder="Phone" className="w-full p-2 border" onChange={(e) => setFormData({...formData, phone: e.target.value})} required />
      <button type="submit" className="w-full bg-gray-800 text-white p-2 rounded">Reserve Spot</button>
    </form>
  );
};

export default ReservationForm;