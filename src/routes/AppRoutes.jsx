import { Routes, Route } from 'react-router-dom';
import LandingPage from '../pages/LandingPage';
import EventsPage from '../pages/EventsPage';
import CreateEventPage from '../pages/CreateEventPage';
import EditEventPage from '../pages/EditEventPage';
import EventDetailsPage from '../pages/EventDetailsPage';
import ReservationPage from '../pages/ReservationPage';
import TicketPage from '../pages/TicketPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/events" element={<EventsPage />} />
      <Route path="/events/create" element={<CreateEventPage />} />
      <Route path="/events/:id" element={<EventDetailsPage />} />
      <Route path="/events/:id/edit" element={<EditEventPage />} />
      <Route path="/events/:id/reserve" element={<ReservationPage />} />
      <Route path="/tickets/:ticketId" element={<TicketPage />} />
    </Routes>
  );
};

export default AppRoutes;