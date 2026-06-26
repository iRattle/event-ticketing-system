import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
  return (
    <div className=" bg-yellow-100 rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <h2 className="text-xl font-bold">{event.title}</h2>
      <p className="text-gray-600">{event.location}</p>
      <p className="text-sm text-gray-500">{new Date(event.date).toLocaleDateString()}</p>
      
      <div className="mt-4">
        <Link 
          to={`/events/${event.id}`} 
          className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-800 block text-center"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default EventCard;