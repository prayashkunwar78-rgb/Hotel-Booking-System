import React, { useRef } from "react";
import About from "./About";
import Navbar from "../components/Navbar";
import HotelCard from "../components/HotelCard";
import Footer from "../components/Footer";
import DestinationCard from "../components/DestinationCard";
import Footer2 from "../components/Footer2";
import { LuShieldCheck } from "react-icons/lu";
import { IoTimeSharp } from "react-icons/io5";
import { FaGift } from "react-icons/fa";

const hotels = [
  {
    hotelid: 1,
    image: "room1.jpg",
    name: "Mountain View Suite",
    location: "Pokhara, Nepal",
    price: 120,
  },
  {
    hotelid: 2,
    image: "room2.jpg",
    name: "Luxury Deluxe Room",
    location: "Kathmandu, Nepal",
    price: 95,
  },
  {
    hotelid: 3,
    image: "room3.jpg",
    name: "Ocean Villa Suite",
    location: "Seaside Resort",
    price: 250,
  },
];
const communityReviews = [
  {
    image: "dest1.jpg",
    name: "John Doe",
    review:
      "Amazing experience! The hotel staff was friendly and the room was clean and comfortable.",
  },
  {
    image: "review2.jpg",
    name: "Jane Smith",
    review:
      "I had a wonderful stay. The location was perfect, and the amenities were top-notch.",
  },
  {
    image: "review2.jpg",
    name: "Jane Smith",
    review:
      "I had a wonderful stay. The location was perfect, and the amenities were top-notch.",
  },
];

function Home() {
  const sliderRef = useRef(null);

  const scroll = (dir) => {
    sliderRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <div>
      <div
        className=" w-full h-screen bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)), url('banner.jpg')`,
        }}
      >
        <div className="flex justify-center items-center w-full h-full">
          <div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl text-[#EDEDED] text-center font-semibold">
              You Have A Destination <br />
              We Have A Place.
            </h1>
            <p className="text-sm md:text-md lg:text-xl text-gray-400 text-center">
              Find your next stay <br /> Search low prices on hotels, rooms and
              much more...
            </p>
            <form
              action=""
              className="flex justify-center items-center gap-5 text-center mt-18"
            >
              <input
                type="search"
                placeholder="search your destination"
                className="bg-indigo-100 w-auto p-3 rounded-2xl"
              />
              <input
                type="submit"
                value="Search"
                className="bg-[#A93100] p-3 rounded-xl"
              />
            </form>
          </div>
        </div>
      </div>

      {/* destinationcard */}
      <div>
        <DestinationCard />
      </div>

      {/* hotels cards */}
      <div className="my-10 px-4">
        <div className="flex justify-between items-center mx-10">
          <h1 className="text-3xl my-5 font-semibold">Browse Hotels</h1>
          <div className="flex gap-2">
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
          className="flex  gap-4 overflow-x-auto  scroll-smooth mx-10 pb-2 "
          style={{ scrollbarWidth: "none" }}
        >
          {hotels.map((hotel, i) => (
            <div key={i} className="shrink-0 w-72 sm:w-80 md:w-96">
              <HotelCard hotel={hotel} />
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 w-[90%] md:w-[80%] gap-8 mx-auto my-5">
        <div>
          <h1 className="text-3xl font-bold mb-2">
            The Luxe Reserved Standard
          </h1>
          <p>
            We go beyond simple bookings. Every property in our portfolio is
            personally vetted for exceptional quality, privacy, and hospitality
            standards.
          </p>
          <div className="flex flex-col gap-4 mt-4">
            <div className="flex items-center gap-5">
              <div className="bg-[#EEEEEE] rounded-full p-4 text-[#A93100] ">
                <LuShieldCheck />
              </div>

              <div>
                <h1 className="text-xl font-bold">Vetted Excellence</h1>
                <p className="text-sm text-gray-500">
                  Only the top 1% of luxury properties make it through our
                  200-point inspection process.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-5">
              <div className="bg-[#EEEEEE] rounded-full p-4 text-[#A93100] ">
                <IoTimeSharp />
              </div>
              <div>
                <h1 className="text-xl font-bold">24/7 Digital Concierge</h1>
                <p className="text-sm text-gray-500">
                  A dedicated expert available around the clock to handle every
                  detail of your journey.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-5">
              <div className="bg-[#EEEEEE] rounded-full p-4 text-[#A93100] ">
                <FaGift />
              </div>
              <div>
                <h1 className="text-xl font-bold">Member Rewards</h1>
                <p className="text-sm text-gray-500">
                  Exclusive upgrades, early check-ins, and curated local gifts
                  for our frequent travelers.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div>
          {" "}
          <img src="banner.jpg" alt="" className="w-full h-80" />
        </div>
      </div>
      {/* review section */}
      <div>
        <div className="bg-[#E2E2E2] p-8">
          <h1 className=" text-3xl text-center font-bold my-8">
            Voice of Our Community
          </h1>
          <div className="flex flex-wrap justify-center items-center gap-4 ">
            {communityReviews.map((review, i) => (
              <div
                key={i}
                className=" bg-[#FFFFFF] rounded-3xl w-85 h-55 p-8 my-4 hover:shadow-2xl transition hover:scale-105 duration-300"
              >
                <p>{review.review}</p>
                <div className="flex items-center m-5 gap-3">
                  <img
                    src={review.image}
                    alt={review.name}
                    className="size-12 rounded-full"
                  />
                  <h3>{review.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Home;
