import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { TiThMenu } from "react-icons/ti";
import { ImCross } from "react-icons/im";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-[#A93100] font-semibold"
      : "text-[#7F8590] hover:text-[#A93100] transition";

  return (
    <nav className="sticky top-0 left-0 z-50 w-full bg-[#c6c4c4] shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 md:px-16 py-4">
        {/* Logo */}
        <Link to="/" className="text-3xl font-bold text-[#A93100]">
          LUXE Stay
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-6 text-lg">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/destination" className={navLinkClass}>
            Destination
          </NavLink>

          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>

          <NavLink to="/hotels" className={navLinkClass}>
            Hotels
          </NavLink>
        </div>

        {/* Desktop Login */}
        <div className="hidden lg:block">
          <Link
            to="/login"
            className="bg-[#A93100] text-white px-5 py-2 rounded-xl hover:bg-[#8d2900] transition"
          >
            Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="lg:hidden text-2xl text-[#A93100]"
        >
          {isMenuOpen ? <ImCross /> : <TiThMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-[#c6c4c4] border-t shadow-md">
          <div className="flex flex-col items-center gap-5 py-6 text-lg">
            <NavLink
              to="/"
              className={navLinkClass}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </NavLink>

            <NavLink
              to="/destination"
              className={navLinkClass}
              onClick={() => setIsMenuOpen(false)}
            >
              Destination
            </NavLink>

            <NavLink
              to="/about"
              className={navLinkClass}
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </NavLink>

            <NavLink
              to="/hotels"
              className={navLinkClass}
              onClick={() => setIsMenuOpen(false)}
            >
              Hotels
            </NavLink>

            <Link
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              className="bg-[#A93100] text-white px-5 py-2 rounded-xl hover:bg-[#8d2900] transition"
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;