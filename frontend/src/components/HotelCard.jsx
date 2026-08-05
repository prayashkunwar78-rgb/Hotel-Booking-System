import React from 'react'
import { Link } from 'react-router-dom';

function HotelCard({ hotel}) {
  return (
    <div className="group mx-auto rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 bg-gray-300/200">
      <Link to={`/hoteldetail/${hotel.hotelid}`}>
        <div className="overflow-hidden h-56 ">
          <img
            src={hotel.image}
            alt={hotel.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-800">{hotel.name}</h3>
          <p className="text-sm text-gray-500">{hotel.location}</p>
          {hotel.price && (
            <p className="text-[#A93100] font-bold mt-1">From NRP {hotel.price}</p>
          )}
        </div>
      </Link>
    </div>
  );
}

export default HotelCard
