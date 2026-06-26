import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../services/supabase';
import { QRCodeCanvas } from 'qrcode.react';

const TicketPage = () => {
  const { ticketId } = useParams();
  const [ticket, setTicket] = useState(null);

  useEffect(() => {
    const fetchTicket = async () => {
      // Fetch ticket + join reservation + join event in one go
      const { data, error } = await supabase
        .from('tickets')
        .select('*, reservations(*, events(*))')
        .eq('id', ticketId)
        .single();
      if (!error) setTicket(data);
    };
    fetchTicket();
  }, [ticketId]);

  if (!ticket) return <div>Loading your ticket...</div>;

  return (
       <>
          <div className='bg-yellow-200 h-screen pt-30'>
             <div className="flex flex-col items-center p-10 bg-white  border rounded-lg shadow-lg max-w-md mx-auto">
      <h1 className="text-2xl font-bold">Your Ticket</h1>
      <p className="mt-4">Event: <strong>{ticket.reservations.events.title}</strong></p>
      <p>Name: {ticket.reservations.full_name}</p>
      <p className="mt-4 font-mono bg-gray-100 p-2">{ticket.ticket_code}</p>
      
      <div className="mt-6">
        <QRCodeCanvas value={JSON.stringify({ 
          ticketId: ticket.id, 
          event: ticket.reservations.events.title, 
          user: ticket.reservations.full_name 
        })} />
      </div>
    </div>
          </div>
       
       </>
  );
};

export default TicketPage;