import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      toast.error(" Please fill all the fields!");
      return;
    }
    toast.success(" Form submitted successfully!");

    setName("");
    setEmail("");
    setPassword("");

    setTimeout(() => {
      navigate("/login");
    }, 2000);
  };

  return (
    <div className="items-center justify-center w-full px-4 m-auto mt-20 text-center bg-blue-500 sm:w-3/4 lg:w-1/2 h-96">
  <h1 className="py-5 font-serif text-4xl font-bold text-white sm:text-5xl lg:text-7xl">
    Register User
  </h1>
  <form onSubmit={handleSubmit}>
    <input
      placeholder="Enter User Name"
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
      className="w-full px-3 py-3 mt-2 placeholder-gray-500 outline-none bg-gray-50 sm:w-3/4"
    />
    <input
      placeholder="Enter User Email"
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      className="w-full px-3 py-3 mt-3 placeholder-gray-500 outline-none bg-gray-50 sm:w-3/4"
    />
    <input
      placeholder="Enter User Password"
      type="password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      className="w-full px-3 py-3 mt-3 placeholder-gray-500 outline-none bg-gray-50 sm:w-3/4"
    />
    <button
      type="submit"
      className="w-full px-3 py-2 mt-3 text-lg font-semibold bg-gray-50 sm:w-3/4"
    >
      Sign Up
    </button>
  </form>

  <h3 className="mt-3 font-bold ">
    Have Already Account?{" "}
    <Link to="/login" className="font-bold text-white underline">
      Login
    </Link>
  </h3>
  <ToastContainer position="top-center" autoClose={2000} />
</div>

  );
};

export default Register;
