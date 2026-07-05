import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    date: "",
    time: "",
    guests: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Step 2 will connect this to Express + MongoDB
    console.log("Reservation:", form);
    setSubmitted(true);
  };

  return (
    <div className="max-w-2xl mx-auto px-8 py-16">
      <h1 className="text-4xl font-bold text-center mb-2">Reserve a Table</h1>
      <p className="text-center text-zinc-600 mb-8">
        123 Food Street, Mumbai • Open 11 AM – 11 PM
      </p>

      {submitted ? (
        <p className="text-center text-green-600 font-medium">
          Thanks, {form.name}! Your reservation request has been received.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 bg-zinc-50 p-8 rounded-2xl shadow-md">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border"
          />
          <div className="flex gap-4">
            <input
              type="date"
              name="date"
              required
              value={form.date}
              onChange={handleChange}
              className="w-1/2 px-4 py-2 rounded-lg border"
            />
            <input
              type="time"
              name="time"
              required
              value={form.time}
              onChange={handleChange}
              className="w-1/2 px-4 py-2 rounded-lg border"
            />
          </div>
          <input
            type="number"
            name="guests"
            placeholder="Number of guests"
            required
            min="1"
            value={form.guests}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-lg border"
          />
          <button
            type="submit"
            className="w-full bg-amber-500 text-white py-3 rounded-lg font-semibold hover:bg-amber-600"
          >
            Reserve Table
          </button>
        </form>
      )}
    </div>
  );
}