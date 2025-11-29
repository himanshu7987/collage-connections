// import React from "react";
// import { Link, Outlet } from "react-router-dom";

// export default function Layout() {
//   return (
//     <div className="min-h-screen bg-gray-50">
//       <nav className="bg-blue-700 text-white p-4 flex space-x-6">
//         <Link to="/" className="hover:underline">Students</Link>
//         <Link to="/library" className="hover:underline">Library</Link>
//         <Link to="/events" className="hover:underline">Events</Link>
//         <Link to="/notices" className="hover:underline">Notices</Link>
//         <Link to="/jobs" className="hover:underline">Internships</Link>
//       </nav>
//       <main className="p-6">
//         <Outlet /> {/* Render nested route components here */}
//       </main>
//     </div>
//   );
// }
import React from "react";
import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-gradient-to-r from-blue-800 to-blue-600 text-white p-4 shadow-md flex space-x-8 sticky top-0 z-50">
        <Link
          to="/"
          className="font-semibold text-lg hover:text-yellow-300 transition-colors duration-300"
        >
          Students
        </Link>
        <Link
          to="/library"
          className="font-semibold text-lg hover:text-yellow-300 transition-colors duration-300"
        >
          Library
        </Link>
        <Link
          to="/events"
          className="font-semibold text-lg hover:text-yellow-300 transition-colors duration-300"
        >
          Events
        </Link>
        <Link
          to="/notices"
          className="font-semibold text-lg hover:text-yellow-300 transition-colors duration-300"
        >
          Notices
        </Link>
        <Link
          to="/jobs"
          className="font-semibold text-lg hover:text-yellow-300 transition-colors duration-300"
        >
          Internships
        </Link>
      </nav>
      <main className="p-8 max-w-7xl mx-auto bg-white rounded-lg shadow-lg mt-6">
        <Outlet /> {/* Render nested route components here */}
      </main>
    </div>
  );
}
