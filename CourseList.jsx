import React, { useState } from "react";
import CourseCard from "./CourseCard";

function CourseList({ onRegister }) {

  const [search, setSearch] = useState("");

  const courses = [
    {
      id: 1,
      name: "Full Stack Development",
      description: "Learn HTML, CSS, JavaScript, React and Backend.",
      duration: "6 Months",
      fee: 25000
    },

    {
      id: 2,
      name: "Python Programming",
      description: "Learn Python programming from basics to advanced.",
      duration: "4 Months",
      fee: 15000
    },

    {
      id: 3,
      name: "Data Science",
      description: "Learn Python, Machine Learning and Data Analysis.",
      duration: "8 Months",
      fee: 30000
    },

    {
      id: 4,
      name: "Java Development",
      description: "Learn Core Java, Advanced Java and Spring Boot.",
      duration: "6 Months",
      fee: 22000
    }
  ];

  // Search functionality
  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <section className="course-section" id="courses">

      <h2>Available Courses</h2>

      <input
        type="text"
        placeholder="Search courses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="course-list">

        {filteredCourses.length > 0 ? (

          filteredCourses.map((course) => (

            <CourseCard
              key={course.id}
              course={course}
              onRegister={onRegister}
            />

          ))

        ) : (

          <p>No courses found</p>

        )}

      </div>

    </section>

  );
}

export default CourseList;