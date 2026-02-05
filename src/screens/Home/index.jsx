import React, { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { Link } from "react-router-dom";
import { useAuthContext } from "../../context/AuthProvider";

const Home = () => {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { isAuth, login, logout } = useAuthContext();

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(user, password);
    if (!success) {
      setError("Username or password is wrong");
    } else {
      setError("");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="text-3xl font-bold mb-8 text-blue-700">Home Page</div>
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-sm flex flex-col items-center">
        {error && (
          <div className="bg-red-100 text-red-700 mb-4 font-semibold px-6 py-2 rounded-full shadow">
            {error}
          </div>
        )}
        {!isAuth ? (
          <form
            onSubmit={handleSubmit}
            className="w-full flex flex-col items-center"
          >
            <input
              type="text"
              placeholder="Username"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              className="border border-gray-300 px-3 py-2 rounded mb-4 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border border-gray-300 px-3 py-2 rounded mb-6 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded w-full font-semibold transition"
            >
              Login
            </button>
          </form>
        ) : (
          <div className="flex flex-col items-center w-full">
            <Link
              to={"/main"}
              className="bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded w-full mb-4 text-center font-semibold transition"
            >
              Go to Student Page
            </Link>
            <button
              className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded w-full font-semibold transition"
              onClick={() => {
                logout();
                setUser("");
                setPassword("");
                setError("");
              }}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
