import { useState } from "react";
import UserCard from "./UserCard";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    age: "",
    gender: "",
    country: "",
    skills: "",
  });

  const [submittedData, setSubmittedData] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (Number(formData.age) < 18) {
      newErrors.age = "Age must be 18 or above";
    }

    if (!formData.gender) {
      newErrors.gender = "Select gender";
    }

    if (!formData.country) {
      newErrors.country = "Select country";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedData(formData);

    alert("Registration Successful!");

    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      age: "",
      gender: "",
      country: "",
      skills: "",
    });
  };

  return (
    <div className="card">

      <h2>User Registration</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Full Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
        <small>{errors.name}</small>

        <input
          type="email"
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        <small>{errors.email}</small>

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
        <small>{errors.password}</small>

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Confirm Password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
        />
        <small>{errors.confirmPassword}</small>

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? "Hide Password" : "Show Password"}
        </button>

        <input
          type="number"
          placeholder="Age"
          name="age"
          value={formData.age}
          onChange={handleChange}
        />
        <small>{errors.age}</small>

        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>
        <small>{errors.gender}</small>

        <select
          name="country"
          value={formData.country}
          onChange={handleChange}
        >
          <option value="">Select Country</option>
          <option>Pakistan</option>
          <option>India</option>
          <option>USA</option>
          <option>Canada</option>
        </select>
        <small>{errors.country}</small>

        <input
          type="text"
          placeholder="Skills (React, HTML, CSS)"
          name="skills"
          value={formData.skills}
          onChange={handleChange}
        />

        <button type="submit">
          Register
        </button>

      </form>

      {submittedData && <UserCard user={submittedData} />}

    </div>
  );
}

export default RegistrationForm;