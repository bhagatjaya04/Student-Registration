import React, { useState } from "react";

function RegistrationForm({ selectedCourse, onSubmit }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [grade, setGrade] = useState("");

  const [error, setError] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    // Check empty fields
    if (!name.trim() || !email.trim() || !mobile.trim() || !grade.trim()) {

      setError("Please fill all fields");

      return;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

      setError("Please enter a valid email");

      return;
    }

    // Mobile validation
    const mobilePattern = /^[0-9]{10}$/;

    if (!mobilePattern.test(mobile)) {

      setError("Please enter a valid 10 digit mobile number");

      return;
    }

    // Create student object
    const student = {

      name,
      email,
      mobile,
      grade,
      course: selectedCourse.name

    };

    // Send student data to App.jsx
    onSubmit(student);

    // Clear form
    setName("");
    setEmail("");
    setMobile("");
    setGrade("");
    setError("");

  };

  return (

    <section className="form-section" id="register">

      <h2>Student Registration Form</h2>

      <form onSubmit={handleSubmit}>

        <label>Student Name</label>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email Address</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Mobile Number</label>

        <input
          type="text"
          placeholder="Enter mobile number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />

        <label>Grade / Class</label>

        <input
          type="text"
          placeholder="Enter your grade"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
        />

        <label>Selected Course</label>

        <input
          type="text"
          value={selectedCourse?.name || ""}
          readOnly
        />

        <button type="submit">
          Submit Registration
        </button>

        {error && (

          <p className="error">
            {error}
          </p>

        )}

      </form>

    </section>

  );

}

export default RegistrationForm;