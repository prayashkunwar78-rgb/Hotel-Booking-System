import React, { useRef } from 'react'

const destinations = [
  { image: 'dest1.jpg', name: 'Pokhara Temple', location: 'Pokhara, Nepal' },
  { image: 'dest2.jpg', name: 'Bhaktapur Durbar Square', location: 'Bhaktapur, Nepal' },
  { image: 'dest3.jpg', name: 'Chitwan', location: 'Chitwan, Nepal' },
  { image: 'dest4.jpg', name: 'Phewa Lake', location: 'Pokhara, Nepal' },
  { image: 'dest5.jpg', name: 'Golden Stupa', location: 'Lumbini, Nepal' },
  { image: 'dest6.jpg', name: 'Kathmandu Durbar Square', location: 'Kathmandu, Nepal' },
  { image: 'dest7.jpg', name: 'Hillside Resort View', location: 'Nagarkot, Nepal' },
];

function DestinationCard() {
  const sliderRef = useRef(null);

  const scroll = (dir) => {
    sliderRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <div className="my-12 px-4">
      <div className="flex items-center justify-between gap-8 mb-6 mx-12">
        <h1 className="text-base lg:text-3xl font-semibold ">Top Destinations of Nepal</h1>
        <div className="flex gap-2 ">
          <button
            onClick={() => scroll(-1)}
            className="w-10 h-10 rounded-full bg-gray-100 hover:bg-[#A93100] hover:text-white transition-colors duration-200 flex items-center justify-center shadow text-lg font-bold"
          >
            ‹
          </button>
          <button
            onClick={() => scroll(1)}
            className="w-10 h-10 rounded-full bg-gray-100 hover:bg-[#A93100] hover:text-white transition-colors duration-200 flex items-center justify-center shadow text-lg font-bold"
          >
            ›
          </button>
        </div>
      </div>

      <div
        ref={sliderRef}
        className="flex gap-4 overflow-x-auto scroll-smooth pb-2 mx-auto"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {destinations.map((dest, i) => (
          <div
            key={i}
            className="group relative shrink-0 w-70 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={dest.image}
              alt={dest.name}
              className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/70 to-transparent p-4">
              <h3 className="text-white font-semibold text-lg">{dest.name}</h3>
              <p className="text-gray-300 text-sm">{dest.location}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DestinationCard
