import { React, useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { TiThMenu } from "react-icons/ti";
import { ImCross } from "react-icons/im";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    <nav className="sticky bg-[#c6c4c4]  top-0 left-0 w-full z-50 flex justify-between items-center px-8 md:px-16 mx-auto py-4 transition-all duration-300">
      <div className="text-[#ad4a07] text-3xl font-bold">LUXE Stay</div>
      <div className="hidden lg:flex gap-4 items-center  text-lg">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-[#ad4a07]" : "text-[#7F8590]"
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/destination"
          className={({ isActive }) =>
            isActive ? "text-[#ad4a07]" : "text-[#7F8590]"
          }
        >
          Destination
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "text-[#ad4a07]" : "text-[#7F8590]"
          }
        >
          About
        </NavLink>
      </div>
      <div className="hidden lg:flex gap-4 items-center text-white">
        {/* <Link to="/register" className="bg-blue-200 rounded-2xl w-18 p-2">
          Register
        </Link> */}
        <Link
          to="/login"
          className="bg-[#A93100] text-center rounded-2xl px-4 py-2"
        >
          Login
        </Link>
      </div>
      <div className="lg:hidden">
        {isMenuOpen ? (
          <ImCross className="text-2xl text-[#ad4a07]" onClick={toggleMenu} />
        ) : (
          <TiThMenu className="text-2xl text-[#ad4a07]" onClick={toggleMenu} />
        )}
      </div>

      {/* mobile responsive */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 w-full bg-[#c6c4c4] flex flex-col gap-4 items-center mx-auto py-4 transition-all duration-300">
          <div className="lg:hidden flex flex-col gap-4 items-center  text-base">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-[#ad4a07]" : "text-[#7F8590]"
              }
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/destination"
              className={({ isActive }) =>
                isActive ? "text-[#ad4a07]" : "text-[#7F8590]"
              }
              onClick={() => setIsMenuOpen(false)}
            >
              Destination
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "text-[#ad4a07]" : "text-[#7F8590]"
              }
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </NavLink>
          </div>
          <div className="lg:hidden flex gap-4 items-center text-white">
            {/* <Link to="/register" className="bg-blue-200 rounded-2xl w-18 p-2">
          Register
        </Link> */}
            <Link
              to="/login"
              onClick={() => setIsMenuOpen(false)}
              className="bg-[#A93100] text-center rounded-2xl w-18 p-2"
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
