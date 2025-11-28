import React from "react";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Navigate to the home page after sign-in
    navigate("/");
  };

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-gray-800 via-gray-700 to-gray-900 text-white px-4">
      <div className="bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md">
        <h1 className="text-4xl font-bold mb-6 text-center">Sign In</h1>
        <p className="text-lg mb-8 text-center">
          Enter your credentials to access your account.
        </p>
        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            className="p-3 rounded-lg border border-gray-600 bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-primary transition duration-200 ease-linear"
          />
          <input
            type="password"
            placeholder="Password"
            className="p-3 rounded-lg border border-gray-600 bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-primary transition duration-200 ease-linear"
          />
          <button
            type="submit"
            className="py-3 w-full bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition duration-300 ease-in-out shadow-lg hover:shadow-2xl"
          >
            Sign In
          </button>
        </form>
        
      </div>
    </div>
  );
};

export default SignIn;
