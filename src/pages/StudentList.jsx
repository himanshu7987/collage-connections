// import React from "react";
// import students from "../data/students";
// import { Link } from "react-router-dom";

// function StudentList() {
//   return (
//     <div>
//       <h1>Student List</h1>
//       <ul>
//         {students.map(student => (
//           <li key={student.id}>
//             <Link to={`/student/${student.id}`}>{student.name} - {student.course}</Link>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default StudentList;
import React from "react";
import students from "../data/students";
import { Link } from "react-router-dom";

function StudentList() {
  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h1 className="text-3xl font-bold text-blue-700 mb-6 border-b border-blue-300 pb-2">
        Student List
      </h1>
      <ul className="space-y-4">
        {students.map(student => (
          <li
            key={student.id}
            className="p-4 border border-gray-200 rounded-md hover:shadow-lg transition-shadow"
          >
            <Link
              to={`/student/${student.id}`}
              className="text-blue-600 font-semibold hover:text-blue-800"
            >
              {student.name} - <span className="text-gray-600">{student.course}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;
