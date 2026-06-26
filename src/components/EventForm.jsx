import { useState } from 'react';
import { supabase } from '../services/supabase';

const EventForm = () => {
  const [formData, setFormData] = useState({
    title: '', description: '', location: '', date: '', time: '', capacity: '', banner_url: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from('events').insert([formData]);

    if (error) {
      alert('Error creating event: ' + error.message);
    } else {
      alert('Event created successfully!');
      setFormData({ title: '', description: '', location: '', date: '', time: '', capacity: '', banner_url: '' });
    }
  };

  return (
    <div className="p-6 bg-yellow-200 min-h-screen">
      <h1 className="text-4xl text-gray-800 font-bold mb-6">Create Event</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Title" className="w-full p-2 border" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
        <input type="text" placeholder="Location" className="w-full p-2 border" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} />
        <input type="date" className="w-full p-2 border" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} />
        <input type="time" className="w-full p-2 border" value={formData.time} onChange={(e) => setFormData({...formData, time: e.target.value})} />
        <input type="number" placeholder="Capacity" className="w-full p-2 border" value={formData.capacity} onChange={(e) => setFormData({...formData, capacity: e.target.value})} />
        <textarea placeholder="Description" className="w-full p-2 border" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
        <input 
        type="text" 
        placeholder="Banner Image URL" 
        className="w-full p-2 border" 
        onChange={(e) => setFormData({...formData, banner_url: e.target.value})} 
      />
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">Create Event</button>
      </form>
    </div>
  );
};

export default EventForm;