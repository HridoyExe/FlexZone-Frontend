
import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../../context/AuthContext";
import { getDashboardRoute } from "../../utils/permissions";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logoutUser } = useContext(AuthContext);

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900 text-white shadow-lg fixed w-full z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 md:px-20 flex justify-between items-center h-20">
        {/* Logo */}
        <Link to="/" className="text-3xl font-bold text-red-600 tracking-wide uppercase font-heading">
          FlexZone
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          <Link to="/" className="text-gray-300 hover:text-white hover:text-red-500 transition font-medium">
            Home
          </Link>
          <Link to="/memberships" className="text-gray-300 hover:text-white hover:text-red-500 transition font-medium">
            Memberships
          </Link>
          <Link to="/classes" className="text-gray-300 hover:text-white hover:text-red-500 transition font-medium">
            Classes
          </Link>
          <Link to="/bookings" className="text-gray-300 hover:text-white hover:text-red-500 transition font-medium">
            Bookings
          </Link>
          {user ? (
            <div className="flex items-center gap-4">
              <Link
                to={getDashboardRoute(user)}
                className="text-gray-300 hover:text-red-500 transition font-medium"
              >
                Dashboard
              </Link>
              <Link to="/profile" className="text-gray-300 hover:text-red-500 transition font-medium">
                {user.first_name || user.username || "Profile"}
              </Link>
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white focus:outline-none"
          >
            {menuOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800 px-6 pb-6 space-y-4 pt-4">
          <Link to="/" className="block text-gray-300 hover:text-blue-400 transition">
            Home
          </Link>
          <Link to="/memberships" className="block text-gray-300 hover:text-blue-400 transition">
            Memberships
          </Link>
          <Link to="/classes" className="block text-gray-300 hover:text-blue-400 transition">
            Classes
          </Link>
          <Link to="/bookings" className="block text-gray-300 hover:text-blue-400 transition">
            Bookings
          </Link>
          {user ? (
            <>
              <Link
                to={getDashboardRoute(user)}
                className="block text-gray-300 hover:text-blue-400 transition font-medium"
              >
                Dashboard
              </Link>
              <Link to="/profile" className="block text-gray-300 hover:text-blue-400 transition font-medium">
                Profile ({user.first_name || user.username})
              </Link>
              <button
                onClick={() => {
                  logoutUser();
                  setMenuOpen(false);
                  navigate("/login");
                }}
                className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition"
              >
                Logout
              </button>

            </>
          ) : (
            <Link
              to="/login"
              className="block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition text-center"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
