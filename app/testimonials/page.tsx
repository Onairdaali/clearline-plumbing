'use client';

import { useState } from 'react';
import StarRating from '../components/StarRating'; // adjust path if needed

export default function TestimonialForm() {
  const [name, setName] = useState('');
  const [testimonial, setTestimonial] = useState('');
  const [rating, setRating] = useState(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ name, testimonial, rating });
    // add submission logic here
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-md rounded p-6 space-y-4">
      <h2 className="text-2xl font-bold text-blue-800">Share Your Experience</h2>

      <div>
        <label className="block mb-1 font-semibold">Your Name</label>
        <input
          type="text"
          className="w-full border rounded px-3 py-2"
          placeholder="e.g. Alice K., Kisumu"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div>
        <label className="block mb-1 font-semibold">Your Testimonial</label>
        <textarea
          className="w-full border rounded px-3 py-2"
          rows={4}
          placeholder="Write your testimonial here..."
          value={testimonial}
          onChange={(e) => setTestimonial(e.target.value)}
          required
        />
      </div>

      <div>
        <label className="block mb-1 font-semibold">Your Rating</label>
        <StarRating rating={rating} setRating={setRating} />
      </div>

      <button type="submit" className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800 transition">
        Submit Testimonial
      </button>
    </form>
  );
}
