import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-yellow-200 min-h-screen text-center p-6">
      <h1 className="text-5xl font-extrabold mb-4">EventHub</h1>
      <p className="text-xl text-gray-600 mb-8">Find and reserve tickets easily</p>
      
      <div className="space-x-4">
        <Link to="/events" className="bg-gray-800 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-600">
          Search Events
        </Link>
        <Link to="/events/create" className="bg-gray-800 text-white px-6 py-3 rounded-lg text-lg hover:bg-green-600">
          Create Event
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;