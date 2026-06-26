import { useEvents } from '../context/EventContext';
import EventCard from '../components/EventCards';

const EventsPage = () => {
  const { events, loading } = useEvents();

  if (loading) return <div>Loading events...</div>;

  return (
    <div className=" bg-yellow-200 h-screen ">
     <div className='max-w-7xl mx-auto pt-10'>
       <h1 className="text-3xl text-gray-800 font-bold mb-6">Upcoming Events</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {events.length > 0 ? (
          events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))
        ) : (
          <p>No events found. Create one to get started!</p>
        )}
      </div>
     </div>
    </div>
  );
};

export default EventsPage;