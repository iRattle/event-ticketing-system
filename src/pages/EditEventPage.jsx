import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabase';

const EditEventPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      const { data } = await supabase.from('events').select('*').eq('id', id).single();
      setFormData(data);
    };
    fetchEvent();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from('events').update(formData).eq('id', id);
    if (error) alert('Error updating: ' + error.message);
    else {
      alert('Event updated successfully!');
      navigate(`/events/${id}`);
    }
  };

  if (!formData) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 bg-yellow-200 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Edit Event</h1>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
        <div>
          <label className="block font-semibold">Title</label>
          <input className="w-full p-2 border" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} />
        </div>
        <div>
          <label className="block font-semibold">Description</label>
          <textarea className="w-full p-2 border" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
        </div>
        <div>
          <label className="block font-semibold">Location</label>
          <input className="w-full p-2 border" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} />
        </div>
        <div>
          <label className="block font-semibold">Date</label>
          <input type="date" className="w-full p-2 border" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
        </div>
        <div>
          <label className="block font-semibold">Time</label>
          <input type="time" className="w-full p-2 border" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} />
        </div>
        <div>
          <label className="block font-semibold">Capacity</label>
          <input type="number" className="w-full p-2 border" value={formData.capacity} onChange={(e) => setFormData({...formData, capacity: parseInt(e.target.value)})} />
        </div>
        <div>
          <label className="block font-semibold">Banner Image URL</label>
          <input className="w-full p-2 border" value={formData.banner_url || ''} onChange={(e) => setFormData({...formData, banner_url: e.target.value})} />
        </div>
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded">Save Changes</button>
      </form>
    </div>
  );
};

export default EditEventPage;