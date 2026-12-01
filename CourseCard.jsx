import React from "react";

function CourseCard({ course, onRegister }) {

  return (
    <div className="course-card">

      <h3>{course.name}</h3>

      <p>{course.description}</p>

      <p>
        <b>Duration:</b> {course.duration}
      </p>

      <p>
        <b>Fees:</b> ₹{course.fee}
      </p>

      <button onClick={() => onRegister(course)}>
        Register Now
      </button>

    </div>
  );
}

export default CourseCard;
