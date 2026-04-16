import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { v4 as randomId } from "uuid";

const SignUp = () => {
  let navigate = useNavigate();

  let [formData, setFormData] = useState({
    id: randomId(),
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "user",
  });

  let { password, confirmPassword, email, username } = formData;

  let handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  let handleSubmit = async (e) => {
    e.preventDefault();

    let alreadyExist = await axios.get(
      `http://localhost:3000/users?email=${email}`,
    );

    if (alreadyExist.data.length > 0) {
      toast.error("User Already Exists");
    } else {
      try {
        let res = await axios.post("http://localhost:3000/users", formData);
        if (res.status == 201) {
          toast.success("Account Created Successfully");
          navigate("/login");
        }
      } catch (err) {
        toast.error("Some error has occured");
      }
    }

    setFormData({
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      {/* Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100"
      >
        <h2 className="text-3xl font-bold mb-2 text-center text-gray-800">
          Create Account
        </h2>
        <p className="text-center text-gray-500 mb-6 text-sm">
          Sign up to get started
        </p>

        {/* Username */}
        <div className="mb-4">
          <label className="block text-sm text-gray-600 mb-1">Username</label>
          <input
            type="text"
            value={username}
            onChange={handleChange}
            name="username"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder="Enter username"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm text-gray-600 mb-1">Email</label>
          <input
            type="email"
            onChange={handleChange}
            value={email}
            name="email"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder="Enter email"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-sm text-gray-600 mb-1">Password</label>
          <input
            type="password"
            onChange={handleChange}
            value={password}
            name="password"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder="Enter password"
          />
        </div>

        {/* Confirm Password */}
        <div className="mb-6">
          <label className="block text-sm text-gray-600 mb-1">
            Confirm Password
          </label>
          <input
            type="password"
            onChange={handleChange}
            value={confirmPassword}
            name="confirmPassword"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder="Confirm password"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition duration-200 shadow-sm"
        >
          Sign Up
        </button>
      </form>

      {/* Login link */}
      <p className="mt-5 text-gray-600 text-sm">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-600 font-medium hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
};

export default SignUp;
