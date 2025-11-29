import React from "react";
import { Link } from "react-router-dom";

function EventCard({ event }) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition cursor-pointer">
      <h2 className="text-xl font-semibold">{event.name}</h2>
      <p className="text-gray-600">{new Date(event.date).toLocaleDateString()}</p>
      <p className="text-gray-700">{event.location}</p>
      <Link to={`/event/${event.id}`} className="text-blue-600 hover:underline mt-2 block">
        View Details & Register
      </Link>
    </div>
  );
}

export default EventCard;
