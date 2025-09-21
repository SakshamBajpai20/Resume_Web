import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/authSlice";
import { useNavigate, Link } from "react-router-dom";

export default function Dashboard() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded shadow">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
        <div className="mb-6">
          <p>
            Welcome, <strong>{user?.personal?.fullName || user?.email}</strong>
          </p>
        </div>
        <div className="flex gap-4">
          <Link
            to="/resume"
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            + Add Resume
          </Link>
        </div>
      </div>
    </div>
  );
}
