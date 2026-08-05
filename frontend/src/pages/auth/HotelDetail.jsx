import React, { useState } from 'react'
import {useParams}from 'react-router-dom';
import HotelGallery from '../../components/HotelGallary';
import { FaWifi } from "react-icons/fa";
import { MdPool } from "react-icons/md";
import { GiMeal } from "react-icons/gi";
import { IoIosFitness } from "react-icons/io";
import { FaParking } from "react-icons/fa";
import { PiFlowerTulipLight } from "react-icons/pi";
function HotelDetail() {
    const {id}=useParams();
    const [readmore,setReadMore]=useState()
  return (
    <div>
      <div>
        <div className="flex justify-between my-4 mx-15">
          <div>
            <h1 className="text-2xl font-bold">Grand Plaza Hotel</h1>
            <p>Bhaktapur ,Nepal</p>
          </div>
          <p>save</p>
        </div>
        <HotelGallery />

        <div className="grid grid-cols-1 lg:grid-cols-2 justify-items-center w-[85%] mx-auto my-5">
          <div>
            <h1 className="text-2xl font-bold">About the Hotel</h1>
            <p>
              Experience the zenith of Parisian elegance at the Grand Plaza
              Hotel. Situated in the heart of the Golden Triangle, this historic
              landmark combines 19th-century grandeur with cutting-edge modern
              luxury. Every detail, from the hand-woven silk tapestries to the
              personalized concierge service, is designed to provide an
              unparalleled stay for the discerning traveler.
            </p>
            <hr className="border border-[#A93100] mt-10" />
            <div>
              <h1 className="text-2xl font-bold">Amenities</h1>
              <div className="grid md:grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-8 mt-4">
                <div className="flex  items-center gap-5">
                  <div className="bg-[#EEEEEE] rounded-full p-4 text-[#A93100] ">
                    <FaParking />
                  </div>

                  <h1>Parking</h1>
                </div>
                <div className="flex  items-center gap-5">
                  <div className="bg-[#EEEEEE] rounded-full p-4 text-[#A93100] "> 

                  <FaWifi />
                  </div>
                  <h1>High Speed Wifi</h1>
                </div>
                <div className="flex  items-center gap-5">
                  <div className="bg-[#EEEEEE] rounded-full p-4 text-[#A93100] "> 

                  <GiMeal />
                  </div>
                  <h1>Healthy Meal</h1>
                </div>
                <div className="flex  items-center gap-5">
                  <div className="bg-[#EEEEEE] rounded-full p-4 text-[#A93100] "> 

                  <IoIosFitness />
                  </div>
                  <h1>Fitness Center</h1>
                </div>
                <div className="flex items-center  gap-5">
                  <div className="bg-[#EEEEEE] rounded-full p-4 text-[#A93100] "> 

                  <MdPool />
                  </div>
                  <h1>Swimming Pool</h1>
                </div>
                <div className="flex  items-center gap-5">
                  <div className="bg-[#EEEEEE] rounded-full p-4 text-[#A93100] "> 

                  <PiFlowerTulipLight />
                  </div>
                  <h1>SPA</h1>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="border-2 border-[#A93100] rounded-3xl p-8">
              <h1 className="text-2xl font-bold mb-8">NRP 5000</h1>
              <div>
                <form action="" className="flex flex-col gap-5">
                  {/* Input Group Wrapper */}
                  <div className="grid grid-cols-2 border-2 border-[#A93100] rounded-xl overflow-hidden font-sans">
                    {/* Check-In Input Container */}
                    <div className="flex flex-col p-2.5 border-r border-b border-[#A93100] bg-white">
                      <label
                        htmlFor="checkIn"
                        className="text-[10px] font-bold tracking-wide text-slate-500 uppercase mb-0.5"
                      >
                        Check-In
                      </label>
                      <input
                        type="date"
                        name="checkIn"
                        id="checkIn"
                        className="w-full text-sm font-medium text-slate-800 bg-transparent outline-none cursor-pointer
                     [&::-webkit-datetime-edit-text]:text-slate-400
                     [&::-webkit-datetime-edit-month-field]:text-slate-400
                     [&::-webkit-datetime-edit-day-field]:text-slate-400
                     [&::-webkit-datetime-edit-year-field]:text-slate-400"
                      />
                    </div>

                    {/* Check-Out Input Container */}
                    <div className="flex flex-col p-2.5 border-b border-[#A93100] bg-white">
                      <label
                        htmlFor="checkOut"
                        className="text-[10px] font-bold tracking-wide text-slate-500 uppercase mb-0.5"
                      >
                        Check-Out
                      </label>
                      <input
                        type="date"
                        name="checkOut"
                        id="checkOut"
                        className="w-full text-sm font-medium text-slate-800 bg-transparent outline-none cursor-pointer
                     [&::-webkit-datetime-edit-text]:text-slate-400
                     [&::-webkit-datetime-edit-month-field]:text-slate-400
                     [&::-webkit-datetime-edit-day-field]:text-slate-400
                     [&::-webkit-datetime-edit-year-field]:text-slate-400"
                      />
                    </div>
                    <div className="flex  flex-col p-2.5 bg-white">
                      <label
                        htmlFor="guest"
                        className="text-[10px] font-bold tracking-wide text-slate-500 uppercase mb-0.5"
                      >
                        Guest
                      </label>
                      <input
                        type="number"
                        name="guest"
                        id="guest"
                        min="1"
                        placeholder="No of guests"
                        className="w-full text-sm font-medium text-slate-800 bg-transparent outline-none cursor-pointer
                         placeholder:text-slate-400
               [appearance:textfield] 
               [&::-webkit-outer-spin-button]:appearance-none 
               [&::-webkit-inner-spin-button]:appearance-none"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <input
                    type="submit"
                    value="Reserved Now"
                    className="bg-[#A93100] hover:bg-[#862700] text-white p-3 font-semibold rounded-xl cursor-pointer transition-colors"
                  />
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotelDetail
