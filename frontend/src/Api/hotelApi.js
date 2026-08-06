import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

/* ===========================
   Hotel APIs
=========================== */

// Create Hotel
export const createHotel = async (hotelData) => {
  return await API.post("/hotels", hotelData);
};

// Get All Hotels
export const getHotels = async () => {
  return await API.get("/hotels");
};

// Get Single Hotel
export const getHotelById = async (id) => {
  return await API.get(`/hotels/${id}`);
};

// Update Hotel
export const updateHotel = async (id, hotelData) => {
  return await API.put(`/hotels/${id}`, hotelData);
};

// Delete Hotel
export const deleteHotel = async (id) => {
  return await API.delete(`/hotels/${id}`);
};

export default API;