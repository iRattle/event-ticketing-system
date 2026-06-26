import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="p-4 bg-gray-800 text-white flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">EventHub</Link>
      <div className="space-x-4">
        <Link to="/events" className="hover:text-blue-300">Events</Link>
        <Link to="/events/create" className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700">Create Event</Link>
      </div>
    </nav>
  );
};

export default Navbar;