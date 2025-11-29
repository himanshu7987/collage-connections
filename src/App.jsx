import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import StudentList from "./pages/StudentList";
import StudentProfile from "./pages/StudentProfile";
import StudentForm from "./pages/StudentForm";
import BookList from "./pages/BookList";
import BookDetail from "./pages/BookDetail";
import EventList from "./pages/EventList";
import EventDetail from "./pages/EventDetail";
import RegistrationPage from "./pages/RegistrationPage";
import NoticeList from "./pages/NoticeList";
import NoticeDetail from "./pages/NoticeDetail";
import JobList from "./pages/JobList";
import JobDetail from "./pages/JobDetail";
import ApplicationPage from "./pages/ApplicationPage";
import ProjectList from "./pages/ProjectList";
import ProjectDetail from "./pages/ProjectDetail";
import ProjectSubmit from "./pages/ProjectSubmit";
// import ThreadList from "./pages/ThreadList";
// import ThreadDetail from "./pages/ThreadDetail";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Student Management */}
          <Route index element={<StudentList />} />
          <Route path="student/:id" element={<StudentProfile />} />
          <Route path="add" element={<StudentForm />} />
          <Route path="edit/:id" element={<StudentForm />} />
          {/* Library */}
          <Route path="library" element={<BookList />} />
          <Route path="book/:id" element={<BookDetail />} />
          {/* Events */}
          <Route path="events" element={<EventList />} />
          <Route path="event/:id" element={<EventDetail />} />
          <Route path="register/:id" element={<RegistrationPage />} />
          {/* Notices */}
          <Route path="notices" element={<NoticeList />} />
          <Route path="notice/:id" element={<NoticeDetail />} />
          {/* Jobs/Internships */}
          <Route path="jobs" element={<JobList />} />
          <Route path="job/:id" element={<JobDetail />} />
          <Route path="apply/:id" element={<ApplicationPage />} />
          <Route path="/projects" element={<ProjectList />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/project/submit" element={<ProjectSubmit />} />
          {/* <Route path="/forum" element={<ThreadList />} />
          <Route path="/thread/:id" element={<ThreadDetail />} /> */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
