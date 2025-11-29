import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import events from "../data/events";

function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find(e => e.id === parseInt(id));

  if (!event) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <p className="text-red-600">Event not found</p>
        <Link to="/events" className="text-blue-600 hover:underline">Back to Events</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded shadow">
      <h1 className="text-3xl font-bold mb-4">{event.name}</h1>
      <p className="mb-2"><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
      <p className="mb-2"><strong>Location:</strong> {event.location}</p>
      <p className="mb-4">{event.description}</p>
      <button
        onClick={() => navigate(`/register/${event.id}`)}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Register
      </button>
      <Link to="/events" className="block mt-4 text-blue-600 hover:underline">Back to Events</Link>
    </div>
  );
}

export default EventDetail;
