import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../services/supabase';
import ReservationForm from '../components/ReservationForm';
import { Link } from 'react-router-dom';

const EventDetailsPage = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      const { data, error } = await supabase.from('events').select('*').eq('id', id).single();
      if (error) console.error("Error fetching event:", error);
      else setEvent(data);
    };
    fetchEvent();
  }, [id]);

  if (!event) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 bg-yellow-200 h-screen">
      <h1 className="text-4xl text-gray-800 font-bold">{event.title}</h1>
      <p className="mt-4 text-gray-700">{event.description}</p>
      <p className="mt-2 font-semibold">Date: {event.date}</p>
      <p className="mt-2 font-semibold">Location: {event.location}</p>
      <p className="mt-2 font-semibold">Time: {event.time}</p>
      <p className="mt-2 font-semibold">Capacity: {event.capacity}</p>

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Reserve Your Spot</h2>
        <ReservationForm eventId={id} />
        <Link 
    to={`/events/${id}/edit`} 
    className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
  >
    Edit Event
  </Link>
      </div>
    </div>
  );
};

export default EventDetailsPage;