import React from 'react'
import {Link} from 'react-router-dom';
import { FaFacebook } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";

function Footer() {
  return (
    <div className=" bg-[#FFFFFF] p-8 border-t-2 border-[#c95e3a]">
      <footer className="grid grid-cols-1 md:grid-cols-3 justify-items-center items-center gap-8 p-8 mx-auto w-full">
        <div>
          <h1 className="text-black text-2xl font-bold">LUXE STAY</h1>
          <p className='text-sm text-gray-500 w-70'>
            Redefining the art of high-end travel. We provide access to the
            world's most extraordinary stays and experiences for the modern
            explorer.
          </p>
        </div>
        <div>
          <p className="text-black text-2xl font-bold">Connect with us</p>
          <div className="flex items-center gap-3 mt-4 text-2xl">
            <a
              href="#"
              className="hover:text-blue-500 border-red-400 border-2 rounded-full p-2 "
            >
              <FaFacebook />
            </a>
            <a href="#" className="border-red-400 border-2 rounded-full p-2">
              <FaTiktok />
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-1 ">
          <h1 className="text-black text-2xl font-bold">Quick Links</h1>
          <Link to="/" className='hover:text-[#c95e3a] font-bold'>Home</Link>
          <Link to="/about" className='hover:text-[#c95e3a] font-bold'>About</Link>
          <Link to="/hotels" className='hover:text-[#c95e3a] font-bold'>Hotels</Link>
        </div>
      </footer>
    </div>
  );
}

export default Footer
