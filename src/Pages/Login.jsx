import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !password) {
      toast.error(" Please fill all the fields!");
      return;
    }
    toast.success(" Logged successfully!");

    setName("");
    setPassword("");

    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  return (
   <div className="items-center justify-center w-full h-auto px-4 py-10 m-auto mt-20 text-center bg-blue-500 sm:w-3/4 md:w-2/3 lg:w-1/2">
  <h1 className="py-5 font-serif text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
    Login User
  </h1>
  <form onSubmit={handleSubmit}>
    <input
      placeholder="Enter User Name"
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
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
      Sign In
    </button>
  </form>

  <h3 className="mt-3 font-bold ">
    Sign Up Now ?{" "}
    <Link to="/register" className="font-bold text-white">
      Register
    </Link>
  </h3>
  <ToastContainer position="top-center" autoClose={2000} />
</div>

  );
};

export default Login;
