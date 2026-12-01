import React, { useState } from "react";

import Navbar from "./components/Navbar";
import CourseList from "./components/CourseList";
import RegistrationForm from "./components/RegistrationForm";

function App() {

  const [selectedCourse, setSelectedCourse] = useState(null);

  const [students, setStudents] = useState([]);

  // Select course
  const handleRegister = (course) => {

    setSelectedCourse(course);

  };

  // Submit student registration
  const handleStudentSubmit = (student) => {

    setStudents((prevStudents) => [...prevStudents, student]);

    alert("Registration Successful!");

    setSelectedCourse(null);

  };

  return (

    <div className="container">

      {/* Navbar */}
      <Navbar />

      {/* Home Section */}
      <section className="hero" id="home">

        <h1>Welcome to Topper Shiksha</h1>

        <p>Learn Today, Lead Tomorrow</p>

        <p>Choose the right course for your career.</p>

      </section>

      {/* Course Listing */}
      <CourseList onRegister={handleRegister} />

      {/* Registration Form */}
      {selectedCourse && (

        <RegistrationForm

          selectedCourse={selectedCourse}

          onSubmit={handleStudentSubmit}

        />

      )}

      {/* Registered Students */}
      {students.length > 0 && (

        <section className="student-section">

          <h2>Registered Students</h2>

          {students.map((student, index) => (

            <div className="student-card" key={index}>

              <p><b>Name:</b> {student.name}</p>

              <p><b>Email:</b> {student.email}</p>

              <p><b>Mobile:</b> {student.mobile}</p>

              <p><b>Grade:</b> {student.grade}</p>

              <p><b>Course:</b> {student.course}</p>

            </div>

          ))}

        </section>

      )}

      {/* Footer */}
      <footer>

        <p>© 2026 Topper Shiksha. All Rights Reserved.</p>

      </footer>

    </div>

  );

}

export default App;
