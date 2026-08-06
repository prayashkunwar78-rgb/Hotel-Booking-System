import React from "react";
import { Route, Routes } from "react-router-dom";

import PrivateRoute from "./components/PrivateRoute";

import Home from "./pages/Home";
import About from "./pages/About";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import HotelDetail from "./pages/auth/HotelDetail";

// Hotel Management Pages
import HotelList from "./pages/hotels/HotelList";
import AddHotel from "./pages/hotels/AddHotel";
import EditHotel from "./pages/hotels/EditHotel";
import ViewHotel from "./pages/hotels/ViewHotel";

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      {/* Hotel Management */}
      <Route path="/hotels" element={<HotelList />} />

      <Route
        path="/hotels/add"
        element={
          <PrivateRoute>
            <AddHotel />
          </PrivateRoute>
        }
      />

      <Route
        path="/hotels/edit/:id"
        element={
          <PrivateRoute>
            <EditHotel />
          </PrivateRoute>
        }
      />

      <Route
        path="/hotels/view/:id"
        element={<ViewHotel />}
      />

      {/* Hotel Detail */}
      <Route
        path="/hoteldetail/:id"
        element={
          <PrivateRoute>
            <HotelDetail />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;